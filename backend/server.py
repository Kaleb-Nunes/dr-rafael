from fastapi import FastAPI, APIRouter, UploadFile, File, Form, HTTPException, Depends, Request, Response, Header, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from starlette.responses import StreamingResponse
from motor.motor_asyncio import AsyncIOMotorClient
import os
import io
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
import bcrypt
import jwt
import requests
from datetime import datetime, timezone, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------
APP_NAME = os.environ.get("APP_NAME", "dr-rafael")
JWT_SECRET = os.environ.get("JWT_SECRET", "dev-secret")
JWT_ALGORITHM = "HS256"
EMERGENT_KEY = os.environ.get("EMERGENT_LLM_KEY")
STORAGE_URL = "https://integrations.emergentagent.com/objstore/api/v1/storage"

MIME_TYPES = {
    "jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "gif": "image/gif",
    "webp": "image/webp", "heic": "image/heic", "mp4": "video/mp4", "mov": "video/quicktime",
    "webm": "video/webm", "pdf": "application/pdf", "doc": "application/msword",
    "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "csv": "text/csv", "txt": "text/plain",
}

# ---------------------------------------------------------------------------
# Object storage helpers (Emergent Object Storage)
# ---------------------------------------------------------------------------
_storage_key = None


def init_storage():
    global _storage_key
    if _storage_key:
        return _storage_key
    resp = requests.post(f"{STORAGE_URL}/init", json={"emergent_key": EMERGENT_KEY}, timeout=30)
    resp.raise_for_status()
    _storage_key = resp.json()["storage_key"]
    return _storage_key


def put_object(path: str, data: bytes, content_type: str) -> dict:
    key = init_storage()
    resp = requests.put(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key, "Content-Type": content_type},
        data=data, timeout=180,
    )
    resp.raise_for_status()
    return resp.json()


def get_object(path: str):
    key = init_storage()
    resp = requests.get(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key}, timeout=120,
    )
    resp.raise_for_status()
    return resp.content, resp.headers.get("Content-Type", "application/octet-stream")


def guess_content_type(filename: str, fallback: Optional[str]) -> str:
    ext = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    return MIME_TYPES.get(ext, fallback or "application/octet-stream")


# ---------------------------------------------------------------------------
# Auth helpers
# ---------------------------------------------------------------------------
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id, "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(days=7), "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(authorization: Optional[str] = Header(None)) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Não autenticado")
    token = authorization[7:]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Sessão expirada")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")
    user = await db.users.find_one({"email": payload.get("email")})
    if not user:
        raise HTTPException(status_code=401, detail="Usuário não encontrado")
    return {"email": user["email"], "name": user.get("name", "Admin"), "role": user.get("role", "admin")}

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ===========================================================================
# AUTH
# ===========================================================================
class LoginInput(BaseModel):
    email: str
    password: str


@api_router.post("/auth/login")
async def login(data: LoginInput):
    email = data.email.strip().lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="E-mail ou senha inválidos")
    token = create_access_token(str(user.get("_id")), user["email"])
    return {"token": token, "user": {"email": user["email"], "name": user.get("name", "Admin"), "role": user.get("role", "admin")}}


@api_router.get("/auth/me")
async def me(admin: dict = Depends(get_current_admin)):
    return admin


# ===========================================================================
# MEDIA (site assets managed by admin)
# ===========================================================================
def media_public(doc: dict) -> dict:
    return {
        "id": doc["id"],
        "url": f"/api/files/{doc['id']}",
        "category": doc.get("category"),
        "name": doc.get("name"),
        "tags": doc.get("tags", []),
        "original_filename": doc.get("original_filename"),
        "content_type": doc.get("content_type"),
        "size": doc.get("size"),
        "created_at": doc.get("created_at"),
    }


async def _store_upload(file: UploadFile, category: str, visibility: str,
                        name: Optional[str] = None, tags: Optional[List[str]] = None) -> dict:
    ext = file.filename.rsplit(".", 1)[-1].lower() if file.filename and "." in file.filename else "bin"
    file_id = str(uuid.uuid4())
    path = f"{APP_NAME}/{category}/{file_id}.{ext}"
    data = await file.read()
    content_type = guess_content_type(file.filename or "", file.content_type)
    result = put_object(path, data, content_type)
    doc = {
        "id": file_id,
        "storage_path": result.get("path", path),
        "original_filename": file.filename,
        "content_type": content_type,
        "size": result.get("size", len(data)),
        "category": category,
        "visibility": visibility,
        "name": name,
        "tags": tags or [],
        "is_deleted": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.media_files.insert_one(dict(doc))
    return doc


@api_router.post("/admin/media")
async def upload_media(
    file: UploadFile = File(...),
    category: str = Form("other"),
    name: Optional[str] = Form(None),
    tags: Optional[str] = Form(None),
    admin: dict = Depends(get_current_admin),
):
    if category not in {"hero", "result", "doctor", "other"}:
        category = "other"
    tag_list = [t.strip() for t in tags.split(",") if t.strip()] if tags else []
    try:
        doc = await _store_upload(file, category, "public", name=name, tags=tag_list)
    except Exception as e:
        logger.error(f"Media upload failed: {e}")
        raise HTTPException(status_code=502, detail="Falha ao enviar o arquivo para o armazenamento")
    return media_public(doc)


@api_router.get("/admin/media")
async def list_admin_media(admin: dict = Depends(get_current_admin)):
    docs = await db.media_files.find(
        {"category": {"$in": ["hero", "result", "doctor", "other"]}, "is_deleted": False}
    ).sort("created_at", -1).to_list(1000)
    return [media_public(d) for d in docs]


@api_router.delete("/admin/media/{file_id}")
async def delete_media(file_id: str, admin: dict = Depends(get_current_admin)):
    res = await db.media_files.update_one({"id": file_id}, {"$set": {"is_deleted": True}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Arquivo não encontrado")
    return {"ok": True}


@api_router.get("/media")
async def public_media():
    docs = await db.media_files.find(
        {"category": {"$in": ["hero", "result", "doctor", "other"]}, "is_deleted": False}
    ).sort("created_at", -1).to_list(1000)
    grouped = {"hero": [], "result": [], "doctor": [], "other": []}
    for d in docs:
        grouped.get(d.get("category"), grouped["other"]).append(media_public(d))
    return {
        "hero": grouped["hero"][0] if grouped["hero"] else None,
        "results": grouped["result"],
        "doctor": grouped["doctor"],
        "other": grouped["other"],
    }


# ===========================================================================
# PATIENT SUBMISSIONS (public upload form)
# ===========================================================================
@api_router.post("/submissions")
async def create_submission(
    name: str = Form(...),
    phone: str = Form(...),
    message: Optional[str] = Form(None),
    files: List[UploadFile] = File(default=[]),
):
    file_refs = []
    for f in files:
        if not f or not f.filename:
            continue
        try:
            doc = await _store_upload(f, "submission", "private")
        except Exception as e:
            logger.error(f"Submission upload failed: {e}")
            raise HTTPException(status_code=502, detail="Falha ao enviar arquivo")
        file_refs.append({
            "file_id": doc["id"], "filename": doc["original_filename"],
            "content_type": doc["content_type"], "size": doc["size"],
        })
    submission = {
        "id": str(uuid.uuid4()),
        "name": name.strip(),
        "phone": phone.strip(),
        "message": (message or "").strip(),
        "files": file_refs,
        "is_deleted": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.submissions.insert_one(dict(submission))
    return {"ok": True, "id": submission["id"], "file_count": len(file_refs)}


@api_router.get("/admin/submissions")
async def list_submissions(admin: dict = Depends(get_current_admin)):
    docs = await db.submissions.find({"is_deleted": False}).sort("created_at", -1).to_list(1000)
    out = []
    for d in docs:
        d.pop("_id", None)
        for fr in d.get("files", []):
            fr["url"] = f"/api/files/{fr['file_id']}"
        out.append(d)
    return out


# ===========================================================================
# FILE SERVING
# ===========================================================================
def _token_is_admin(token: Optional[str]) -> bool:
    if not token:
        return False
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload.get("type") == "access"
    except jwt.InvalidTokenError:
        return False


@api_router.get("/files/{file_id}")
async def serve_file(file_id: str, authorization: Optional[str] = Header(None), auth: Optional[str] = Query(None)):
    record = await db.media_files.find_one({"id": file_id, "is_deleted": False})
    if not record:
        raise HTTPException(status_code=404, detail="Arquivo não encontrado")
    if record.get("visibility") == "private":
        token = auth or (authorization[7:] if authorization and authorization.startswith("Bearer ") else None)
        if not _token_is_admin(token):
            raise HTTPException(status_code=401, detail="Acesso restrito")
    try:
        data, content_type = get_object(record["storage_path"])
    except Exception as e:
        logger.error(f"File fetch failed: {e}")
        raise HTTPException(status_code=502, detail="Falha ao obter o arquivo")
    return StreamingResponse(
        io.BytesIO(data),
        media_type=record.get("content_type", content_type),
        headers={"Cache-Control": "public, max-age=86400"},
    )


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


@app.on_event("startup")
async def on_startup():
    # Seed admin (idempotent)
    try:
        admin_email = os.environ.get("ADMIN_EMAIL", "admin@example.com").strip().lower()
        admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
        existing = await db.users.find_one({"email": admin_email})
        if existing is None:
            await db.users.insert_one({
                "email": admin_email,
                "password_hash": hash_password(admin_password),
                "name": "Dr. Rafael",
                "role": "admin",
                "created_at": datetime.now(timezone.utc).isoformat(),
            })
            logger.info("Admin seeded")
        elif not verify_password(admin_password, existing["password_hash"]):
            await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
            logger.info("Admin password updated")
    except Exception as e:
        logger.error(f"Admin seeding failed: {e}")

    # Indexes
    try:
        await db.users.create_index("email", unique=True)
        await db.media_files.create_index("id", unique=True)
        await db.media_files.create_index("category")
        await db.submissions.create_index("id", unique=True)
    except Exception as e:
        logger.error(f"Index creation failed: {e}")

    # Storage (best-effort; retried on first use)
    try:
        init_storage()
        logger.info("Object storage initialized")
    except Exception as e:
        logger.error(f"Storage init failed (will retry on demand): {e}")
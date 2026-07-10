import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, UploadCloud, Trash2, FileText, Image as ImageIcon, Video, Inbox, Loader2 } from "lucide-react";
import {
  fetchMe, adminListMedia, uploadMedia, deleteMedia, listSubmissions,
  fileUrl, privateFileUrl, clearToken, getToken,
} from "@/lib/adminApi";

const CATEGORIES = [
  { value: "hero", label: "Vídeo do Hero" },
  { value: "result", label: "Resultado (antes/depois)" },
  { value: "doctor", label: "Foto do Doutor" },
  { value: "other", label: "Outro" },
];

const isImage = (ct = "") => ct.startsWith("image/");
const isVideo = (ct = "") => ct.startsWith("video/");

export default function AdminDashboard() {
  const navigate = useNavigate();
  const fileRef = useRef();
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState("media");
  const [media, setMedia] = useState([]);
  const [subs, setSubs] = useState([]);
  const [category, setCategory] = useState("result");
  const [name, setName] = useState("");
  const [tags, setTags] = useState("");
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!getToken()) { navigate("/admin/login"); return; }
    (async () => {
      try {
        await fetchMe();
        await refresh();
        setReady(true);
      } catch {
        clearToken();
        navigate("/admin/login");
      }
    })();
  }, []);

  const refresh = async () => {
    const [m, s] = await Promise.all([adminListMedia(), listSubmissions()]);
    setMedia(m);
    setSubs(s);
  };

  const onUpload = async (e) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) { setMsg("Selecione um arquivo."); return; }
    setUploading(true);
    setMsg("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("category", category);
      if (name) fd.append("name", name);
      if (tags) fd.append("tags", tags);
      await uploadMedia(fd);
      setName(""); setTags(""); if (fileRef.current) fileRef.current.value = "";
      await refresh();
      setMsg("Arquivo enviado com sucesso!");
    } catch (err) {
      setMsg(err.response?.data?.detail || "Falha ao enviar o arquivo.");
    } finally {
      setUploading(false);
    }
  };

  const onDelete = async (id) => {
    await deleteMedia(id);
    setMedia((prev) => prev.filter((m) => m.id !== id));
  };

  const logout = () => { clearToken(); navigate("/admin/login"); };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F7F2]">
        <Loader2 className="h-8 w-8 animate-spin text-[#A08C78]" />
      </div>
    );
  }

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-[#F9F7F2]" style={{ fontFamily: "'Work Sans', sans-serif" }}>
      {/* Header */}
      <header className="border-b border-[#EFE8DE] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-light text-[#4A3B32]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Painel — Dr. Rafael
          </h1>
          <button onClick={logout} data-testid="admin-logout" className="inline-flex items-center gap-2 rounded-full border border-[#D4C7BA] px-4 py-2 text-sm text-[#725C4D] hover:border-[#42A79A]">
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Tabs */}
        <div className="mb-8 flex gap-3">
          <button onClick={() => setTab("media")} data-testid="tab-media"
            className={`rounded-full px-5 py-2.5 text-sm font-medium ${tab === "media" ? "bg-[#A08C78] text-white" : "border border-[#D4C7BA] bg-white text-[#725C4D]"}`}>
            Mídia do site
          </button>
          <button onClick={() => setTab("submissions")} data-testid="tab-submissions"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium ${tab === "submissions" ? "bg-[#A08C78] text-white" : "border border-[#D4C7BA] bg-white text-[#725C4D]"}`}>
            <Inbox className="h-4 w-4" /> Envios de pacientes ({subs.length})
          </button>
        </div>

        {tab === "media" && (
          <div>
            {/* Upload form */}
            <form onSubmit={onUpload} data-testid="upload-form" className="mb-8 grid gap-4 rounded-2xl border border-[#D4C7BA] bg-white p-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm text-[#725C4D]">Arquivo (imagem, vídeo ou PDF)</label>
                <input ref={fileRef} type="file" data-testid="media-file-input"
                  className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-2 text-sm text-[#4A3B32]" />
              </div>
              <div>
                <label className="mb-1 block text-sm text-[#725C4D]">Categoria</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} data-testid="media-category"
                  className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-2.5 text-sm text-[#4A3B32]">
                  {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm text-[#725C4D]">Nome (opcional, ex.: Julieta)</label>
                <input value={name} onChange={(e) => setName(e.target.value)} data-testid="media-name"
                  className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-2.5 text-sm text-[#4A3B32]" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm text-[#725C4D]">Tags (opcional, separadas por vírgula — ex.: -20kg, 4 meses)</label>
                <input value={tags} onChange={(e) => setTags(e.target.value)} data-testid="media-tags"
                  className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-2.5 text-sm text-[#4A3B32]" />
              </div>
              <div className="flex items-center gap-4 sm:col-span-2">
                <button type="submit" disabled={uploading} data-testid="media-upload-submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#42A79A] px-6 py-3 text-sm font-medium text-white hover:bg-[#368E82] disabled:opacity-60">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />} Enviar
                </button>
                {msg && <span className="text-sm text-[#725C4D]">{msg}</span>}
              </div>
            </form>

            {/* Media grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4" data-testid="media-grid">
              {media.length === 0 && <p className="text-sm text-[#A08C78]">Nenhuma mídia enviada ainda.</p>}
              {media.map((m) => (
                <div key={m.id} data-testid={`media-item-${m.id}`} className="overflow-hidden rounded-2xl border border-[#D4C7BA] bg-white">
                  <div className="flex h-40 items-center justify-center bg-[#F4EFE7]">
                    {isImage(m.content_type) ? (
                      <img src={fileUrl(m.url)} alt={m.original_filename} className="h-full w-full object-cover" />
                    ) : isVideo(m.content_type) ? (
                      <Video className="h-10 w-10 text-[#A08C78]" />
                    ) : (
                      <FileText className="h-10 w-10 text-[#A08C78]" />
                    )}
                  </div>
                  <div className="p-3">
                    <p className="truncate text-xs font-medium text-[#4A3B32]">{m.name || m.original_filename}</p>
                    <p className="text-[11px] uppercase tracking-wide text-[#A08C78]">{m.category}</p>
                    {m.tags?.length > 0 && <p className="mt-1 text-[11px] text-[#725C4D]">{m.tags.join(" · ")}</p>}
                    <button onClick={() => onDelete(m.id)} data-testid={`media-delete-${m.id}`}
                      className="mt-2 inline-flex items-center gap-1 text-xs text-red-600 hover:underline">
                      <Trash2 className="h-3.5 w-3.5" /> Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "submissions" && (
          <div data-testid="submissions-list" className="space-y-4">
            {subs.length === 0 && <p className="text-sm text-[#A08C78]">Nenhum envio de paciente ainda.</p>}
            {subs.map((s) => (
              <div key={s.id} className="rounded-2xl border border-[#D4C7BA] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-lg text-[#4A3B32]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{s.name}</p>
                  <span className="text-xs text-[#A08C78]">{new Date(s.created_at).toLocaleString("pt-BR")}</span>
                </div>
                <p className="mt-1 text-sm text-[#725C4D]">Telefone: {s.phone}</p>
                {s.message && <p className="mt-2 text-sm text-[#5D4A3E]">{s.message}</p>}
                {s.files?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.files.map((f) => (
                      <a key={f.file_id} href={privateFileUrl(f.url)} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C7BA] bg-[#F9F7F2] px-3 py-1.5 text-xs text-[#4A3B32] hover:border-[#42A79A]">
                        {isImage(f.content_type) ? <ImageIcon className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                        {f.filename}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

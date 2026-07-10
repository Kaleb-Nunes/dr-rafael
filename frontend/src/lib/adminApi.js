import axios from "axios";

const BACKEND = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND}/api`;

// Build an absolute URL for a stored file (backend returns relative "/api/files/:id")
export const fileUrl = (u) => (u ? `${BACKEND}${u}` : u);

const TOKEN_KEY = "dr_admin_token";
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);
const authHeaders = () => ({ Authorization: `Bearer ${getToken()}` });

// URL for a private file (patient uploads) that requires the admin token
export const privateFileUrl = (u) => `${fileUrl(u)}?auth=${getToken()}`;

export async function login(email, password) {
  const { data } = await axios.post(`${API}/auth/login`, { email, password });
  setToken(data.token);
  return data.user;
}

export async function fetchMe() {
  const { data } = await axios.get(`${API}/auth/me`, { headers: authHeaders() });
  return data;
}

export async function adminListMedia() {
  const { data } = await axios.get(`${API}/admin/media`, { headers: authHeaders() });
  return data;
}

export async function uploadMedia(formData) {
  const { data } = await axios.post(`${API}/admin/media`, formData, { headers: authHeaders() });
  return data;
}

export async function deleteMedia(id) {
  const { data } = await axios.delete(`${API}/admin/media/${id}`, { headers: authHeaders() });
  return data;
}

export async function listSubmissions() {
  const { data } = await axios.get(`${API}/admin/submissions`, { headers: authHeaders() });
  return data;
}

export async function fetchPublicMedia() {
  const { data } = await axios.get(`${API}/media`);
  return data;
}

export async function submitPatient(formData) {
  const { data } = await axios.post(`${API}/submissions`, formData);
  return data;
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, UploadCloud, Loader2, CheckCircle2, Paperclip } from "lucide-react";
import { submitPatient } from "@/lib/adminApi";
import { Navbar } from "@/components/landing/Navbar";
import { SiteFooter } from "@/components/landing/SiteFooter";

export default function SendExams() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("message", message);
      files.forEach((f) => fd.append("files", f));
      await submitPatient(fd);
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.detail || "Não foi possível enviar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="send-exams-page" className="min-h-screen bg-[#F9F7F2]" style={{ fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar alwaysSolid />

      <main className="mx-auto max-w-2xl px-6 pt-28 pb-16 sm:pb-24">
        <Link to="/#contato" className="mb-8 inline-flex items-center gap-2 text-sm text-[#A08C78] hover:text-[#42A79A]">
          <ArrowLeft className="h-4 w-4" /> Voltar ao site
        </Link>

        <h1 className="text-4xl font-light tracking-tight text-[#4A3B32] sm:text-5xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Envie seus exames
        </h1>
        <p className="mt-3 text-base font-light text-[#5D4A3E]">
          Adiante o seu atendimento enviando exames e informações. É seguro e leva menos de um minuto.
        </p>

        {done ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            data-testid="submission-success"
            className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-[#D4C7BA] bg-white p-10 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-[#42A79A]" />
            <h2 className="text-2xl text-[#4A3B32]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Recebido com sucesso!</h2>
            <p className="text-sm text-[#725C4D]">Obrigado, {name || "paciente"}. Em breve entraremos em contato.</p>
            <Link to="/" className="mt-2 rounded-full bg-[#42A79A] px-6 py-3 text-sm font-medium text-white hover:bg-[#368E82]">
              Voltar ao início
            </Link>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} data-testid="submission-form" className="mt-10 space-y-5 rounded-2xl border border-[#D4C7BA] bg-white p-6 sm:p-8">
            <div>
              <label className="mb-1 block text-sm text-[#725C4D]">Nome completo *</label>
              <input required value={name} onChange={(e) => setName(e.target.value)} data-testid="submission-name"
                className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-3 text-[#4A3B32] outline-none focus:border-[#42A79A]" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-[#725C4D]">WhatsApp / Telefone *</label>
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} data-testid="submission-phone"
                className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-3 text-[#4A3B32] outline-none focus:border-[#42A79A]" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-[#725C4D]">Mensagem (opcional)</label>
              <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} data-testid="submission-message"
                className="w-full rounded-lg border border-[#D4C7BA] bg-[#F9F7F2] p-3 text-[#4A3B32] outline-none focus:border-[#42A79A]" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-[#725C4D]">Arquivos (exames, PDFs, imagens)</label>
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#D4C7BA] bg-[#F9F7F2] p-3 text-sm text-[#725C4D] hover:border-[#42A79A]">
                <Paperclip className="h-4 w-4" />
                {files.length > 0 ? `${files.length} arquivo(s) selecionado(s)` : "Selecionar arquivos"}
                <input type="file" multiple data-testid="submission-files" className="hidden"
                  onChange={(e) => setFiles(Array.from(e.target.files || []))} />
              </label>
            </div>

            {error && <p data-testid="submission-error" className="text-sm text-red-600">{error}</p>}

            <button type="submit" disabled={loading} data-testid="submission-submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#42A79A] py-3.5 font-medium text-white hover:bg-[#368E82] disabled:opacity-60">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <UploadCloud className="h-5 w-5" />} Enviar
            </button>
          </form>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

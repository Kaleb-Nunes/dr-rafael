import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Mail, Loader2 } from "lucide-react";
import { login } from "@/lib/adminApi";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.detail || "Não foi possível entrar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9F7F2] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl border border-[#D4C7BA] bg-white p-8 shadow-[0_10px_40px_-10px_rgba(74,59,50,0.12)] sm:p-10"
      >
        <h1 className="text-3xl font-light text-[#4A3B32]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Painel do Dr. Rafael
        </h1>
        <p className="mt-2 text-sm text-[#A08C78]" style={{ fontFamily: "'Work Sans', sans-serif" }}>
          Acesso restrito à administração
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4" style={{ fontFamily: "'Work Sans', sans-serif" }}>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A08C78]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              data-testid="admin-email"
              className="w-full rounded-full border border-[#D4C7BA] bg-[#F9F7F2] py-3 pl-11 pr-4 text-[#4A3B32] outline-none focus:border-[#42A79A]"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A08C78]" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              data-testid="admin-password"
              className="w-full rounded-full border border-[#D4C7BA] bg-[#F9F7F2] py-3 pl-11 pr-4 text-[#4A3B32] outline-none focus:border-[#42A79A]"
            />
          </div>

          {error && (
            <p data-testid="admin-login-error" className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            data-testid="admin-login-submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#42A79A] py-3 font-medium text-white transition-colors duration-300 hover:bg-[#368E82] disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Entrar"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Phone, Instagram, Upload } from "lucide-react";
import { DOCTOR } from "@/data/content";
import { CTAButton } from "./CTAButton";

export const FinalCTA = () => (
  <section id="contato" data-testid="final-cta-section" className="scroll-mt-16 bg-white py-20 sm:py-32">
    <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span
          className="text-sm uppercase tracking-[0.3em] text-[#A08C78]"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          Dê o primeiro passo
        </span>
        <h2
          className="mx-auto mt-4 max-w-2xl text-4xl font-light leading-tight tracking-tight text-[#4A3B32] sm:text-5xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Sua transformação começa com uma consulta
        </h2>
        <p
          className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-[#5D4A3E] sm:text-lg"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          Agende agora pelo WhatsApp e receba um atendimento individualizado,
          seguro e focado em resultados reais.
        </p>
        <div className="mt-10 flex justify-center">
          <CTAButton testId="cta-final" size="lg" />
        </div>
      </motion.div>
    </div>
  </section>
);

export const SiteFooter = () => (
  <footer data-testid="site-footer" className="border-t border-[#EFE8DE] bg-[#F9F7F2] py-14">
    <div className="mx-auto max-w-7xl px-6 sm:px-8">
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p
            className="text-3xl font-light text-[#4A3B32]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {DOCTOR.name}
          </p>
          <p
            className="mt-1 text-sm tracking-[0.25em] text-[#A08C78]"
            style={{ fontFamily: "'Work Sans', sans-serif" }}
          >
            {DOCTOR.crm}
          </p>
        </div>

        <div
          className="space-y-2 text-sm text-[#725C4D]"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          <p className="flex items-center justify-center gap-2 md:justify-start">
            <MapPin className="h-4 w-4 text-[#A08C78]" /> Santa Catarina, Brasil
          </p>
          <p className="flex items-center justify-center gap-2 md:justify-start">
            <Phone className="h-4 w-4 text-[#A08C78]" /> +55 47 99160-0349
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-instagram"
            className="flex items-center justify-center gap-2 transition-colors hover:text-[#42A79A] md:justify-start"
          >
            <Instagram className="h-4 w-4 text-[#A08C78]" /> @dr.rafael
          </a>
        </div>
      </div>

      <div className="mt-10 border-t border-[#EFE8DE] pt-6 text-center">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm" style={{ fontFamily: "'Work Sans', sans-serif" }}>
          <Link to="/enviar" data-testid="footer-send-exams" className="text-[#725C4D] transition-colors hover:text-[#42A79A]">Enviar exames</Link>
          <Link to="/admin" data-testid="footer-admin" className="text-[#A08C78] transition-colors hover:text-[#42A79A]">Área do médico</Link>
        </div>
        <p
          className="text-xs leading-relaxed text-[#A08C78]"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          © {new Date().getFullYear()} {DOCTOR.name} — {DOCTOR.crm}. Todos os direitos reservados.
          <br />
          Os resultados podem variar de pessoa para pessoa. Este site não substitui uma consulta médica.
        </p>
      </div>
    </div>
  </footer>
);

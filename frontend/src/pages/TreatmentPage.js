import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Scale, Activity, Syringe, Dumbbell, BookOpen, TrendingUp, Check, ArrowLeft, ChevronRight,
} from "lucide-react";
import { TREATMENTS } from "@/data/content";
import { Navbar } from "@/components/landing/Navbar";
import { CTAButton } from "@/components/landing/CTAButton";
import { SiteFooter } from "@/components/landing/SiteFooter";

const ICONS = { Scale, Activity, Syringe, Dumbbell, BookOpen, TrendingUp };

export default function TreatmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = TREATMENTS.find((t) => t.id === id);
  const others = TREATMENTS.filter((t) => t.id !== id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!item) navigate("/", { replace: true });
  }, [id, item, navigate]);

  if (!item) return null;
  const Icon = ICONS[item.icon];

  return (
    <div data-testid="treatment-page" className="min-h-screen bg-[#F9F7F2]">
      <Navbar alwaysSolid />

      {/* Header band */}
      <header className="border-b border-[#EFE8DE] bg-white pt-28 pb-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <Link
            to="/#tratamentos"
            data-testid="back-link"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#A08C78] transition-colors hover:text-[#42A79A]"
            style={{ fontFamily: "'Work Sans', sans-serif" }}
          >
            <ArrowLeft className="h-4 w-4" /> Voltar aos tratamentos
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4C7BA] bg-[#F9F7F2]">
              <Icon className="h-6 w-6 text-[#42A79A]" strokeWidth={2} />
            </span>
            <p
              className="text-sm uppercase tracking-[0.3em] text-[#A08C78]"
              style={{ fontFamily: "'Work Sans', sans-serif" }}
            >
              {item.tagline}
            </p>
            <h1
              className="mt-3 text-4xl font-light tracking-tight text-[#4A3B32] sm:text-5xl md:text-6xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {item.title}
            </h1>
          </motion.div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <article className="md:col-span-2">
            {item.paragraphs.map((p, i) => (
              <p
                key={i}
                className="mb-5 text-base font-light leading-relaxed text-[#5D4A3E] sm:text-lg"
                style={{ fontFamily: "'Work Sans', sans-serif" }}
              >
                {p}
              </p>
            ))}
            <div className="mt-8">
              <CTAButton testId="cta-treatment-page" size="lg" />
            </div>
          </article>

          <aside>
            <div className="rounded-2xl border border-[#D4C7BA] bg-white p-6 shadow-[0_10px_40px_-10px_rgba(74,59,50,0.08)]">
              <h2
                className="mb-4 text-xl text-[#4A3B32]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                O que está incluso
              </h2>
              <ul className="space-y-3">
                {item.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#42A79A]/12">
                      <Check className="h-3.5 w-3.5 text-[#42A79A]" strokeWidth={2.5} />
                    </span>
                    <span
                      className="text-sm leading-relaxed text-[#725C4D]"
                      style={{ fontFamily: "'Work Sans', sans-serif" }}
                    >
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Other treatments */}
        <div className="mt-20 border-t border-[#EFE8DE] pt-12">
          <h2
            className="mb-6 text-2xl text-[#4A3B32]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Outros tratamentos
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {others.map((t) => {
              const OIcon = ICONS[t.icon];
              return (
                <Link
                  key={t.id}
                  to={`/tratamento/${t.id}`}
                  data-testid={`other-treatment-${t.id}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#D4C7BA] bg-white px-5 py-4 transition-colors duration-300 hover:border-[#42A79A]"
                >
                  <span className="flex items-center gap-3">
                    <OIcon className="h-5 w-5 text-[#A08C78]" strokeWidth={2} />
                    <span
                      className="text-base text-[#4A3B32]"
                      style={{ fontFamily: "'Work Sans', sans-serif" }}
                    >
                      {t.title}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#A08C78] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale, Activity, Syringe, Dumbbell, BookOpen, TrendingUp, Check, ChevronDown, ArrowRight,
} from "lucide-react";
import { TREATMENTS } from "@/data/content";
import { CTAButton } from "./CTAButton";

const ICONS = { Scale, Activity, Syringe, Dumbbell, BookOpen, TrendingUp };

const TreatmentBody = ({ item }) => (
  <div className="grid gap-8 md:grid-cols-5">
    <div className="md:col-span-3">
      <p
        className="mb-2 text-sm uppercase tracking-[0.25em] text-[#A08C78]"
        style={{ fontFamily: "'Work Sans', sans-serif" }}
      >
        {item.tagline}
      </p>
      {item.paragraphs.map((p, i) => (
        <p
          key={i}
          className="mb-4 text-base font-light leading-relaxed text-[#5D4A3E] sm:text-lg"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          {p}
        </p>
      ))}
    </div>
    <div className="md:col-span-2">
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
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <CTAButton testId={`cta-tab-${item.id}`} />
        <Link
          to={`/tratamento/${item.id}`}
          data-testid={`saiba-mais-${item.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#42A79A] transition-colors duration-300 hover:text-[#368E82]"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          Saiba mais
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </div>
);

export const Treatments = () => {
  const [active, setActive] = useState(TREATMENTS[0].id);
  const [openMobile, setOpenMobile] = useState(TREATMENTS[0].id);
  const activeItem = TREATMENTS.find((t) => t.id === active);

  return (
    <section
      id="tratamentos"
      data-testid="treatments-section"
      className="scroll-mt-16 bg-[#F9F7F2] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <span
            className="text-sm uppercase tracking-[0.3em] text-[#A08C78]"
            style={{ fontFamily: "'Work Sans', sans-serif" }}
          >
            Tratamentos
          </span>
          <h2
            className="mt-3 text-4xl font-light tracking-tight text-[#4A3B32] sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Cuidado que transforma corpo e saúde
          </h2>
        </div>

        {/* Desktop / tablet: pill tabs */}
        <div className="hidden md:block">
          <div className="flex flex-wrap gap-3" role="tablist" data-testid="treatment-tabs">
            {TREATMENTS.map((t) => {
              const Icon = ICONS[t.icon];
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`tab-${t.id}`}
                  onClick={() => setActive(t.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "border-[#A08C78] bg-[#A08C78] text-white"
                      : "border-[#D4C7BA] bg-white text-[#725C4D] hover:border-[#A08C78]"
                  }`}
                  style={{ fontFamily: "'Work Sans', sans-serif" }}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                  {t.title}
                </button>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-[#D4C7BA] bg-white p-8 shadow-[0_10px_40px_-10px_rgba(74,59,50,0.08)] sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <TreatmentBody item={activeItem} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile: accordion */}
        <div className="space-y-3 md:hidden" data-testid="treatment-accordion">
          {TREATMENTS.map((t) => {
            const Icon = ICONS[t.icon];
            const isOpen = openMobile === t.id;
            return (
              <div
                key={t.id}
                className="overflow-hidden rounded-2xl border border-[#D4C7BA] bg-white"
              >
                <button
                  data-testid={`accordion-${t.id}`}
                  onClick={() => setOpenMobile(isOpen ? "" : t.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-4 text-left"
                  style={{ fontFamily: "'Work Sans', sans-serif" }}
                >
                  <span className="flex items-center gap-3 text-base font-medium text-[#4A3B32]">
                    <Icon className="h-5 w-5 text-[#A08C78]" strokeWidth={2} />
                    {t.title}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 flex-none text-[#A08C78] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="border-t border-[#EFE8DE] px-5 py-6">
                        <TreatmentBody item={t} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Treatments;

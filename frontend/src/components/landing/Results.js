import { motion } from "framer-motion";
import { ImageIcon, ArrowRight } from "lucide-react";
import { RESULTS } from "@/data/content";
import { CTAButton } from "./CTAButton";

const Placeholder = ({ label }) => (
  <div className="flex flex-1 flex-col items-center justify-center gap-2 bg-[#F4EFE7] py-10">
    <ImageIcon className="h-7 w-7 text-[#C9B9A6]" strokeWidth={1.5} />
    <span
      className="text-xs uppercase tracking-[0.2em] text-[#A08C78]"
      style={{ fontFamily: "'Work Sans', sans-serif" }}
    >
      {label}
    </span>
  </div>
);

export const Results = () => {
  return (
    <section
      id="resultados"
      data-testid="results-section"
      className="bg-[#F9F7F2] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <span
            className="text-sm uppercase tracking-[0.3em] text-[#A08C78]"
            style={{ fontFamily: "'Work Sans', sans-serif" }}
          >
            Prova Social
          </span>
          <h2
            className="mt-3 text-4xl font-light tracking-tight text-[#4A3B32] sm:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Resultados reais de quem confiou
          </h2>
        </div>

        {/* Horizontal scroll carousel */}
        <div
          className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 sm:mx-0 sm:px-0"
          data-testid="results-carousel"
        >
          {RESULTS.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-testid={`result-card-${r.id}`}
              className="w-[280px] flex-none snap-start rounded-2xl border border-[#D4C7BA] bg-white p-4 shadow-[0_10px_40px_-10px_rgba(74,59,50,0.08)] sm:w-[320px]"
            >
              <div className="flex h-56 gap-2 overflow-hidden rounded-xl">
                <Placeholder label="Antes" />
                <Placeholder label="Depois" />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <span
                  className="text-lg text-[#4A3B32]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {r.name}
                </span>
                <div className="flex gap-2">
                  {r.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="rounded-full border border-[#D4C7BA] bg-[#F9F7F2] px-3 py-1 text-xs font-medium text-[#4A3B32]"
                      style={{ fontFamily: "'Work Sans', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p
          className="mt-6 flex items-center gap-2 text-sm text-[#A08C78]"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          <ArrowRight className="h-4 w-4" /> Arraste para ver mais resultados
        </p>

        <div className="mt-12 flex justify-center">
          <CTAButton testId="cta-results" label="Quero esse resultado" size="lg" />
        </div>
      </div>
    </section>
  );
};

export default Results;

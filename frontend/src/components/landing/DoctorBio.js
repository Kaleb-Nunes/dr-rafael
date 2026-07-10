import { motion } from "framer-motion";
import { GraduationCap, HeartPulse, Award } from "lucide-react";
import { PHOTOS } from "@/data/content";
import { CTAButton } from "./CTAButton";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: "easeOut" },
  }),
};

const highlights = [
  { icon: GraduationCap, label: "Formação médica sólida", text: "Nutrologia e endocrinologia baseadas em evidência científica." },
  { icon: HeartPulse, label: "Avaliação completa", text: "Adipometria, antropometria e exames para diagnóstico preciso." },
  { icon: Award, label: "Acompanhamento próximo", text: "Protocolos individualizados com resultados reais e duradouros." },
];

export const DoctorBio = () => {
  return (
    <section
      id="doutor"
      data-testid="doctor-section"
      className="scroll-mt-16 bg-white py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid items-center gap-12 md:grid-cols-12">
          {/* Bento image cluster */}
          <div className="md:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <motion.img
                variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={0}
                src={PHOTOS.adipometro}
                alt="Dr. Rafael com adipômetro"
                className="col-span-2 h-72 w-full rounded-2xl object-cover shadow-[0_10px_40px_-10px_rgba(74,59,50,0.12)] sm:h-96"
              />
              <motion.img
                variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}
                src={PHOTOS.tablet}
                alt="Dr. Rafael analisando exames"
                className="h-48 w-full rounded-2xl object-cover shadow-[0_10px_40px_-10px_rgba(74,59,50,0.12)] sm:h-56"
              />
              <motion.img
                variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={2}
                src={PHOTOS.injetaveis}
                alt="Dr. Rafael e terapia injetável"
                className="h-48 w-full rounded-2xl object-cover shadow-[0_10px_40px_-10px_rgba(74,59,50,0.12)] sm:h-56"
              />
            </div>
          </div>

          {/* Text */}
          <div className="md:col-span-6 md:pl-8">
            <span
              className="text-sm uppercase tracking-[0.3em] text-[#A08C78]"
              style={{ fontFamily: "'Work Sans', sans-serif" }}
            >
              O Doutor
            </span>
            <h2
              className="mt-3 text-4xl font-light tracking-tight text-[#4A3B32] sm:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Medicina dedicada à sua transformação
            </h2>
            <p
              className="mt-6 text-base font-light leading-relaxed text-[#5D4A3E] sm:text-lg"
              style={{ fontFamily: "'Work Sans', sans-serif" }}
            >
              O Dr. Rafael une nutrologia e endocrinologia para tratar cada paciente
              de forma integral. Da avaliação da composição corporal ao equilíbrio
              hormonal, o cuidado é sempre individualizado, seguro e orientado por
              resultados reais.
            </p>
            <p
              className="mt-4 text-base font-light leading-relaxed text-[#5D4A3E] sm:text-lg"
              style={{ fontFamily: "'Work Sans', sans-serif" }}
            >
              Mais do que estética, o objetivo é saúde, disposição e qualidade de
              vida — com acompanhamento próximo em cada etapa da jornada.
            </p>

            <div className="mt-8 space-y-5">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[#D4C7BA] bg-[#F9F7F2]">
                    <h.icon className="h-5 w-5 text-[#42A79A]" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-base font-medium text-[#4A3B32]" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                      {h.label}
                    </p>
                    <p className="text-sm text-[#725C4D]" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                      {h.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <CTAButton testId="cta-doctor" size="lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorBio;

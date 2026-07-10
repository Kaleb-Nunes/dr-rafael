import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { DOCTOR, VIDEO, HERO_POSTER } from "@/data/content";

export const Hero = ({ videoUrl }) => {
  return (
    <section
      data-testid="hero-section"
      id="inicio"
      className="relative flex h-[100svh] min-h-[600px] w-full items-end justify-center overflow-hidden"
    >
      {/* Background media — full video shown (no zoom/crop) on desktop, cover on mobile */}
      <div className="absolute inset-0 bg-[#F9F7F2]">
        <video
          data-testid="hero-video"
          className="h-full w-full object-cover object-top md:object-contain"
          src={VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        {/* Subtle luminous overlay — very light, lets the vivid video shine */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F9F7F2]/20 via-transparent to-[#F9F7F2]/55" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 88%, rgba(249,247,242,0.55) 0%, rgba(249,247,242,0) 50%)" }} />
      </div>

      {/* Kicker — placed at the TOP, above the doctor's head (over the ceiling, no overlap) */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="absolute top-12 inset-x-0 z-10 px-6 text-center sm:top-16"
      >
        <span
          className="text-[0.7rem] uppercase tracking-[0.25em] text-[#A08C78] sm:text-sm sm:tracking-[0.5em]"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          Nutrologia &amp; Endocrinologia
        </span>
      </motion.div>

      {/* Content — name + CRM, kept low so the face stays clear */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-10 flex flex-col items-center px-6 text-center sm:mb-14"
      >
        <h1
          data-testid="hero-name"
          className="text-6xl font-light leading-none tracking-tight text-[#4A3B32] sm:text-7xl md:text-8xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {DOCTOR.name}
        </h1>

        <div className="mt-6 h-px w-16 bg-[#A08C78]/60" />

        <p
          data-testid="hero-crm"
          className="mt-6 text-sm tracking-[0.35em] text-[#725C4D] sm:text-base"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          {DOCTOR.crm}
        </p>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6, duration: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 text-[#A08C78]" />
      </motion.div>
    </section>
  );
};

export default Hero;

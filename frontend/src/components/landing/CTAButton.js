import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/content";

export const CTAButton = ({ label = "Agende sua Consulta", testId, size = "base" }) => {
  const padding = size === "lg" ? "px-10 py-5 text-lg" : "px-8 py-4 text-base";
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-3 rounded-full bg-[#42A79A] font-medium text-white ${padding} shadow-[0_8px_20px_-6px_rgba(66,167,154,0.45)] transition-colors duration-300 hover:bg-[#368E82]`}
      style={{ fontFamily: "'Work Sans', sans-serif" }}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2} />
      {label}
    </motion.a>
  );
};

export default CTAButton;

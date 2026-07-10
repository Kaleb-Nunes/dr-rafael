import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { LOGO, whatsappUrl } from "@/data/content";

const NAV_ITEMS = [
  { label: "Início", href: "/#inicio" },
  { label: "Tratamentos", href: "/#tratamentos" },
  { label: "O Doutor", href: "/#doutor" },
  { label: "Resultados", href: "/#resultados" },
  { label: "Contato", href: "/#contato" },
];

export const Navbar = ({ alwaysSolid = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (alwaysSolid) return;
    const onScroll = () => setScrolled(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysSolid]);

  const visible = alwaysSolid || scrolled;

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          data-testid="navbar"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-x-0 top-0 z-50 border-b border-[#EFE8DE] bg-[#F9F7F2]/85 backdrop-blur-md"
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
            <a href="/#inicio" data-testid="navbar-logo" className="flex items-center gap-3">
              <img src={LOGO} alt="Logo Dr. Rafael" className="h-9 w-9 rounded-full" />
              <span
                className="text-xl text-[#4A3B32]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Dr. Rafael
              </span>
            </a>

            {/* Desktop links */}
            <nav className="hidden items-center gap-8 md:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-testid={`nav-${item.label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "")}`}
                  className="text-sm text-[#725C4D] transition-colors duration-300 hover:text-[#42A79A]"
                  style={{ fontFamily: "'Work Sans', sans-serif" }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="nav-whatsapp"
                className="inline-flex items-center gap-2 rounded-full bg-[#42A79A] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#368E82]"
                style={{ fontFamily: "'Work Sans', sans-serif" }}
              >
                <MessageCircle className="h-4 w-4" /> Agendar
              </a>
            </nav>

            {/* Mobile toggle */}
            <button
              data-testid="navbar-menu-toggle"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C7BA] text-[#4A3B32] md:hidden"
              aria-label="Abrir menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {open && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden border-t border-[#EFE8DE] bg-[#F9F7F2] md:hidden"
              >
                <div className="flex flex-col px-6 py-4">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      data-testid={`nav-mobile-${item.label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "")}`}
                      className="border-b border-[#EFE8DE] py-3 text-base text-[#4A3B32]"
                      style={{ fontFamily: "'Work Sans', sans-serif" }}
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="nav-mobile-whatsapp"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#42A79A] px-6 py-3 text-base font-medium text-white"
                    style={{ fontFamily: "'Work Sans', sans-serif" }}
                  >
                    <MessageCircle className="h-4 w-4" /> Agende sua Consulta
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default Navbar;

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

interface NavigationProps {
  /** Force dark background (used on treatment pages with cream bg) */
  dark?: boolean;
}

export default function Navigation({ dark = false }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "BEHANDLINGAR", href: "/#behandlingar" },
    { label: "OM OSS", href: "/#om-oss" },
    { label: "KONTAKT", href: "/#boka" },
    { label: "BORNHOLM", href: "/bornholm" },
  ];

  const hasDarkBg = scrolled || menuOpen || dark;

  return (
    <>
      <motion.nav
        data-testid="nav-main"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-5 py-5 md:px-12 md:py-6 flex justify-between items-center ${
          hasDarkBg
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/30"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href="/"
          className="font-serif text-xl md:text-2xl tracking-tighter text-[#F5F0E8]"
          data-testid="nav-logo"
        >
          DELSOL
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[10px] uppercase tracking-[0.25em] text-[#F5F0E8] hover:text-[#C9A84C] transition-colors duration-500"
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-boka-tid"
            className="ml-4 border border-[#C9A84C] text-[#C9A84C] px-5 py-2.5 text-[10px] uppercase tracking-[0.25em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-400"
          >
            BOKA TID
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Meny"
          data-testid="nav-hamburger"
        >
          <span
            className={`block w-6 h-[1px] bg-[#F5F0E8] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-[1px] bg-[#F5F0E8] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-[1px] bg-[#F5F0E8] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
          />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col items-center justify-center gap-10"
            data-testid="mobile-menu"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMenuOpen(false)}
                className="font-serif italic text-4xl text-[#F5F0E8] hover:text-[#C9A84C] transition-colors duration-300"
                data-testid={`mobile-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              onClick={() => setMenuOpen(false)}
              className="mt-4 border border-[#C9A84C] text-[#C9A84C] px-10 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-400"
              data-testid="mobile-boka-tid"
            >
              BOKA TID
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

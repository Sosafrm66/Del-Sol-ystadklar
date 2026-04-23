import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import treatmentsVideo from "@assets/SnapInsta.to_AQP_yyjOirEhPiD9Qrw-DnNWS_wJ_ENqkaq07ebs90ZZZzEln_1776954956102.mp4";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "BEHANDLINGAR", href: "#behandlingar" },
    { label: "OM OSS", href: "#om-oss" },
    { label: "KONTAKT", href: "#boka" },
  ];

  return (
    <>
      <motion.nav
        data-testid="nav-main"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-5 py-5 md:px-12 md:py-6 flex justify-between items-center ${
          scrolled || menuOpen
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/30"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <a href="#" className="font-serif text-xl md:text-2xl tracking-tighter text-[#F5F0E8]" data-testid="nav-logo">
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
            href="#boka"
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
          <span className={`block w-6 h-[1px] bg-[#F5F0E8] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-[1px] bg-[#F5F0E8] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[1px] bg-[#F5F0E8] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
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
              href="#boka"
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
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#0A0A0A] flex items-center justify-center" data-testid="section-hero">
      <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
        <img
          src="/images/hero.png"
          alt="Lyxig skönhetsbehandling på DelSol Skönhetsvård i Ystad"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/20 via-transparent to-[#0A0A0A]" />
      </motion.div>

      <div className="relative z-10 text-center flex flex-col items-center px-5 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[#C9A84C] text-[10px] uppercase tracking-[0.35em] mb-6 md:mb-8"
        >
          YSTAD · SVERIGE
        </motion.div>

        <motion.h1
          className="text-[#F5F0E8] font-serif italic leading-none max-w-[95vw] md:max-w-[1200px] mb-8 md:mb-12"
          style={{ fontSize: "clamp(52px, 10vw, 130px)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          data-testid="hero-headline"
        >
          Skönhetsklinik<br />i Ystad
        </motion.h1>

        <motion.p
          className="text-[#D4B896] font-sans font-light text-xs md:text-sm uppercase tracking-[0.25em] mb-8 md:mb-12 max-w-xs md:max-w-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Botox · Fillers · Ansiktsbehandlingar · Laserbehandling
        </motion.p>

        <motion.a
          href="#boka"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="border border-[#C9A84C] text-[#C9A84C] px-8 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-500 inline-block"
          data-testid="hero-cta"
        >
          BOKA KONSULTATION
        </motion.a>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-10 md:h-14 bg-[#C9A84C]/50 mx-auto" />
      </motion.div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section className="py-20 md:py-48 px-5 md:px-12 bg-[#F5F0E8] overflow-hidden" data-testid="section-philosophy">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1000px] mx-auto"
      >
        <h2
          className="text-[#0A0A0A] font-serif italic leading-[0.9] mb-10 md:mb-12 md:-ml-6"
          style={{ fontSize: "clamp(44px, 8vw, 110px)" }}
        >
          SUBTILT.<br />AVSIKTLIGT.<br />RAFFINERAT.
        </h2>
        <div className="flex justify-end">
          <div className="w-full md:w-1/2">
            <div className="w-12 h-[1px] bg-[#C9A84C] mb-6" />
            <p className="font-serif italic text-lg md:text-2xl text-[#555555] leading-relaxed">
              Vi söker inte att förändra vem du är. Vi förfinar, polerar och lyfter fram det bästa i dig. Varje subtil insats är ett medvetet konstnärligt drag.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Treatments = () => {
  const treatments = [
    { title: "Ansiktsbehandling", desc: "Skräddarsydd hudvård för varaktig lyster och djup återhämtning." },
    { title: "Botox & Fillers", desc: "Subtila justeringar för naturlig, tidlös perfektion." },
    { title: "Kemisk Peeling", desc: "Cellförnyelse på djupet för klarare och jämnare hud." },
    { title: "Laserbehandling", desc: "Precisionsinriktad hudföryngring med kliniska resultat." },
    { title: "Hudvårdsbehandlingar", desc: "Professionell hudvård anpassad efter din hudtyp och dina behov." },
  ];

  return (
    <section id="behandlingar" className="py-16 md:py-48 px-5 md:px-12 bg-[#0A0A0A] text-[#F5F0E8]" data-testid="section-treatments">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[50vw] min-h-[280px] max-h-[600px] md:h-[80vh] md:max-h-none md:sticky md:top-24"
        >
          <video
            src={treatmentsVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="flex flex-col gap-0 pt-0 md:pt-16">
          <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-8 md:mb-12">VÅRA BEHANDLINGAR</div>
          {treatments.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              data-testid={`treatment-item-${i}`}
            >
              <div className="flex flex-col border-b border-[#2A2A2A] py-6 hover:border-[#C9A84C] transition-colors duration-500">
                <h3
                  className="font-serif mb-2 group-hover:text-[#C9A84C] transition-colors duration-500"
                  style={{ fontSize: "clamp(22px, 4vw, 42px)" }}
                >
                  {t.title}
                </h3>
                <p className="font-sans text-xs md:text-sm tracking-wide text-[#888888] leading-relaxed">{t.desc}</p>
              </div>
            </motion.div>
          ))}
          <motion.a
            href="#boka"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-10 self-start border border-[#C9A84C] text-[#C9A84C] px-8 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-400 inline-block"
            data-testid="treatments-cta"
          >
            BOKA TID
          </motion.a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="om-oss" className="py-16 md:py-48 px-5 md:px-12 bg-[#E8DDD0] relative overflow-hidden" data-testid="section-about">
      <div className="max-w-[1400px] mx-auto flex flex-col-reverse md:grid md:grid-cols-12 gap-10 md:gap-0">
        <motion.div
          className="md:col-span-5 md:col-start-2 flex flex-col justify-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-6">OM KLINIKEN</div>
          <p
            className="font-serif italic leading-tight text-[#0A0A0A] mb-6"
            style={{ fontSize: "clamp(24px, 4vw, 46px)" }}
          >
            Vi kombinerar klinisk precision med en djup förståelse för estetik.
          </p>
          <div className="w-10 h-[1px] bg-[#C9A84C] mb-6" />
          <p className="font-sans text-sm tracking-wide text-[#555555] leading-relaxed max-w-sm">
            Varje behandling är skräddarsydd — aldrig generisk. Vi lyssnar, analyserar och skapar resultat som känns naturliga och varaktiga.
          </p>
          <motion.a
            href="#boka"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-10 self-start border border-[#0A0A0A] text-[#0A0A0A] px-8 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[#0A0A0A] hover:text-[#F5F0E8] transition-all duration-400 inline-block"
            data-testid="about-cta"
          >
            BOKA KONSULTATION
          </motion.a>
        </motion.div>

        <motion.div
          className="md:col-span-4 md:col-start-8 relative w-full h-[60vw] min-h-[260px] max-h-[500px] md:h-[90vh] md:max-h-none md:-mt-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <img src="/images/about.png" alt="DelSol Skönhetsvård klinik i Ystad" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
};

const EditorialQuote = () => {
  return (
    <section className="py-20 md:py-64 bg-[#0A0A0A] text-center px-5" data-testid="section-quote">
      <motion.p
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif italic text-[#C9A84C] max-w-[1100px] mx-auto leading-tight"
        style={{ fontSize: "clamp(28px, 5vw, 72px)" }}
      >
        "SKÖNHET ÄR INTE EN SLUMP — DEN ÄR SKAPAD."
      </motion.p>
    </section>
  );
};

const Gallery = () => {
  return (
    <section className="py-16 md:py-48 px-5 md:px-12 bg-[#F5F0E8]" data-testid="section-gallery">
      <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-10 md:mb-16 text-center">RESULTAT & ESTETIK</div>
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="md:mt-24 h-[40vw] md:h-[80vh]"
          data-testid="gallery-image-1"
        >
          <img src="/images/gallery-1.png" alt="Skönhetsbehandling resultat" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.15 }}
          className="h-[40vw] md:h-[70vh]"
          data-testid="gallery-image-2"
        >
          <img src="/images/gallery-2.png" alt="Hudvård och estetisk behandling" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section
      id="boka"
      className="py-20 md:py-48 px-5 md:px-12 bg-[#F5F0E8] flex flex-col items-center justify-center text-center border-t border-[#D4B896]/50"
      data-testid="section-contact"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-8 md:gap-12 w-full max-w-lg"
      >
        <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em]">KONTAKT & BOKNING</div>
        <h2
          className="font-serif italic text-[#0A0A0A] leading-none"
          style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
        >
          Boka din tid
        </h2>
        <p className="font-sans text-sm text-[#777777] tracking-wide leading-relaxed max-w-xs">
          Vi välkomnar dig till en personlig konsultation. Kontakta oss för att boka din tid.
        </p>

        <div className="flex flex-col gap-3 font-sans text-xs md:text-sm tracking-[0.15em] text-[#555555] uppercase">
          <p data-testid="contact-address">Stortorget 8, 271 42 Ystad</p>
          <p data-testid="contact-phone">
            <a href="tel:+46411123456" className="hover:text-[#C9A84C] transition-colors duration-300">+46 411 123 456</a>
          </p>
          <p data-testid="contact-email">
            <a href="mailto:info@delsolskonhetsvard.se" className="hover:text-[#C9A84C] transition-colors duration-300">info@delsolskonhetsvard.se</a>
          </p>
        </div>

        <a
          href="tel:+46411123456"
          className="mt-4 bg-[#C9A84C] text-[#0A0A0A] px-12 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-[#B8973B] transition-all duration-400 inline-block font-medium"
          data-testid="contact-boka-btn"
        >
          BOKA TID
        </a>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-10 px-5 md:px-12 bg-[#0A0A0A] text-[#F5F0E8]" data-testid="footer">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-2xl md:text-3xl tracking-tighter">DELSOL</div>
        <div className="w-full md:w-px h-[1px] md:h-8 bg-[#C9A84C]/30" />
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          <span>Stortorget 8, Ystad</span>
          <span className="hidden md:block">·</span>
          <a href="tel:+46411123456" className="hover:text-[#C9A84C] transition-colors duration-300">+46 411 123 456</a>
        </div>
        <div className="text-[10px] uppercase tracking-[0.15em] text-[#444444]">
          © {new Date().getFullYear()} DelSol Skönhetsvård
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-[#F5F0E8] min-h-screen text-[#0A0A0A] selection:bg-[#C9A84C] selection:text-[#0A0A0A]">
      <Navigation />
      <Hero />
      <Philosophy />
      <Treatments />
      <About />
      <EditorialQuote />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

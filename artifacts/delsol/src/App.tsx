import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 py-6 md:px-12 flex justify-between items-center ${
        scrolled ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#C9A84C]/30" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`font-serif text-2xl tracking-tighter ${scrolled ? "text-[#F5F0E8]" : "text-[#F5F0E8]"}`}>
        DELSOL
      </div>
      <div className="hidden md:flex gap-12 text-[10px] letter-spacing-widest uppercase text-[#F5F0E8]">
        <a href="#behandlingar" className="hover:text-[#C9A84C] transition-colors duration-500">BEHANDLINGAR</a>
        <a href="#om-oss" className="hover:text-[#C9A84C] transition-colors duration-500">OM OSS</a>
        <a href="#boka" className="hover:text-[#C9A84C] transition-colors duration-500">BOKA</a>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#0A0A0A] flex items-center justify-center">
      <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
        <img
          src="/images/hero.png"
          alt="Luxury Beauty"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
      </motion.div>

      <div className="relative z-10 text-center flex flex-col items-center px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[#C9A84C] text-[10px] uppercase letter-spacing-widest mb-8"
        >
          YSTAD · SVERIGE
        </motion.div>
        
        <motion.h1 
          className="text-[#F5F0E8] text-fluid-hero font-serif italic leading-none max-w-[1200px] mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          PRECISION <br className="md:hidden"/>IS BEAUTY
        </motion.h1>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="border border-[#C9A84C] text-[#C9A84C] px-8 py-4 text-[10px] uppercase letter-spacing-widest hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-500"
        >
          BOKA KONSULTATION
        </motion.button>
      </div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section className="py-32 md:py-48 px-6 md:px-12 bg-[#F5F0E8] flex flex-col items-center justify-center text-center relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1000px] mx-auto relative z-10"
      >
        <h2 className="text-[#0A0A0A] text-fluid-h2 font-serif italic leading-none mb-12 -ml-4 md:-ml-12">
          SUBTLE.<br/>INTENTIONAL.<br/>REFINED.
        </h2>
        <div className="w-full flex justify-end">
          <div className="w-full md:w-1/2 text-left">
            <div className="w-16 h-[1px] bg-[#C9A84C] mb-8" />
            <p className="font-serif italic text-xl md:text-3xl text-[#555555] leading-relaxed">
              We do not seek to change who you are. We refine, we polish, we elevate. Every subtle intervention is a deliberate stroke of artistry.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Treatments = () => {
  const treatments = [
    { title: "Ansiktsbehandling", desc: "Skräddarsydd hudvård för varaktig lyster." },
    { title: "Botox & Fillers", desc: "Subtila justeringar för naturlig perfektion." },
    { title: "Kemisk Peeling", desc: "Cellförnyelse på djupet." },
    { title: "Laserbehandling", desc: "Precisionsinriktad hudföryngring." }
  ];

  return (
    <section id="behandlingar" className="py-24 md:py-48 px-6 md:px-12 bg-[#0A0A0A] text-[#F5F0E8]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[60vh] md:h-[80vh] w-full"
        >
          <img src="/images/treatments.png" alt="Treatments" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
          <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 hidden md:block">
            <h2 className="text-fluid-h2 font-serif italic text-[#F5F0E8] opacity-80 mix-blend-difference">RITUALS</h2>
          </div>
        </motion.div>

        <div className="flex flex-col gap-12">
          <div className="text-[#C9A84C] text-[10px] uppercase letter-spacing-widest">VÅRA BEHANDLINGAR</div>
          {treatments.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="flex flex-col border-b border-[#333333] pb-6 hover:border-[#C9A84C] transition-colors duration-500">
                <h3 className="font-serif text-3xl md:text-5xl mb-3 group-hover:text-[#C9A84C] transition-colors duration-500">{t.title}</h3>
                <p className="font-sans text-sm tracking-wide text-[#AAAAAA]">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="om-oss" className="py-32 md:py-48 px-6 md:px-12 bg-[#E8DDD0] relative">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <motion.div 
          className="md:col-span-5 md:col-start-2 z-10 flex flex-col justify-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="text-[#C9A84C] text-[10px] uppercase letter-spacing-widest mb-8">OM KLINIKEN</div>
          <p className="font-serif italic text-3xl md:text-5xl leading-tight text-[#0A0A0A] mb-8">
            Vi kombinerar klinisk precision med en djup förståelse för estetik.
          </p>
          <p className="font-sans text-sm tracking-wide text-[#555555] max-w-sm uppercase">
            Varje behandling är skräddarsydd — aldrig generisk.
          </p>
        </motion.div>
        
        <motion.div 
          className="md:col-span-4 md:col-start-8 relative h-[70vh] md:h-[90vh] md:-mt-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <img src="/images/about.png" alt="About Clinic" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
};

const EditorialQuote = () => {
  return (
    <section className="py-32 md:py-64 bg-[#0A0A0A] text-center px-6">
      <motion.h2 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif italic text-fluid-h3 text-[#C9A84C] max-w-[1200px] mx-auto leading-none"
      >
        "BEAUTY IS NOT AN ACCIDENT — IT IS CRAFTED."
      </motion.h2>
    </section>
  );
};

const Gallery = () => {
  return (
    <section className="py-24 md:py-48 px-6 md:px-12 bg-[#F5F0E8]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="md:mt-24 h-[60vh] md:h-[80vh]"
        >
          <img src="/images/gallery-1.png" alt="Gallery detail 1" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="h-[60vh] md:h-[70vh]"
        >
          <img src="/images/gallery-2.png" alt="Gallery detail 2" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="boka" className="py-32 md:py-48 px-6 md:px-12 bg-[#F5F0E8] flex flex-col items-center justify-center text-center border-t border-[#E8DDD0]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-12"
      >
        <div className="text-[#C9A84C] text-[10px] uppercase letter-spacing-widest">KONTAKT</div>
        <h2 className="font-serif italic text-fluid-h3 text-[#0A0A0A] leading-none mb-4">RESERVE YOUR TIME</h2>
        
        <div className="flex flex-col gap-2 font-sans text-sm tracking-wide text-[#555555] uppercase">
          <p>Stortorget 8, Ystad, Sweden</p>
          <p>+46 411 123 456</p>
          <p>info@delsolskonhetsvard.se</p>
        </div>

        <button className="mt-8 border border-[#C9A84C] text-[#C9A84C] px-12 py-5 text-[10px] uppercase letter-spacing-widest hover:bg-[#C9A84C] hover:text-[#F5F0E8] transition-all duration-500 tracking-[0.3em]">
          BOKA NU
        </button>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 md:px-12 bg-[#0A0A0A] text-[#F5F0E8] flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="font-serif text-3xl tracking-tighter">DELSOL</div>
      <div className="hidden md:block w-px h-8 bg-[#C9A84C]/30" />
      <div className="text-[10px] uppercase letter-spacing-widest text-[#AAAAAA]">
        © {new Date().getFullYear()} DelSol Skönhetsvård. All rights reserved.
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-[#F5F0E8] min-h-screen text-[#0A0A0A] selection:bg-[#C9A84C] selection:text-[#F5F0E8]">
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
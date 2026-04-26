import React, { useEffect, useState } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import treatmentsVideo from "@assets/SnapInsta.to_AQP_yyjOirEhPiD9Qrw-DnNWS_wJ_ENqkaq07ebs90ZZZzEln_1776954956102.mp4";
import Navigation from "@/components/Navigation";
import TreatmentPage from "@/pages/TreatmentPage";
import BornholmPage from "@/pages/BornholmPage";
import { treatments } from "@/data/treatments";

/* ─── Hero ─────────────────────────────────────────────────────────────────── */

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      className="relative h-[100dvh] w-full overflow-hidden bg-[#0A0A0A] flex items-center justify-center"
      data-testid="section-hero"
    >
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
          Botox · Fillers · Skinbooster · PRP · Fettupplösande
        </motion.p>

        <motion.a
          href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012?sids=1751760"
          target="_blank"
          rel="noopener noreferrer"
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

/* ─── Philosophy ────────────────────────────────────────────────────────────── */

const Philosophy = () => (
  <section
    className="py-20 md:py-48 px-5 md:px-12 bg-[#F5F0E8] overflow-hidden"
    data-testid="section-philosophy"
  >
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

/* ─── Treatments ─────────────────────────────────────────────────────────────── */

const TreatmentsSection = () => {
  const [, setLocation] = useLocation();

  return (
    <section
      id="behandlingar"
      className="py-16 md:py-48 px-5 md:px-12 bg-[#0A0A0A] text-[#F5F0E8]"
      data-testid="section-treatments"
    >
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
          <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-8 md:mb-12">
            VÅRA BEHANDLINGAR
          </div>

          {treatments.map((t, i) => (
            <motion.a
              key={t.slug}
              href={`/behandlingar/${t.slug}`}
              onClick={(e) => {
                e.preventDefault();
                setLocation(`/behandlingar/${t.slug}`);
                window.scrollTo(0, 0);
              }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer block"
              data-testid={`treatment-item-${i}`}
            >
              <div className="flex items-center justify-between border-b border-[#2A2A2A] py-6 hover:border-[#C9A84C] transition-colors duration-500">
                <div>
                  <h3
                    className="font-serif mb-2 group-hover:text-[#C9A84C] transition-colors duration-500"
                    style={{ fontSize: "clamp(22px, 4vw, 42px)" }}
                  >
                    {t.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm tracking-wide text-[#888888] leading-relaxed">
                    {t.tagline}
                  </p>
                </div>
                <span className="text-[#C9A84C] opacity-40 group-hover:opacity-100 transition-opacity duration-400 text-xl ml-6 shrink-0">
                  →
                </span>
              </div>
            </motion.a>
          ))}

          <motion.a
            href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012"
            target="_blank"
            rel="noopener noreferrer"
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

/* ─── About ──────────────────────────────────────────────────────────────────── */

const About = () => (
  <section
    id="om-oss"
    className="py-16 md:py-48 px-5 md:px-12 bg-[#E8DDD0] relative overflow-hidden"
    data-testid="section-about"
  >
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
          DelSol Skönhetsvård erbjuder professionella injektionsbehandlingar med fokus på naturliga resultat och högsta kvalitet. Vi utför botox, fillers, skinbooster, PRP och flera skräddarsydda behandlingar — av leg. sjuksköterska Maylin Del Sol Tapanes, IVO-registrerad.
        </p>
        <motion.a
          href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012?sids=1751760"
          target="_blank"
          rel="noopener noreferrer"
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
        <video
          src="/videos/clinic.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-bottom"
        />
      </motion.div>
    </div>
  </section>
);

/* ─── Quote ──────────────────────────────────────────────────────────────────── */

const EditorialQuote = () => (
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

/* ─── Brand Video ────────────────────────────────────────────────────────────── */

const BrandVideo = () => (
  <section className="w-full bg-[#0A0A0A] overflow-hidden" data-testid="section-brand-video">
    <video
      src="/videos/video2.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full max-h-[80vh] object-cover"
    />
  </section>
);

/* ─── Gallery ────────────────────────────────────────────────────────────────── */

const Gallery = () => (
  <section className="py-16 md:py-48 px-5 md:px-12 bg-[#F5F0E8]" data-testid="section-gallery">
    <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-10 md:mb-16 text-center">
      RESULTAT & ESTETIK
    </div>
    <div className="max-w-[1400px] mx-auto grid grid-cols-2 gap-4 md:gap-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="md:mt-24 h-[40vw] md:h-[80vh]"
        data-testid="gallery-image-1"
      >
        <img
          src="/images/gallery-1.jpeg"
          alt="Fillers läppar resultat"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.15 }}
        className="h-[40vw] md:h-[70vh]"
        data-testid="gallery-image-2"
      >
        <img
          src="/images/gallery-2.jpeg"
          alt="Fillers läppar resultat"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  </section>
);

/* ─── Contact ────────────────────────────────────────────────────────────────── */

const HOURS = [
  { day: "Måndag", time: "11:00 – 20:00" },
  { day: "Tisdag", time: "10:00 – 20:00" },
  { day: "Onsdag", time: "10:00 – 20:00" },
  { day: "Torsdag", time: "10:00 – 20:00" },
  { day: "Fredag", time: "10:00 – 18:00" },
  { day: "Lördag", time: "10:00 – 15:00" },
  { day: "Söndag", time: "Stängt" },
];

const Contact = () => (
  <section
    id="boka"
    className="py-20 md:py-48 px-5 md:px-12 bg-[#F5F0E8] border-t border-[#D4B896]/50"
    data-testid="section-contact"
  >
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
      {/* Left — heading + contact details */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex flex-col gap-8"
      >
        <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em]">KONTAKT & BOKNING</div>
        <h2
          className="font-serif italic text-[#0A0A0A] leading-none"
          style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
        >
          Boka din tid
        </h2>
        <p className="font-sans text-sm text-[#777777] tracking-wide leading-relaxed max-w-xs">
          Vi välkomnar dig till en personlig konsultation. Boka enkelt via telefon.
        </p>

        <div className="flex flex-col gap-4 font-sans text-xs md:text-sm tracking-[0.15em] text-[#555555]">
          <div className="flex items-start gap-3" data-testid="contact-address">
            <span className="text-[#C9A84C] shrink-0 mt-0.5">—</span>
            <span>Pilgränd 4, 271 42 Ystad</span>
          </div>
          <div className="flex items-start gap-3" data-testid="contact-phone">
            <span className="text-[#C9A84C] shrink-0 mt-0.5">—</span>
            <a href="tel:+46704856825" className="hover:text-[#C9A84C] transition-colors duration-300">
              070-485 68 25
            </a>
          </div>
        </div>

        <a
          href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012"
          target="_blank"
          rel="noopener noreferrer"
          className="self-start mt-2 bg-[#C9A84C] text-[#0A0A0A] px-12 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-[#B8973B] transition-all duration-400 inline-block font-medium"
          data-testid="contact-boka-btn"
        >
          BOKA TID
        </a>

        <p className="font-sans text-xs text-[#AAAAAA] tracking-wide mt-2">
          Kostnadsfri konsultation ingår. Välj tjänst och tid som passar dig.
        </p>
      </motion.div>

      {/* Right — opening hours */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.15 }}
        className="flex flex-col gap-6"
      >
        <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em]">ÖPPETTIDER</div>
        <div className="w-8 h-[1px] bg-[#C9A84C]/50 mb-2" />
        <div className="flex flex-col" data-testid="opening-hours">
          {HOURS.map(({ day, time }, i) => (
            <div
              key={day}
              className={`flex justify-between items-center py-3.5 border-b font-sans text-sm tracking-wide ${
                i === HOURS.length - 1
                  ? "border-transparent"
                  : "border-[#D4B896]/40"
              } ${time === "Stängt" ? "text-[#AAAAAA]" : "text-[#444444]"}`}
            >
              <span className="uppercase text-[11px] tracking-[0.2em]">{day}</span>
              <span>{time}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-6 border-t border-[#D4B896]/40">
          <p className="font-sans text-xs text-[#888888] tracking-wide leading-relaxed">
            Leg. sjuksköterska Maylin Del Sol Tapanes · IVO-registrerad
          </p>
          <p className="font-sans text-xs text-[#AAAAAA] tracking-wide mt-1">
            4,9 av 5 — 310 recensioner
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

/* ─── Footer ──────────────────────────────────────────────────────────────────── */

const Footer = () => (
  <footer className="py-10 px-5 md:px-12 bg-[#0A0A0A] text-[#F5F0E8]" data-testid="footer">
    <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col items-center md:items-start gap-3">
        <div className="font-serif text-2xl md:text-3xl tracking-tighter">DELSOL</div>
        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/delsol_skonhetsvard?igsh=YzJlaG5vbnZvZWN6" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#444444] hover:text-[#C9A84C] transition-colors duration-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="https://www.facebook.com/share/1FZ6bybs2D/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[#444444] hover:text-[#C9A84C] transition-colors duration-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
        </div>
      </div>
      <div className="w-full md:w-px h-[1px] md:h-8 bg-[#C9A84C]/30" />
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[10px] uppercase tracking-[0.2em] text-[#666666]">
        <span>Pilgränd 4, Ystad</span>
        <span className="hidden md:block">·</span>
        <a href="tel:+46704856825" className="hover:text-[#C9A84C] transition-colors duration-300">
          070-485 68 25
        </a>
      </div>
      <div className="flex flex-col items-center md:items-end gap-1">
        <div className="text-[10px] uppercase tracking-[0.15em] text-[#444444]">
          © {new Date().getFullYear()} DelSol Skönhetsvård
        </div>
        <a href="/bornholm" className="text-[10px] uppercase tracking-[0.15em] text-[#333333] hover:text-[#C9A84C] transition-colors duration-300">
          Kunder från Bornholm →
        </a>
        <a href="https://clearstepdigital.se" target="_blank" rel="noopener noreferrer" className="text-[9px] tracking-[0.1em] text-[#2a2a2a] hover:text-[#444444] transition-colors duration-300">
          Design by Clearstep Digital
        </a>
      </div>
    </div>
  </footer>
);

/* ─── Home page ───────────────────────────────────────────────────────────────── */

function HomePage() {
  return (
    <div
      className="bg-[#F5F0E8] min-h-screen text-[#0A0A0A] selection:bg-[#C9A84C] selection:text-[#0A0A0A]"
    >
      <Navigation />
      <Hero />
      <Philosophy />
      <TreatmentsSection />
      <About />
      <EditorialQuote />
      <BrandVideo />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

/* ─── App with routing ────────────────────────────────────────────────────────── */

function RedirectFillersPage() {
  const [, setLocation] = useLocation();
  useEffect(() => { setLocation("/behandlingar/fillers"); }, []);
  return null;
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/behandlingar/botox-fillers" component={RedirectFillersPage} />
        <Route path="/behandlingar/:slug" component={TreatmentPage} />
        <Route path="/bornholm" component={BornholmPage} />
        <Route path="/" component={HomePage} />
        <Route>
          <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
            <div className="text-center">
              <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#C9A84C] mb-4">404</p>
              <h1 className="font-serif italic text-5xl text-[#0A0A0A] mb-8">Sidan hittades inte</h1>
              <a href="/" className="border border-[#0A0A0A] text-[#0A0A0A] px-8 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[#0A0A0A] hover:text-[#F5F0E8] transition-all duration-400 inline-block">
                TILLBAKA TILL START
              </a>
            </div>
          </div>
        </Route>
      </Switch>
    </WouterRouter>
  );
}

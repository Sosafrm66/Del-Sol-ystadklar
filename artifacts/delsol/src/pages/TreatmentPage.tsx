import React from "react";
import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { getTreatmentBySlug } from "@/data/treatments";
import Navigation from "@/components/Navigation";

export default function TreatmentPage() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const treatment = getTreatmentBySlug(params.slug);

  if (!treatment) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
        <div className="text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#C9A84C] mb-4">404</p>
          <h1 className="font-serif italic text-5xl text-[#0A0A0A] mb-8">Behandling hittades inte</h1>
          <a href="/" className="border border-[#0A0A0A] text-[#0A0A0A] px-8 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[#0A0A0A] hover:text-[#F5F0E8] transition-all duration-400 inline-block">
            TILLBAKA TILL START
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F0E8] min-h-screen text-[#0A0A0A] selection:bg-[#C9A84C] selection:text-[#0A0A0A]">
      <Navigation dark />

      {/* Hero */}
      <section className="relative h-[70vh] md:h-[90vh] w-full overflow-hidden bg-[#0A0A0A]" data-testid="treatment-hero">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={treatment.heroImage}
            alt={treatment.title}
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/30 via-transparent to-[#0A0A0A]/80" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-5 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[#C9A84C] text-[10px] uppercase tracking-[0.35em] mb-4 flex items-center gap-4"
          >
            <a href="/" className="hover:opacity-60 transition-opacity duration-300">START</a>
            <span className="text-[#C9A84C]/50">·</span>
            <a href="/#behandlingar" className="hover:opacity-60 transition-opacity duration-300">BEHANDLINGAR</a>
            <span className="text-[#C9A84C]/50">·</span>
            <span>{treatment.title.toUpperCase()}</span>
          </motion.div>

          <motion.h1
            className="text-[#F5F0E8] font-serif italic leading-none max-w-[900px]"
            style={{ fontSize: "clamp(44px, 8vw, 110px)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            data-testid="treatment-title"
          >
            {treatment.title}
          </motion.h1>

          <motion.p
            className="text-[#D4B896] font-sans font-light text-xs md:text-sm uppercase tracking-[0.25em] mt-5 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {treatment.tagline}
          </motion.p>

          {treatment.services && treatment.services.length > 0 && (
            <motion.a
              href="#priser"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-6 self-start text-[#C9A84C]/80 font-sans text-[10px] uppercase tracking-[0.3em] hover:text-[#C9A84C] transition-colors duration-300 flex items-center gap-2"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("priser")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>SE PRISER</span>
              <span className="text-base leading-none">↓</span>
            </motion.a>
          )}
        </div>
      </section>

      {/* Intro */}
      <section className="py-8 md:py-24 px-5 md:px-16 bg-[#F5F0E8]">
        <div className="max-w-[900px] mx-auto">
          <motion.p
            className="font-serif italic leading-tight text-[#0A0A0A]"
            style={{ fontSize: "clamp(22px, 3.5vw, 42px)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
            data-testid="treatment-intro"
          >
            {treatment.intro}
          </motion.p>
        </div>
      </section>

      {/* Services & Pricing */}
      {treatment.services && treatment.services.length > 0 && (
        <section id="priser" className="py-8 md:py-24 px-5 md:px-16 bg-[#F5F0E8]" data-testid="treatment-services">
          <div className="max-w-[900px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-10">PRISER</div>
              <div className="flex flex-col">
                {treatment.services.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className={`flex items-center justify-between gap-4 py-5 ${
                      i < treatment.services!.length - 1 ? "border-b border-[#D4B896]/50" : ""
                    }`}
                    data-testid={`service-row-${i}`}
                  >
                    <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                      <span className="font-serif text-base md:text-lg text-[#0A0A0A] leading-snug">{s.name}</span>
                      <span className="font-sans text-[11px] text-[#AAAAAA] tracking-[0.15em] uppercase">{s.duration}</span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-sans text-sm md:text-base text-[#C9A84C] tracking-wide whitespace-nowrap">
                        {s.price}
                      </span>
                      <a
                        href={s.bokadirektUrl ?? treatment.bokadirektUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#C9A84C] text-[#C9A84C] px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300 whitespace-nowrap"
                        data-testid={`service-book-${i}`}
                      >
                        BOKA
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Consultation note */}
      <section className="pb-6 md:pb-10 px-5 md:px-16 bg-[#F5F0E8]">
        <div className="max-w-[900px] mx-auto border-t border-[#D4B896]/40 pt-5">
          <p className="font-sans text-xs text-[#AAAAAA] tracking-wide leading-relaxed">
            Alla behandlingar kräver konsultation innan — kostnadsfri och ingår alltid i ditt första besök.
          </p>
        </div>
      </section>

      {/* Description + Benefits */}
      <section className="py-0 md:py-8 pb-8 md:pb-24 px-5 md:px-16 bg-[#F5F0E8]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="w-10 h-[1px] bg-[#C9A84C] mb-8" />
            <p className="font-sans text-sm md:text-base text-[#444444] leading-relaxed tracking-wide">
              {treatment.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-8">FÖRDELAR</div>
            <ul className="flex flex-col gap-4">
              {treatment.benefits.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07 }}
                  className="flex items-start gap-4 border-b border-[#D4B896]/40 pb-4"
                  data-testid={`benefit-${i}`}
                >
                  <span className="text-[#C9A84C] mt-1 shrink-0">—</span>
                  <span className="font-sans text-sm text-[#333333] tracking-wide leading-relaxed">{b}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Practical Info */}
      <section className="py-10 md:py-20 px-5 md:px-16 bg-[#E8DDD0]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {[
            { label: "BEHANDLINGSTID", value: treatment.duration },
            { label: "PASSAR FÖR", value: treatment.suitable },
            { label: "EFTERVÅRD", value: treatment.aftercare },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              data-testid={`info-block-${i}`}
            >
              <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-4">{item.label}</div>
              <div className="w-8 h-[1px] bg-[#C9A84C]/50 mb-5" />
              <p className="font-sans text-sm text-[#555555] leading-relaxed tracking-wide">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Before / After gallery — Botox, Fillers & PRP */}
      {(treatment.slug === "fillers" || treatment.slug === "botox" || treatment.slug === "prp") && (
        <section className="py-16 md:py-32 px-5 md:px-16 bg-[#F5F0E8]" data-testid="before-after-section">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="mb-12"
            >
              <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-4">VERKLIGA RESULTAT</div>
              <p className="font-serif italic text-[#0A0A0A] text-xl md:text-2xl max-w-md">
                Verkliga resultat från kliniken
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 mb-3 md:mb-6">
              {[
                {
                  src: treatment.slug === "botox" ? "/images/before-botox.jpeg" : treatment.slug === "prp" ? "/images/before-prp.jpeg" : "/images/before-fillers.jpeg",
                  label: "FÖRE",
                  delay: 0,
                },
                {
                  src: treatment.slug === "botox" ? "/images/after-botox.jpeg" : treatment.slug === "prp" ? "/images/after-prp.jpeg" : "/images/after-fillers.jpeg",
                  label: "EFTER",
                  delay: 0.1,
                },
              ].map(({ src, label, delay }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay }}
                  className="relative overflow-hidden"
                  data-testid={`ba-image-${label.toLowerCase()}`}
                >
                  <img
                    src={src}
                    alt={`${treatment.title} ${label.toLowerCase()}`}
                    className="w-full h-[56vw] md:h-[420px] object-cover object-center"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#0A0A0A] text-[#C9A84C] font-sans text-[10px] uppercase tracking-[0.3em] px-3 py-1.5">
                      {label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {treatment.slug === "fillers" && <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
              {[
                { src: "/images/result-lips-composite.jpeg", caption: "Läppfillers — volym och kontur", delay: 0 },
                { src: "/images/result-chin-composite.jpeg", caption: "Fillers — käklinje & haka", delay: 0.1 },
              ].map(({ src, caption, delay }) => (
                <motion.div
                  key={caption}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay }}
                  className="relative overflow-hidden"
                  data-testid="ba-composite"
                >
                  <img
                    src={src}
                    alt={caption}
                    className="w-full object-cover object-center"
                  />
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-[#0A0A0A]/70 to-transparent">
                    <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#F5F0E8]">{caption}</span>
                  </div>
                </motion.div>
              ))}
            </div>}
          </div>
        </section>
      )}

      {/* Product showcase — Skinbooster only */}
      {treatment.slug === "skinbooster" && (
        <section className="py-16 md:py-32 px-5 md:px-16 bg-[#0A0A0A]" data-testid="products-section">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="mb-12"
            >
              <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-3">PRODUKTERNA VI ANVÄNDER</div>
              <p className="font-serif italic text-[#F5F0E8] text-lg md:text-2xl max-w-lg">
                Kliniskt testade preparat i framkant av hudvårdsvetenskap.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
              {[
                { src: "/images/product-profhilo.jpeg", name: "Profhilo & Profhilo Structura", desc: "Hyaluronsyra-baserad anti-age treatment för fasthet och elasticitet." },
                { src: "/images/product-ameela.jpeg", name: "Ameela Exosomes", desc: "Nästa generation hudföryngring med exosom-teknologi för djup regenerering." },
              ].map(({ src, name, desc }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="flex flex-col gap-5"
                  data-testid={`product-card-${i}`}
                >
                  <div className="overflow-hidden bg-[#111111]">
                    <img
                      src={src}
                      alt={name}
                      className="w-full h-[260px] md:h-[340px] object-cover object-center hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div>
                    <div className="font-serif italic text-[#F5F0E8] text-lg md:text-xl mb-1">{name}</div>
                    <p className="font-sans text-xs text-[#888888] tracking-wide leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 md:py-32 px-5 bg-[#0A0A0A] text-center" data-testid="treatment-cta">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em]">NÄSTA STEG</div>
          <p
            className="font-serif italic text-[#F5F0E8] leading-tight max-w-[700px]"
            style={{ fontSize: "clamp(28px, 4vw, 56px)" }}
          >
            Redo att boka din {treatment.title.toLowerCase()}?
          </p>
          <p className="font-sans text-sm text-[#888888] tracking-wide max-w-sm text-center">
            Boka direkt i vår kalender — enkelt och snabbt.
          </p>
          <a
            href={treatment.bokadirektUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-[#C9A84C] text-[#0A0A0A] px-12 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-[#B8973B] transition-all duration-400 inline-block font-medium"
            data-testid="treatment-book-btn"
          >
            BOKA TID
          </a>
          <a
            href="https://www.bokadirekt.se/places/delsol-skonhetsvard-43012?sids=1751760"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#666666] text-[10px] uppercase tracking-[0.2em] hover:text-[#C9A84C] transition-colors duration-300"
          >
            Kostnadsfri konsultation →
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-5 md:px-12 bg-[#0A0A0A] border-t border-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="/" className="font-serif text-2xl md:text-3xl tracking-tighter text-[#F5F0E8]">DELSOL</a>
          <div className="w-full md:w-px h-[1px] md:h-8 bg-[#C9A84C]/30" />
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[10px] uppercase tracking-[0.2em] text-[#666666]">
            <span>Pilgränd 4, Ystad</span>
            <span className="hidden md:block">·</span>
            <a href="tel:+46704856825" className="hover:text-[#C9A84C] transition-colors duration-300">070-485 68 25</a>
          </div>
          <div className="text-[10px] uppercase tracking-[0.15em] text-[#444444]">
            © {new Date().getFullYear()} DelSol Skönhetsvård
          </div>
        </div>
      </footer>
    </div>
  );
}

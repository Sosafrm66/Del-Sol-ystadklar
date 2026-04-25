import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import { BOKADIREKT_BASE } from "@/data/treatments";

const BOKA_BASE = "https://www.bokadirekt.se/boka-tjanst/delsol-skonhetsvard-43012";

const FEATURED = [
  {
    name: "Botox 1 område",
    duration: "15 min",
    price: "1 900 kr",
    url: `${BOKA_BASE}/botox-1-omrade-1707580`,
  },
  {
    name: "Fillers (Revolax 1,1 ml)",
    duration: "30 min",
    price: "2 500 kr",
    url: `${BOKA_BASE}/fillers-1692280`,
  },
  {
    name: "Profhilo 2 ml",
    duration: "45 min",
    price: "3 000 kr",
    url: `${BOKA_BASE}/profhilo-2ml-1756084`,
  },
  {
    name: "Mini lyx paket (Botox 3 områden + Fillers 1 ml)",
    duration: "35 min",
    price: "5 500 kr",
    url: `${BOKA_BASE}/mini-lyx-paket-1707573`,
  },
];

const FAQS = [
  {
    q: "Behöver jag konsultation innan behandling?",
    a: "Ja — alla behandlingar kräver konsultation innan. Konsultationen är kostnadsfri och ingår alltid. Boka via Bokadirekt så planerar vi allt i ett besök.",
  },
  {
    q: "Kan jag kombinera behandling med en dagsutflykt?",
    a: "Absolut. Ystads medeltida stadskärna, stränder och restauranger ligger ett stenkast från kliniken — ett perfekt tillägg till din behandlingsdag.",
  },
  {
    q: "Vilka betalningsmetoder accepteras?",
    a: "Vi tar emot Swish, bankkort och faktura. Betalning sker på plats efter behandlingen.",
  },
  {
    q: "Gäller svenska priser?",
    a: "Ja, alla priser anges i svenska kronor (SEK). Du kan enkelt växla DKK till SEK via din bank eller kort.",
  },
  {
    q: "Hur bokar jag tid?",
    a: "Enklast via vår bokningssida på Bokadirekt — välj behandling, datum och tid. Du kan också ringa oss på 070-485 68 00.",
  },
];

export default function BornholmPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Skönhetsklinik i Ystad för Bornholmsbor | DelSol Skönhetsvård";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Bor du på Bornholm? Med Bornholmslinjen tar det bara 1 h 20 min till DelSol Skönhetsvård i Ystad. Botox, fillers och skinbooster av leg. sjuksköterska. Kostnadsfri konsultation ingår."
      );
    }
    return () => {
      document.title = "DelSol Skönhetsvård Ystad | Botox, Fillers & Ansiktsbehandlingar";
      if (meta) {
        meta.setAttribute(
          "content",
          "Lyxig skönhetsklinik i Ystad. Vi erbjuder professionell botox, fillers, kemisk peeling, laserbehandling och ansiktsbehandlingar. Boka din tid idag."
        );
      }
    };
  }, []);

  return (
    <div className="bg-[#F5F0E8] min-h-screen text-[#0A0A0A] selection:bg-[#C9A84C] selection:text-[#0A0A0A]">
      <Navigation dark />

      {/* Hero */}
      <section className="relative h-[80vh] md:h-[95vh] w-full overflow-hidden bg-[#0A0A0A]">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero.png"
            alt="DelSol Skönhetsvård Ystad — för kunder från Bornholm"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/40 via-transparent to-[#0A0A0A]/85" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-28 px-5 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="text-[#C9A84C] text-[10px] uppercase tracking-[0.4em]">FRÅN BORNHOLM</span>
            <span className="w-6 h-[1px] bg-[#C9A84C]/50" />
            <span className="text-[#C9A84C]/60 text-[10px] uppercase tracking-[0.25em]">YSTAD · SVERIGE</span>
          </motion.div>

          <motion.h1
            className="text-[#F5F0E8] font-serif italic leading-none max-w-[920px]"
            style={{ fontSize: "clamp(38px, 7.5vw, 100px)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Världsklass skönhetsvård — en båttur bort
          </motion.h1>

          <motion.p
            className="text-[#D4B896] font-sans font-light text-xs md:text-sm uppercase tracking-[0.3em] mt-5 max-w-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Rønne → Ystad · 1 timme 20 minuter
          </motion.p>

          <motion.a
            href={BOKADIREKT_BASE}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8 self-start border border-[#C9A84C] text-[#C9A84C] px-8 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-500 inline-block"
          >
            BOKA TID
          </motion.a>
        </div>
      </section>

      {/* Reseinfo */}
      <section className="py-16 md:py-28 px-5 md:px-16 bg-[#F5F0E8]">
        <div className="max-w-[1100px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mb-12 md:mb-16"
          >
            <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-4">RESAN HIT</div>
            <p
              className="font-serif italic text-[#0A0A0A] leading-tight max-w-[680px]"
              style={{ fontSize: "clamp(24px, 4vw, 48px)" }}
            >
              Bornholmsbåten till Ystad
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                label: "RUTTEN",
                value: "Rønne → Ystad",
                detail: "Med Bornholmslinjen — dagliga avgångar",
              },
              {
                label: "RESTID",
                value: "ca 1 h 20 min",
                detail: "Kortare resa än till Köpenhamn",
              },
              {
                label: "TILL KLINIKEN",
                value: "5 min promenad",
                detail: "Pilgränd 4 — 500 m från Ystads färjeterminal",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-3">{item.label}</div>
                <div className="w-8 h-[1px] bg-[#C9A84C]/50 mb-5" />
                <p className="font-serif text-xl md:text-2xl text-[#0A0A0A] mb-2">{item.value}</p>
                <p className="font-sans text-xs text-[#888888] tracking-wide leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Varför Del Sol */}
      <section className="py-16 md:py-28 px-5 md:px-16 bg-[#0A0A0A] text-[#F5F0E8]">
        <div className="max-w-[1100px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mb-12 md:mb-16"
          >
            <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-4">OM KLINIKEN</div>
            <p
              className="font-serif italic text-[#F5F0E8] leading-tight max-w-[780px]"
              style={{ fontSize: "clamp(26px, 4.5vw, 56px)" }}
            >
              Klinisk precision. Naturliga resultat.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="flex flex-col gap-6"
            >
              <div className="w-10 h-[1px] bg-[#C9A84C]" />
              <p className="font-sans text-sm text-[#AAAAAA] leading-relaxed tracking-wide">
                DelSol Skönhetsvård drivs av leg. sjuksköterska Maylin Del Sol Tapanes — IVO-registrerad och specialiserad inom estetiska injektionsbehandlingar. Med ett konstnärligt öga och klinisk precision levererar vi resultat som är subtila, naturliga och skräddarsydda för just dig.
              </p>
              <div className="flex flex-col gap-3 mt-2">
                {[
                  "Leg. sjuksköterska — IVO-registrerad",
                  "4,9 av 5 · över 310 recensioner",
                  "Kostnadsfri konsultation ingår alltid",
                  "Marknadsledande produkter (Revolax, Restylane, Profhilo)",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 font-sans text-xs text-[#888888] tracking-wide">
                    <span className="text-[#C9A84C] shrink-0 mt-0.5">—</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
            >
              <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-6">VÅRA BEHANDLINGAR</div>
              <div className="flex flex-col">
                {[
                  { name: "Botox", slug: "botox" },
                  { name: "Fillers", slug: "fillers" },
                  { name: "Skinbooster", slug: "skinbooster" },
                  { name: "PRP-behandling", slug: "prp" },
                  { name: "Prostrolane", slug: "prostrolane" },
                ].map((t, i) => (
                  <a
                    key={t.slug}
                    href={`/behandlingar/${t.slug}`}
                    className="group flex items-center justify-between border-b border-[#2A2A2A] py-4 hover:border-[#C9A84C] transition-colors duration-400"
                  >
                    <span
                      className="font-serif text-lg md:text-xl text-[#F5F0E8] group-hover:text-[#C9A84C] transition-colors duration-400"
                    >
                      {t.name}
                    </span>
                    <span className="text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Priser */}
      <section className="py-16 md:py-28 px-5 md:px-16 bg-[#F5F0E8]">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mb-10"
          >
            <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-4">POPULÄRASTE BEHANDLINGAR</div>
            <p
              className="font-serif italic text-[#0A0A0A] leading-tight"
              style={{ fontSize: "clamp(24px, 4vw, 46px)" }}
            >
              Priser & bokning
            </p>
          </motion.div>

          <div className="flex flex-col mb-6">
            {FEATURED.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={`flex items-center justify-between gap-4 py-5 ${
                  i < FEATURED.length - 1 ? "border-b border-[#D4B896]/50" : ""
                }`}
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
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#C9A84C] text-[#C9A84C] px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300 whitespace-nowrap"
                  >
                    BOKA
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-sans text-xs text-[#AAAAAA] tracking-wide leading-relaxed border-t border-[#D4B896]/40 pt-5"
          >
            Alla behandlingar kräver konsultation innan — kostnadsfri och ingår alltid. Välj behandling och tid via Bokadirekt så planerar vi konsultationen i samma besök.
          </motion.p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 px-5 md:px-16 bg-[#E8DDD0]">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mb-10"
          >
            <div className="text-[#C9A84C] text-[10px] uppercase tracking-[0.3em] mb-4">VANLIGA FRÅGOR</div>
            <p
              className="font-serif italic text-[#0A0A0A] leading-tight"
              style={{ fontSize: "clamp(22px, 3.5vw, 40px)" }}
            >
              Allt du behöver veta
            </p>
          </motion.div>

          <div className="flex flex-col">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="border-b border-[#D4B896]/50"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-start justify-between gap-6 py-5 text-left"
                >
                  <span className="font-serif text-base md:text-lg text-[#0A0A0A] leading-snug">{faq.q}</span>
                  <span className="text-[#C9A84C] text-lg shrink-0 mt-0.5 transition-transform duration-300" style={{ transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-sans text-sm text-[#666666] leading-relaxed tracking-wide pb-5 max-w-[720px]"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-5 bg-[#0A0A0A] text-center">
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
            Redo att boka din resa?
          </p>
          <p className="font-sans text-sm text-[#888888] tracking-wide max-w-sm text-center">
            Konsultation ingår alltid — kostnadsfri och utan krav.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <a
              href={BOKADIREKT_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C9A84C] text-[#0A0A0A] px-12 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-[#B8973B] transition-all duration-400 inline-block font-medium"
            >
              BOKA TID
            </a>
            <a
              href="tel:+46704856800"
              className="border border-[#444444] text-[#888888] px-10 py-5 text-[11px] uppercase tracking-[0.3em] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-400 inline-block"
            >
              RING OSS
            </a>
          </div>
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
            <a href="tel:+46704856800" className="hover:text-[#C9A84C] transition-colors duration-300">070-485 68 00</a>
          </div>
          <div className="text-[10px] uppercase tracking-[0.15em] text-[#444444]">
            © {new Date().getFullYear()} DelSol Skönhetsvård
          </div>
        </div>
      </footer>
    </div>
  );
}

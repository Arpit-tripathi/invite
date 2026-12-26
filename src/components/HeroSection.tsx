"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate } from "@/i18n/translations";
import { TempleArch, Mandala, FallingPetals, Toran, Diya } from "@/components/TempleDecor";

export default function HeroSection() {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ambientY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section ref={ref} id="hero" className="wedding-hero">
      {/* decorative ambient layer — darkened so gold typography keeps full contrast */}
      <motion.div className="absolute inset-0 z-0 pointer-events-none" style={{ y: ambientY }}>
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4B56A' stroke-width='0.6'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='18'/%3E%3Cpath d='M40 10 L46 28 L64 28 L50 40 L56 58 L40 46 L24 58 L30 40 L16 28 L34 28 Z'/%3E%3C/g%3E%3C/svg%3E")`, backgroundSize: "80px 80px" }} />
        <div className="absolute inset-0" style={{ background: "rgba(35, 12, 18, 0.55)" }} />

        {/* balanced side mandalas */}
        <div className="hidden sm:block absolute -left-28 top-1/3 opacity-[0.12] mandala-spin-slow">
          <Mandala size={400} />
        </div>
        <div className="hidden sm:block absolute -right-28 top-1/3 opacity-[0.12] mandala-spin-slow" style={{ animationDirection: "reverse" }}>
          <Mandala size={400} />
        </div>
      </motion.div>

      {/* top hanging toran — centered on the main axis */}
      <div className="absolute top-0 left-0 right-0 z-[1] pointer-events-none opacity-60">
        <Toran className="w-full h-[clamp(44px,6.5vh,70px)]" />
      </div>

      {/* Responsive temple arch background */}
      <div className="wedding-arch-frame pointer-events-none">
        <TempleArch viewWidth={760} className="opacity-80" />
      </div>

      <FallingPetals count={20} />

      {/* single parent container for the entire invitation composition */}
      <div className="wedding-hero-content">
        <motion.p initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
          className="font-hindi-serif hero-blessing">
          {t.hero.blessingLine}
        </motion.p>

        <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.28 }}
          className="font-sans hero-eyebrow">
          {t.hero.togetherWithFamilies}
        </motion.p>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.38 }}
          className="font-serif hero-subtitle">
          {t.hero.requestPleasure}
        </motion.p>

        {/* couple composition */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.48 }}
          className="couple-names">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6 }}
            className="groom-name">
            {weddingConfig.groom.firstName}
          </motion.h1>

          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.82 }}
            className="couple-ampersand">
            {t.hero.ampersand}
          </motion.span>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.72 }}
            className="bride-name">
            {weddingConfig.bride.firstName}
          </motion.h1>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.95 }}
          className="font-display hero-ceremony">
          {t.hero.weddingCelebration}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.05 }}
          className="wedding-date-card">
          <p className="font-sans hero-date-label">{t.hero.dateLabel}</p>
          <p className="font-display hero-date-value">
            {formatLocalizedDate(weddingConfig.weddingDate, language)}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.25 }}
          className="hero-scroll-cue flex flex-col items-center gap-1">
          <div className="hero-divider" aria-hidden="true">
            <Diya size={30} />
            <span />
            <Diya size={30} />
          </div>
          <span className="font-sans text-[#D4B56A]/75 text-[9px] uppercase tracking-[0.3em]">{t.hero.scrollToExplore}</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}
            className="w-px h-5 bg-gradient-to-b from-[#D4B56A]/70 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate, formatLocalizedDayPeriod } from "@/i18n/translations";

export default function HeroSection() {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12"
      style={{ background: "linear-gradient(180deg, #1a0a00 0%, #3C2415 40%, #6B2D3E 100%)" }}
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70 z-10" />

        {/* Soft glow orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #6B2D3E 0%, transparent 70%)" }}
        />

        {/* Floral SVG decorations */}
        <FloralDecoration className="absolute top-10 left-10 w-32 h-32 opacity-20" rotate={0} />
        <FloralDecoration className="absolute top-10 right-10 w-32 h-32 opacity-20" rotate={90} />
        <FloralDecoration className="absolute bottom-10 left-10 w-32 h-32 opacity-20" rotate={270} />
        <FloralDecoration className="absolute bottom-10 right-10 w-32 h-32 opacity-20" rotate={180} />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-20 text-center px-6 max-w-4xl mx-auto"
        style={{ opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs sm:text-sm mb-6"
        >
          {t.hero.togetherWithFamilies}
        </motion.p>

        {/* Decorative border frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative p-8 sm:p-10 mx-auto max-w-3xl"
          style={{
            border: "1px solid rgba(201,168,76,0.3)",
            boxShadow: "0 0 60px rgba(201,168,76,0.08), inset 0 0 60px rgba(201,168,76,0.03)",
          }}
        >
          {/* Corner ornaments */}
          <CornerOrnament className="absolute -top-2 -left-2" rotate={0} />
          <CornerOrnament className="absolute -top-2 -right-2" rotate={90} />
          <CornerOrnament className="absolute -bottom-2 -left-2" rotate={270} />
          <CornerOrnament className="absolute -bottom-2 -right-2" rotate={180} />

          {/* Groom Name (unchanged across languages) */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-couple-script leading-none mb-4"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)", color: "#E8C97A" }}
          >
            {weddingConfig.groom.firstName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex items-center gap-4 justify-center mb-4"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="font-sans text-[#C9A84C] text-sm uppercase tracking-widest">
              {t.hero.ampersand}
            </span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </motion.div>

          {/* Bride Name (unchanged across languages) */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="font-couple-script leading-none mb-8"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)", color: "#E8C97A" }}
          >
            {weddingConfig.bride.firstName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="font-sans text-[#C9A84C] text-xs sm:text-sm uppercase tracking-[0.28em] mb-3"
          >
            {t.hero.requestPleasure}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="font-serif text-white/85 text-base sm:text-lg italic font-light mb-2"
          >
            {t.hero.weddingCelebration}
          </motion.p>

          {/* Date box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-6"
          >
            <div className="inline-block px-8 py-3 border border-[#C9A84C]/40">
              <p className="font-display text-[#E8C97A] text-lg tracking-widest">
                {formatLocalizedDate(weddingConfig.weddingDate, language)}
              </p>
              <p className="font-sans text-[#C9A84C]/75 text-xs uppercase tracking-[0.25em] mt-1">
                {formatLocalizedDayPeriod(weddingConfig.weddingDate, language)}
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="font-sans text-[#C9A84C]/70 text-xs uppercase tracking-[0.3em] mt-4"
          >
            {weddingConfig.primaryVenue.name}, {weddingConfig.primaryVenue.city}
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-12 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[#C9A84C]/60 text-xs uppercase tracking-[0.25em]">
            {t.hero.scrollToExplore}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-[#C9A84C]/50 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Floating petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {[10, 20, 35, 50, 65, 80, 92].map((left, i) => (
          <motion.div
            key={i}
            className="absolute text-[#C9A84C] text-sm opacity-30 select-none"
            style={{ left: `${left}%`, bottom: "-5%" }}
            animate={{
              y: [0, -900],
              x: [0, i % 2 === 0 ? 30 : -30],
              rotate: [0, 360],
              opacity: [0, 0.4, 0.3, 0],
            }}
            transition={{
              duration: 10 + i * 1.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "linear",
            }}
          >
            ✿
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FloralDecoration({ className, rotate }: { className: string; rotate: number }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      animate={{ rotate: [rotate, rotate + 5, rotate] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      <g fill="none" stroke="#C9A84C" strokeWidth="0.5">
        <circle cx="50" cy="50" r="40" />
        <circle cx="50" cy="50" r="30" />
        <path d="M50 10 Q60 30 50 50 Q40 30 50 10" />
        <path d="M90 50 Q70 60 50 50 Q70 40 90 50" />
        <path d="M50 90 Q40 70 50 50 Q60 70 50 90" />
        <path d="M10 50 Q30 40 50 50 Q30 60 10 50" />
        <path d="M22 22 Q40 36 50 50 Q36 40 22 22" />
        <path d="M78 22 Q64 36 50 50 Q64 40 78 22" />
        <circle cx="50" cy="50" r="5" />
      </g>
    </motion.svg>
  );
}

function CornerOrnament({ className, rotate }: { className: string; rotate: number }) {
  return (
    <svg
      viewBox="0 0 30 30"
      className={`w-6 h-6 ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M2 2 L12 2 L2 12" fill="none" stroke="#C9A84C" strokeWidth="1" />
      <circle cx="2" cy="2" r="1.5" fill="#C9A84C" />
    </svg>
  );
}

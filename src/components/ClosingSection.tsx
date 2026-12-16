"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate } from "@/i18n/translations";

export default function ClosingSection() {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const formattedDate = formatLocalizedDate(weddingConfig.weddingDate, language);

  return (
    <footer
      id="closing"
      ref={ref}
      className="relative py-28 px-6 overflow-hidden text-center"
      style={{
        background: "linear-gradient(180deg, #1a0a00 0%, #3C2415 50%, #1a0a00 100%)",
      }}
    >
      {/* Background ornament */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, #C9A84C 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative top border */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent mb-16" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Floral ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10"
        >
          <div
            className="w-24 h-24 rounded-full mx-auto flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.1), rgba(107,45,62,0.2))",
              border: "1px solid rgba(201,168,76,0.3)",
              boxShadow: "0 0 40px rgba(201,168,76,0.1)",
            }}
          >
            <Heart size={36} className="text-[#C9A84C]" fill="#C9A84C" />
          </div>
        </motion.div>

        {/* Closing names (unchanged across languages) */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-couple-script text-[#E8C97A] mb-2"
          style={{ fontSize: "clamp(3rem,8vw,5rem)" }}
        >
          {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-[#C9A84C]/70 uppercase tracking-[0.35em] text-xs mb-10"
        >
          {formattedDate}
        </motion.p>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="relative p-10 mb-12"
          style={{
            border: "1px solid rgba(201,168,76,0.2)",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          {/* Corner ornaments */}
          <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#C9A84C]/40" />
          <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#C9A84C]/40" />
          <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#C9A84C]/40" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#C9A84C]/40" />

          <p
            className="font-script text-[#E8C97A]/90 leading-relaxed"
            style={{ fontSize: "clamp(1.2rem, 3.2vw, 1.85rem)" }}
          >
            {t.closing.quote}
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C9A84C]/50" />
            <Heart size={12} className="text-[#C9A84C]" fill="#C9A84C" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C9A84C]/50" />
          </div>
          <p
            className="font-script text-[#C9A84C] mt-4"
            style={{ fontSize: "clamp(1.3rem, 3.5vw, 1.9rem)" }}
          >
            {t.closing.withLove}
            <br />
            <span className="font-couple-script text-[#E8C97A] text-3xl sm:text-4xl inline-block mt-1">
              {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
            </span>
          </p>
        </motion.div>

        {/* Wedding date ornament */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-12"
        >
          <div
            className="inline-block px-8 py-4"
            style={{ border: "1px solid rgba(201,168,76,0.3)" }}
          >
            <p className="font-sans text-[#C9A84C]/60 uppercase tracking-[0.35em] text-xs mb-1">
              {t.closing.saveTheDate}
            </p>
            <p className="font-display text-[#E8C97A] text-lg tracking-widest">
              {formattedDate}
            </p>
            <p className="font-sans text-[#C9A84C]/60 text-xs uppercase tracking-wider mt-1">
              {weddingConfig.primaryVenue.name}, {weddingConfig.primaryVenue.city}
            </p>
          </div>
        </motion.div>

        {/* Nav links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-12"
        >
          {[
            { label: t.nav.theCouple, href: "#couple" },
            { label: t.nav.family, href: "#family" },
            { label: t.nav.events, href: "#events" },
            { label: t.nav.venue, href: "#venue" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[#C9A84C]/60 text-xs uppercase tracking-[0.25em] hover:text-[#C9A84C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent mb-8" />

        {/* Footer credits */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="font-sans text-[#C9A84C]/40 text-xs"
        >
          {t.closing.craftedWith}{" "}
          <Heart size={10} className="inline text-[#C9A84C]/40" fill="rgba(201,168,76,0.4)" />{" "}
          {t.closing.forLabel} {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName} · 2027
        </motion.p>
      </div>
    </footer>
  );
}

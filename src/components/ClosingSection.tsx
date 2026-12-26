"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate } from "@/i18n/translations";
import { Mandala, LotusDivider, Diya } from "@/components/TempleDecor";

export default function ClosingSection() {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const formattedDate = formatLocalizedDate(weddingConfig.weddingDate, language);

  return (
    <footer id="closing" ref={ref} className="relative py-28 px-6 overflow-hidden text-center" style={{ background: "linear-gradient(180deg, #2A1712 0%, #4A1E28 45%, #2A1712 100%)" }}>
      <div className="absolute -left-20 top-16 opacity-10 mandala-spin-slow pointer-events-none"><Mandala size={340} /></div>
      <div className="absolute -right-20 bottom-16 opacity-10 mandala-spin-slow pointer-events-none" style={{ animationDirection: "reverse" }}><Mandala size={340} /></div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(232,201,122,0.1) 0%, transparent 55%)" }} />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C49A45]/40 to-transparent mb-16 absolute top-0 left-0" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1 }} className="mb-8 flex justify-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(196,154,69,0.15), rgba(100,30,43,0.25))", border: "1px solid rgba(231,201,122,0.35)", boxShadow: "0 0 40px rgba(196,154,69,0.12)" }}>
            <span className="text-[#E7C97A] text-3xl font-hindi-serif">ॐ</span>
          </div>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-hindi-serif text-[#E7C97A] text-lg mb-4">
          {t.hero.blessingLine}
        </motion.p>

        <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}
          className="font-couple-script text-[#F3DFAF] mb-2" style={{ fontSize: "clamp(3rem,8vw,5.2rem)" }}>
          {weddingConfig.groom.firstName} <span className="text-[#C49A45]">&</span> {weddingConfig.bride.firstName}
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.35 }} className="font-display text-[#E7C97A]/75 uppercase tracking-[0.3em] text-[11px] mb-10">
          {formattedDate}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.45 }}
          className="relative p-8 sm:p-10 mb-10 rounded-sm" style={{ border: "1px solid rgba(231,201,122,0.22)", background: "rgba(255,248,237,0.03)" }}>
          <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#E7C97A]/40" />
          <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#E7C97A]/40" />
          <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#E7C97A]/40" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#E7C97A]/40" />
          <p className="font-serif text-[#F6EBDD]/90 leading-relaxed text-base sm:text-lg italic">{t.closing.quote}</p>
          <LotusDivider className="my-6 max-w-[200px] mx-auto" />
          <p className="font-hindi-serif text-[#E7C97A] text-xl mb-2">{t.closing.withLove}</p>
          <p className="font-couple-script text-[#F3DFAF] text-3xl sm:text-4xl">{weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.6 }} className="mb-10 flex items-center justify-center gap-4">
          <Diya size={34} className="opacity-75" />
          <div className="inline-block px-8 py-4" style={{ border: "1px solid rgba(231,201,122,0.28)" }}>
            <p className="font-sans text-[#E7C97A]/65 uppercase tracking-[0.3em] text-[10px] mb-1">{t.closing.saveTheDate}</p>
            <p className="font-display text-[#F3DFAF] text-lg tracking-widest">{formattedDate}</p>
          </div>
          <Diya size={34} className="opacity-75" />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.75 }} className="flex flex-wrap items-center justify-center gap-6 mb-10">
          {[{ label: t.nav.theCouple, href: "#couple" }, { label: t.nav.events, href: "#events" }, { label: t.nav.venue, href: "#venue" }].map((link) => (
            <a key={link.href} href={link.href} className="font-sans text-[#E7C97A]/60 text-[10px] uppercase tracking-[0.25em] hover:text-[#F3DFAF] transition-colors">{link.label}</a>
          ))}
        </motion.div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C49A45]/25 to-transparent mb-8" />
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.9 }} className="font-sans text-[#E7C97A]/40 text-xs">
          {t.closing.craftedWith} <Heart size={10} className="inline text-[#C49A45]/50" fill="rgba(196,154,69,0.4)" /> {t.closing.forLabel} {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
        </motion.p>
      </div>
    </footer>
  );
}

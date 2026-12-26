"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate } from "@/i18n/translations";
import { Mandala, LotusDivider } from "@/components/TempleDecor";

interface TimeLeft { days: number; hours: number; minutes: number; seconds: number; isPast: boolean; }
const ZERO: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };

function computeTimeLeft(): TimeLeft {
  const target = new Date(weddingConfig.weddingDate).getTime();
  const diff = target - Date.now();
  if (diff <= 0) return { ...ZERO, isPast: true };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center mb-3" style={{ width: "clamp(72px, 18vw, 120px)", height: "clamp(72px, 18vw, 120px)" }}>
        <div className="absolute inset-0 rounded-full" style={{ border: "1px solid rgba(231,201,122,0.25)", boxShadow: "0 0 24px rgba(196,154,69,0.08), inset 0 0 20px rgba(196,154,69,0.05)" }} />
        <div className="absolute inset-[6px] rounded-full" style={{ border: "1px solid rgba(231,201,122,0.12)" }} />
        <span className="countdown-digit font-serif text-[#F3DFAF] select-none" style={{ fontSize: "clamp(1.9rem, 5vw, 3.5rem)" }}>
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="font-sans text-[#E7C97A]/75 uppercase tracking-[0.25em] text-[10px]">{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const { language, t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(ZERO);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    setMounted(true);
    setTimeLeft(computeTimeLeft());
    const timer = setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = formatLocalizedDate(weddingConfig.weddingDate, language);

  return (
    <section id="countdown" ref={ref} className="relative py-28 px-6 overflow-hidden" style={{ background: "linear-gradient(180deg, #2A1712 0%, #4A1E28 50%, #2A1712 100%)" }}>
      <div className="absolute -left-16 top-10 opacity-10 mandala-spin-slow pointer-events-none"><Mandala size={320} /></div>
      <div className="absolute -right-16 bottom-10 opacity-10 mandala-spin-slow pointer-events-none" style={{ animationDirection: "reverse" }}><Mandala size={320} /></div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(232,201,122,0.1) 0%, transparent 55%)" }} />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="wedding-content text-center mb-14">
          <p className="font-sans text-[#E7C97A] uppercase tracking-[0.35em] text-[11px] mb-4">{t.countdown.eyebrow}</p>
          <h2 className="font-hindi-serif text-[#F3DFAF] mb-4" style={{ fontSize: "clamp(2.2rem,6vw,4rem)" }}>{t.countdown.heading}</h2>
          <LotusDivider className="max-w-xs mx-auto" />
          <p className="font-serif text-[#EBD4CA]/75 italic mt-6 text-base">{t.countdown.subtextPrefix} {formattedDate}</p>
        </motion.div>

        {mounted && timeLeft.isPast ? (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="text-center p-12 rounded-sm" style={{ border: "1px solid rgba(231,201,122,0.28)", background: "rgba(255,248,237,0.04)" }}>
            <p className="font-hindi-serif text-[#F3DFAF]" style={{ fontSize: "clamp(2rem,5vw,3.2rem)" }}>{t.countdown.marriedHeadline}</p>
            <p className="font-sans text-white/65 text-sm uppercase tracking-widest my-4">{formattedDate}</p>
            <p className="font-serif text-white/70 italic leading-relaxed">{t.countdown.marriedMessage}</p>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="relative p-8 sm:p-12 rounded-sm" style={{ background: "rgba(255,248,237,0.04)", border: "1px solid rgba(231,201,122,0.22)", backdropFilter: "blur(8px)" }}>
              <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-[#E7C97A]/45" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-[#E7C97A]/45" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-[#E7C97A]/45" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-[#E7C97A]/45" />
              <div className="flex items-start justify-center gap-3 sm:gap-6 md:gap-10">
                <CountdownUnit value={timeLeft.days} label={t.countdown.days} />
                <span className="font-serif text-[#E7C97A]/50 mt-7 text-3xl hidden sm:block">:</span>
                <CountdownUnit value={timeLeft.hours} label={t.countdown.hours} />
                <span className="font-serif text-[#E7C97A]/50 mt-7 text-3xl hidden sm:block">:</span>
                <CountdownUnit value={timeLeft.minutes} label={t.countdown.minutes} />
                <span className="font-serif text-[#E7C97A]/50 mt-7 text-3xl hidden sm:block">:</span>
                <CountdownUnit value={timeLeft.seconds} label={t.countdown.seconds} />
              </div>
            </div>
            <p className="text-center font-sans text-[#E7C97A]/55 text-[10px] uppercase tracking-[0.25em] mt-8">
              {weddingConfig.primaryVenue.name} • {weddingConfig.primaryVenue.city}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

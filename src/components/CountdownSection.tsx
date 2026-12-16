"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate } from "@/i18n/translations";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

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
      <div
        className="relative flex items-center justify-center mb-3"
        style={{ width: "clamp(70px, 18vw, 120px)", height: "clamp(70px, 18vw, 120px)" }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{ border: "1px solid rgba(201,168,76,0.2)", boxShadow: "0 0 20px rgba(201,168,76,0.08)" }}
        />
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="countdown-digit font-serif text-[#E8C97A] select-none"
          style={{ fontSize: "clamp(1.8rem, 5vw, 3.5rem)" }}
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </div>
      <span className="font-sans text-[#C9A84C]/75 uppercase tracking-[0.25em] text-xs">{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const { language, t } = useLanguage();
  // Start with zeros to avoid Date.now() during prerender; hydrate in useEffect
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
    <section
      id="countdown"
      ref={ref}
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a0a00 0%, #3C2415 40%, #6B2D3E 80%, #3C2415 100%)" }}
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, #C9A84C 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none"
        style={{ width: "600px", height: "600px", borderRadius: "50%", border: "1px solid #C9A84C" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none"
        style={{ width: "400px", height: "400px", borderRadius: "50%", border: "1px solid #C9A84C" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
            {t.countdown.eyebrow}
          </p>
          <h2 className="font-script text-[#E8C97A] mb-4" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
            {t.countdown.heading}
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#C9A84C]/60" />
            <span className="text-[#C9A84C]/60 text-sm">✦</span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#C9A84C]/60" />
          </div>
          <p className="font-serif text-white/60 italic mt-6 text-sm">
            {t.countdown.subtextPrefix} {formattedDate}
          </p>
        </motion.div>

        {mounted && timeLeft.isPast ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center p-12"
            style={{ border: "1px solid rgba(201,168,76,0.3)" }}
          >
            <p className="font-script text-[#E8C97A]" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
              {t.countdown.marriedHeadline}
            </p>
            <p className="font-sans text-white/60 text-sm uppercase tracking-widest my-4">
              {formattedDate}
            </p>
            <p className="font-serif text-white/60 italic leading-relaxed">
              {t.countdown.marriedMessage}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div
              className="relative p-10 sm:p-14"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.2)",
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Corner ornaments */}
              {[
                "top-3 left-3 border-t border-l",
                "top-3 right-3 border-t border-r",
                "bottom-3 left-3 border-b border-l",
                "bottom-3 right-3 border-b border-r",
              ].map((classes, i) => (
                <div key={i} className={`absolute ${classes} w-6 h-6 border-[#C9A84C]/40`} />
              ))}

              <div className="flex items-start justify-center gap-4 sm:gap-8 md:gap-12">
                <CountdownUnit value={timeLeft.days} label={t.countdown.days} />
                <span className="font-serif text-[#C9A84C]/60 mt-6 text-3xl hidden sm:block">:</span>
                <CountdownUnit value={timeLeft.hours} label={t.countdown.hours} />
                <span className="font-serif text-[#C9A84C]/60 mt-6 text-3xl hidden sm:block">:</span>
                <CountdownUnit value={timeLeft.minutes} label={t.countdown.minutes} />
                <span className="font-serif text-[#C9A84C]/60 mt-6 text-3xl hidden sm:block">:</span>
                <CountdownUnit value={timeLeft.seconds} label={t.countdown.seconds} />
              </div>
            </div>
            <p className="text-center font-sans text-[#C9A84C]/55 text-xs uppercase tracking-[0.25em] mt-8">
              {weddingConfig.primaryVenue.name} · {weddingConfig.primaryVenue.city}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { translations, type Language } from "@/i18n/translations";
import { AUTO_SELECT_TIMEOUT_MS, useLanguage } from "@/i18n/LanguageContext";

const INITIAL_SECONDS = Math.ceil(AUTO_SELECT_TIMEOUT_MS / 1000);

export default function LanguageSelection() {
  const { isHydrated, showLanguageScreen, selectLanguage } = useLanguage();
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  const manualSelectedRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearAllTimers = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleManualSelect = useCallback(
    (lang: Language) => {
      if (manualSelectedRef.current) return;
      manualSelectedRef.current = true;
      clearAllTimers();
      selectLanguage(lang);
    },
    [clearAllTimers, selectLanguage]
  );

  useEffect(() => {
    if (!isHydrated || !showLanguageScreen) {
      clearAllTimers();
      return;
    }

    manualSelectedRef.current = false;
    setSecondsLeft(INITIAL_SECONDS);

    // Tick every second to update the countdown display accurately
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    // Automatically open in Hindi after exactly 5000ms if no manual selection was made
    timeoutRef.current = setTimeout(() => {
      if (manualSelectedRef.current) return;
      clearAllTimers();
      selectLanguage("hi");
    }, AUTO_SELECT_TIMEOUT_MS);

    return () => {
      clearAllTimers();
    };
  }, [isHydrated, showLanguageScreen, clearAllTimers, selectLanguage]);

  // Lock background scroll while overlay is active
  useEffect(() => {
    if (!isHydrated || !showLanguageScreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isHydrated, showLanguageScreen]);

  const content = translations.hi.languageSelection;
  const progressPercent = ((INITIAL_SECONDS - secondsLeft) / INITIAL_SECONDS) * 100;

  return (
    <AnimatePresence>
      {isHydrated && showLanguageScreen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Language selection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          style={{
            background:
              "radial-gradient(circle at top center, #FFFFFF 0%, #FAF7F2 42%, #F5E6C8 100%)",
          }}
        >
          {/* Subtle ambient radial vignette */}
          <div
            className="pointer-events-none fixed inset-0"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(242,208,203,0.35) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(201,168,76,0.2) 0%, transparent 50%)",
            }}
          />

          {/* Corner floral SVG decorations */}
          <FloralCorner className="fixed top-4 left-4 w-24 h-24 sm:w-32 sm:h-32 opacity-35 pointer-events-none" rotate={0} />
          <FloralCorner className="fixed top-4 right-4 w-24 h-24 sm:w-32 sm:h-32 opacity-35 pointer-events-none" rotate={90} />
          <FloralCorner className="fixed bottom-4 left-4 w-24 h-24 sm:w-32 sm:h-32 opacity-35 pointer-events-none" rotate={270} />
          <FloralCorner className="fixed bottom-4 right-4 w-24 h-24 sm:w-32 sm:h-32 opacity-35 pointer-events-none" rotate={180} />

          {/* Centered luxury invitation card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full max-w-lg my-auto"
          >
            {/* Outer delicate double-frame */}
            <div
              className="relative p-3 sm:p-4 rounded-sm"
              style={{
                background: "rgba(255, 255, 255, 0.65)",
                border: "1px solid rgba(201, 168, 76, 0.4)",
                boxShadow:
                  "0 25px 70px rgba(60, 36, 21, 0.14), 0 0 0 1px rgba(255, 255, 255, 0.7)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="relative px-6 py-8 sm:px-10 sm:py-11 text-center"
                style={{
                  background: "linear-gradient(180deg, #FFFFFF 0%, #FAF7F2 65%, #F7ECDA 100%)",
                  border: "1px solid rgba(201, 168, 76, 0.35)",
                }}
              >
                {/* Inner corner flourishes */}
                <CornerFlourish className="absolute top-2.5 left-2.5" rotate={0} />
                <CornerFlourish className="absolute top-2.5 right-2.5" rotate={90} />
                <CornerFlourish className="absolute bottom-2.5 left-2.5" rotate={270} />
                <CornerFlourish className="absolute bottom-2.5 right-2.5" rotate={180} />

                {/* Top seal / emblem */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="inline-flex items-center gap-2 px-4 py-1 rounded-full mb-5"
                  style={{
                    background: "rgba(201, 168, 76, 0.12)",
                    border: "1px solid rgba(201, 168, 76, 0.35)",
                  }}
                >
                  <Sparkles size={12} className="text-[#9B7A2F]" />
                  <span className="font-hindi text-[#6B2D3E] text-xs font-medium tracking-wider">
                    {content.invitationLabel}
                  </span>
                  <span className="text-[#C9A84C] text-xs">·</span>
                  <span className="font-serif text-[#6B2D3E] text-xs tracking-widest uppercase">
                    {translations.en.languageSelection.invitationLabel}
                  </span>
                </motion.div>

                {/* Couple Names */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                  className="font-couple-script text-4xl sm:text-5xl text-[#6B2D3E] leading-tight mb-5"
                >
                  {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
                </motion.p>

                {/* Ornamental divider */}
                <div className="ornament-divider max-w-[220px] mx-auto mb-6">
                  <span className="text-[#C9A84C] text-sm">✿</span>
                </div>

                {/* Hindi Invitation Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="mb-5"
                >
                  <h1 className="font-hindi-serif text-2xl sm:text-3xl font-semibold text-[#3C2415] mb-1.5">
                    {content.hindiGreeting}
                  </h1>
                  <p className="font-hindi text-sm sm:text-base text-[#6B2D3E]/85">
                    {content.hindiPrompt}
                  </p>
                </motion.div>

                {/* Delicate floral separator */}
                <div className="flex items-center justify-center gap-3 my-4 opacity-70">
                  <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
                  <span className="text-[#C9A84C] text-xs">✦</span>
                  <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
                </div>

                {/* English Invitation Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="mb-8"
                >
                  <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#3C2415] tracking-wide mb-1">
                    {content.englishGreeting}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-[#9C8E82] uppercase tracking-[0.22em]">
                    {content.englishPrompt}
                  </p>
                </motion.div>

                {/* Language Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.55 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7"
                >
                  <button
                    type="button"
                    onClick={() => handleManualSelect("hi")}
                    className="btn-gold py-3.5 px-5 rounded-sm font-hindi text-base font-semibold text-[#3C2415] border border-[#9B7A2F]/40 shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  >
                    {content.hindiButton}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleManualSelect("en")}
                    className="py-3.5 px-5 rounded-sm font-serif text-base font-semibold text-[#6B2D3E] bg-white/80 hover:bg-[#6B2D3E] hover:text-[#FAF7F2] border border-[#6B2D3E]/35 transition-all duration-300 shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#6B2D3E]"
                  >
                    {content.englishButton}
                  </button>
                </motion.div>

                {/* Subtle Auto-Redirect Countdown */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.65 }}
                  className="pt-4 border-t border-[#C9A84C]/20"
                >
                  <p className="font-hindi text-xs text-[#6B2D3E]/80 mb-1" aria-live="polite">
                    {content.countdownHindi(secondsLeft)}
                  </p>
                  <p className="font-sans text-[11px] text-[#9C8E82] mb-3">
                    {content.countdownEnglish(secondsLeft)}
                  </p>

                  {/* Subtle progress bar */}
                  <div className="w-48 mx-auto h-1 rounded-full bg-[#C9A84C]/20 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#C9A84C] via-[#E8C97A] to-[#6B2D3E]"
                      initial={{ width: "0%" }}
                      animate={{ width: `${Math.min(100, progressPercent)}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FloralCorner({ className, rotate }: { className: string; rotate: number }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      fill="none"
    >
      <path
        d="M8 8 C 35 10, 52 24, 58 50 C 32 45, 16 30, 8 8 Z"
        stroke="#C9A84C"
        strokeWidth="1.2"
        fill="rgba(201,168,76,0.1)"
      />
      <path
        d="M12 12 C 45 10, 72 22, 86 44"
        stroke="#9B7A2F"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      <path
        d="M12 12 C 10 45, 22 72, 44 86"
        stroke="#9B7A2F"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      <circle cx="28" cy="28" r="6" stroke="#6B2D3E" strokeWidth="1" fill="rgba(242,208,203,0.45)" />
      <circle cx="52" cy="18" r="3.5" stroke="#C9A84C" strokeWidth="1" />
      <circle cx="18" cy="52" r="3.5" stroke="#C9A84C" strokeWidth="1" />
    </svg>
  );
}

function CornerFlourish({ className, rotate }: { className: string; rotate: number }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={`w-5 h-5 ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M2 14 L2 2 L14 2" fill="none" stroke="#C9A84C" strokeWidth="1.2" />
      <circle cx="2" cy="2" r="1.8" fill="#C9A84C" />
    </svg>
  );
}

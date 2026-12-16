"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate } from "@/i18n/translations";

// Pre-generate stable particle positions to avoid Math.random() during prerender
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  width: ((i * 37 + 11) % 4) + 1,
  height: ((i * 53 + 7) % 4) + 1,
  left: (i * 17 + 3) % 97,
  top: (i * 29 + 13) % 97,
  yAnim: i % 2 === 0 ? -20 : 20,
  opacityDuration: 3 + (i % 3),
  opacityDelay: (i % 3) * 0.7,
}));

export default function EnvelopeOpener({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const { language, t } = useLanguage();
  const [phase, setPhase] = useState<"idle" | "opening" | "revealing" | "done">("idle");

  const handleOpen = () => {
    setPhase("opening");
    setTimeout(() => setPhase("revealing"), 1200);
    setTimeout(() => setPhase("done"), 2200);
    setTimeout(() => onComplete(), 2800);
  };

  const monogram = `${weddingConfig.groom.firstName.trim()[0]} ♡ ${weddingConfig.bride.firstName.trim()[0]}`;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #1a0a00 0%, #3C2415 30%, #6B2D3E 70%, #1a0a00 100%)",
          }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Background shimmer particles */}
          {PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-yellow-300 opacity-20"
              style={{
                width: p.width + "px",
                height: p.height + "px",
                left: p.left + "%",
                top: p.top + "%",
              }}
              animate={{
                y: [-20, p.yAnim, -20],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: p.opacityDuration,
                repeat: Infinity,
                delay: p.opacityDelay,
              }}
            />
          ))}

          <div className="text-center px-6 max-w-md w-full">
            {/* Decorative top ornament */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-[var(--gold)] font-couple-script text-2xl mb-4 opacity-80"
            >
              ✦ ✦ ✦
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-[var(--champagne)] font-sans text-xs sm:text-sm uppercase tracking-[0.28em] mb-6"
            >
              {t.envelope.cordiallyInvited}
            </motion.p>

            {/* Envelope */}
            <motion.div
              className="relative mx-auto mb-10 cursor-pointer"
              style={{ width: "220px", height: "160px", perspective: "800px" }}
              whileHover={{ scale: phase === "idle" ? 1.03 : 1 }}
              onClick={phase === "idle" ? handleOpen : undefined}
              role="button"
              tabIndex={0}
              aria-label={t.envelope.openButton}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && phase === "idle") {
                  handleOpen();
                }
              }}
            >
              {/* Envelope body */}
              <motion.div
                className="absolute inset-0 rounded-sm"
                style={{
                  background: "linear-gradient(145deg, #E8C97A 0%, #C9A84C 50%, #9B7A2F 100%)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              />

              {/* Bottom triangle */}
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  borderLeft: "110px solid transparent",
                  borderRight: "110px solid transparent",
                  borderBottom: "80px solid #9B7A2F",
                }}
              />

              {/* Side triangles */}
              <div
                className="absolute left-0 top-0 bottom-0"
                style={{
                  borderTop: "80px solid transparent",
                  borderBottom: "80px solid transparent",
                  borderLeft: "55px solid #C9A84C",
                  opacity: 0.6,
                }}
              />
              <div
                className="absolute right-0 top-0 bottom-0"
                style={{
                  borderTop: "80px solid transparent",
                  borderBottom: "80px solid transparent",
                  borderRight: "55px solid #C9A84C",
                  opacity: 0.6,
                }}
              />

              {/* Flap */}
              <motion.div
                className="absolute top-0 left-0 right-0 origin-top"
                style={{ transformStyle: "preserve-3d" }}
                animate={phase !== "idle" ? { rotateX: -180 } : { rotateX: 0 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              >
                <div
                  style={{
                    borderLeft: "110px solid transparent",
                    borderRight: "110px solid transparent",
                    borderTop: "80px solid #E8C97A",
                  }}
                />
              </motion.div>

              {/* Wax seal */}
              <motion.div
                className="absolute -bottom-5 left-1/2 -translate-x-1/2"
                animate={phase !== "idle" ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-[#3C2415]"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                  }}
                >
                  ♡
                </div>
              </motion.div>

              {/* Card sliding out */}
              <AnimatePresence>
                {phase === "revealing" && (
                  <motion.div
                    className="absolute inset-2 bg-[#FAF7F2] rounded-sm flex items-center justify-center"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: -40, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <span className="font-couple-script text-[#C9A84C] text-xl">{monogram}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Names (unchanged across languages) */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.55 }}
              className="font-couple-script text-5xl text-[var(--gold-light)] mb-2"
            >
              {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="text-[var(--champagne)] font-sans text-sm uppercase tracking-[0.25em] mb-8"
            >
              {formatLocalizedDate(weddingConfig.weddingDate, language)}
            </motion.p>

            {/* Open button */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95 }}
              onClick={phase === "idle" ? handleOpen : undefined}
              className="btn-gold px-8 py-3 text-[#3C2415] font-sans text-sm uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer border border-[var(--gold-light)]"
            >
              {t.envelope.openButton}
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-6 text-[var(--gold)] opacity-60"
            >
              <ChevronDown className="mx-auto animate-bounce" size={20} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

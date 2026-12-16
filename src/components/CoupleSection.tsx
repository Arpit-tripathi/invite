"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";

function ProfileCard({
  person,
  family,
  bio,
  side,
  delay,
}: {
  person: { firstName: string; lastName: string; fullName: string; photo: string };
  family: { father: { name: string }; mother: { name: string } };
  bio: string;
  side: "groom" | "bride";
  delay: number;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isGroom = side === "groom";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isGroom ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex-1 min-w-0"
    >
      <div
        className="relative p-10 h-full"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(245,230,200,0.3))",
          border: "1px solid rgba(201,168,76,0.2)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
        }}
      >
        {/* Corner ornaments */}
        <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#C9A84C]/40" />
        <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#C9A84C]/40" />
        <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#C9A84C]/40" />
        <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#C9A84C]/40" />

        {/* Role tag */}
        <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-6 text-center font-semibold">
          {isGroom ? t.couple.groomLabel : t.couple.brideLabel}
        </p>

        {/* Photo placeholder */}
        <div
          className="relative mx-auto mb-8 flex items-center justify-center"
          style={{ width: 160, height: 160 }}
        >
          <div
            className="w-full h-full rounded-full overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #F5E6C8, #FAF7F2)",
              border: "3px solid #C9A84C",
              boxShadow: "0 0 0 6px rgba(201,168,76,0.1), 0 8px 30px rgba(0,0,0,0.1)",
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-couple-script text-5xl text-[#C9A84C]/70">
                {person.firstName.trim()[0]}
              </span>
            </div>
          </div>
          {/* Rotating ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "1px dashed rgba(201,168,76,0.3)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Name (unchanged across languages) */}
        <h3
          className="font-couple-script text-[#3C2415] text-center mb-1"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
        >
          {person.fullName}
        </h3>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-3 my-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span className="text-[#C9A84C] text-sm">✦</span>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </div>

        {/* Bio */}
        <p className="font-serif italic text-[#9C8E82] text-sm text-center leading-relaxed mb-8">
          {bio}
        </p>

        {/* Family details (names unchanged, labels translated) */}
        <div
          className="p-5 rounded-sm"
          style={{ background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.15)" }}
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.25em] text-xs text-center mb-4">
            {t.couple.belovedChildOf}
          </p>
          <div className="space-y-3 text-center">
            <div>
              <p className="font-serif text-[#3C2415] font-medium">{family.father.name}</p>
              <p className="font-sans text-[#9C8E82] text-xs uppercase tracking-wider">
                {t.couple.fatherLabel}
              </p>
            </div>
            <span className="text-[#C9A84C] text-xs block">{t.hero.ampersand}</span>
            <div>
              <p className="font-serif text-[#3C2415] font-medium">{family.mother.name}</p>
              <p className="font-sans text-[#9C8E82] text-xs uppercase tracking-wider">
                {t.couple.motherLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CoupleSection() {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="couple"
      className="py-28 px-6 overflow-hidden"
      style={{ background: "#FAF7F2" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
            {t.couple.eyebrow}
          </p>
          <h2
            className="font-script text-[#6B2D3E] mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
          >
            {t.couple.heading}
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="font-serif text-[#C9A84C] text-xl">❧</span>
          </div>
        </motion.div>

        {/* Profile cards */}
        <div className="flex flex-col lg:flex-row gap-10 items-stretch">
          <ProfileCard
            person={weddingConfig.groom}
            family={weddingConfig.groomFamily}
            bio={t.couple.groomBio}
            side="groom"
            delay={0.1}
          />

          {/* Center ampersand */}
          <div className="hidden lg:flex flex-col items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center font-serif text-xl text-[#C9A84C]"
                style={{
                  background: "linear-gradient(135deg, #FAF7F2, #F5E6C8)",
                  border: "2px solid #C9A84C",
                  boxShadow: "0 0 30px rgba(201,168,76,0.2)",
                }}
              >
                {t.hero.ampersand}
              </div>
            </motion.div>
          </div>

          <ProfileCard
            person={weddingConfig.bride}
            family={weddingConfig.brideFamily}
            bio={t.couple.brideBio}
            side="bride"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}

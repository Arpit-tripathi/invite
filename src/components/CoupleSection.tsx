"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { CornerMotif, LotusDivider } from "@/components/TempleDecor";

function ProfileCard({
  person, family, bio, side, delay,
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
    <motion.div ref={ref} initial={{ opacity: 0, x: isGroom ? -40 : 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }} className="flex-1 min-w-0">
      <div className="relative p-8 sm:p-10 h-full rounded-sm" style={{ background: "linear-gradient(160deg, rgba(255,252,246,0.95), rgba(246,235,216,0.7))", border: "1px solid rgba(196,154,69,0.28)", boxShadow: "0 12px 40px rgba(58,38,26,0.06)" }}>
        <CornerMotif className="absolute top-3 left-3 w-8 h-8 opacity-60 pointer-events-none" rotate={0} />
        <CornerMotif className="absolute top-3 right-3 w-8 h-8 opacity-60 pointer-events-none" rotate={90} />
        <CornerMotif className="absolute bottom-3 left-3 w-8 h-8 opacity-60 pointer-events-none" rotate={270} />
        <CornerMotif className="absolute bottom-3 right-3 w-8 h-8 opacity-60 pointer-events-none" rotate={180} />

        <p className="font-sans text-[#8C6424] uppercase tracking-[0.35em] text-[11px] mb-6 text-center font-semibold">
          {isGroom ? t.couple.groomLabel : t.couple.brideLabel}
        </p>

        <div className="relative mx-auto mb-8 flex items-center justify-center" style={{ width: 168, height: 168 }}>
          <div className="absolute inset-[-10px] rounded-full border border-[#C49A45]/25" />
          <div className="absolute inset-[-18px] rounded-full border border-dashed border-[#C49A45]/20" style={{ animation: "mandalaSpin 30s linear infinite" }} />
          <div className="w-full h-full rounded-full overflow-hidden relative" style={{ background: "linear-gradient(135deg, #F6EBDD, #FFF8ED)", border: "3px solid #C49A45", boxShadow: "0 0 0 6px rgba(196,154,69,0.08), 0 10px 30px rgba(58,38,26,0.12)" }}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, #E7C97A 0%, transparent 50%)" }} />
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-couple-script text-5xl text-[#C49A45]/75">{person.firstName.trim()[0]}</span>
            </div>
          </div>
        </div>

        <h3 className="font-couple-script text-[#641E2B] text-center mb-1" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)" }}>
          {person.fullName}
        </h3>
        <p className="font-display text-center text-[10px] tracking-[0.25em] text-[#8C6424] uppercase mb-4">{person.lastName}</p>

        <LotusDivider className="my-4" />

        <p className="font-serif italic text-[#6A5648] text-sm sm:text-base text-center leading-relaxed mb-8">{bio}</p>

        <div className="p-5 rounded-sm" style={{ background: "rgba(196,154,69,0.05)", border: "1px solid rgba(196,154,69,0.18)" }}>
          <p className="font-sans text-[#8C6424] uppercase tracking-[0.25em] text-[10px] text-center mb-4">{t.couple.belovedChildOf}</p>
          <div className="space-y-3 text-center">
            <div>
              <p className="font-serif text-[#3A261A] font-medium text-base">{family.father.name}</p>
              <p className="font-sans text-[#7A6A5E] text-[10px] uppercase tracking-wider mt-0.5">{t.couple.fatherLabel}</p>
            </div>
            <span className="text-[#C49A45] text-xs block">✦</span>
            <div>
              <p className="font-serif text-[#3A261A] font-medium text-base">{family.mother.name}</p>
              <p className="font-sans text-[#7A6A5E] text-[10px] uppercase tracking-wider mt-0.5">{t.couple.motherLabel}</p>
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
    <section id="couple" className="py-28 px-6 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #FFF8ED 0%, #FBF3E6 100%)" }}>
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none opacity-[0.06]" style={{ background: "radial-gradient(circle, #C49A45 0%, transparent 70%)" }} />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div ref={headerRef} initial={{ opacity: 0, y: 30 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="wedding-content text-center mb-16">
          <p className="font-sans text-[#8C6424] uppercase tracking-[0.35em] text-[11px] mb-4">{t.couple.eyebrow}</p>
          <h2 className="font-hindi-serif text-[#641E2B] mb-4" style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)" }}>{t.couple.heading}</h2>
          <LotusDivider className="max-w-xs mx-auto" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 items-stretch">
          <ProfileCard person={weddingConfig.groom} family={weddingConfig.groomFamily} bio={t.couple.groomBio} side="groom" delay={0.1} />
          <div className="hidden lg:flex flex-col items-center justify-center px-2">
            <motion.div initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.4 }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center font-hindi-serif text-lg text-[#C49A45]" style={{ background: "linear-gradient(135deg, #FFF8ED, #F6EBDD)", border: "2px solid #C49A45", boxShadow: "0 0 30px rgba(196,154,69,0.15)" }}>
                {t.hero.ampersand}
              </div>
            </motion.div>
          </div>
          <ProfileCard person={weddingConfig.bride} family={weddingConfig.brideFamily} bio={t.couple.brideBio} side="bride" delay={0.25} />
        </div>
      </div>
    </section>
  );
}

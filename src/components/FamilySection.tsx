"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Heart } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { CornerMotif, LotusDivider } from "@/components/TempleDecor";

function FamilyCard({ family, side, delay }: { family: typeof weddingConfig.groomFamily | typeof weddingConfig.brideFamily; side: "groom" | "bride"; delay: number; }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isGroom = side === "groom";
  const familyTitle = t.family.familyHeadingPrefix ? `${t.family.familyHeadingPrefix}${family.surname}${t.family.familyHeadingSuffix}` : `${family.surname} ${t.family.familyHeadingSuffix}`;

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay }} className="flex-1">
      <div className="relative p-8 sm:p-10 h-full overflow-hidden rounded-sm" style={{ background: isGroom ? "linear-gradient(160deg, #3A1C16 0%, #641E2B 100%)" : "linear-gradient(160deg, #641E2B 0%, #3A1C16 100%)", boxShadow: "0 20px 60px rgba(0,0,0,0.18)" }}>
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23E7C97A' stroke-width='0.7'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3Ccircle cx='30' cy='30' r='8'/%3E%3C/g%3E%3C/svg%3E")`, backgroundSize: "60px 60px" }} />
        <CornerMotif className="absolute top-3 left-3 w-10 h-10 opacity-50 pointer-events-none" rotate={0} />
        <CornerMotif className="absolute top-3 right-3 w-10 h-10 opacity-50 pointer-events-none" rotate={90} />
        <CornerMotif className="absolute bottom-3 left-3 w-10 h-10 opacity-50 pointer-events-none" rotate={270} />
        <CornerMotif className="absolute bottom-3 right-3 w-10 h-10 opacity-50 pointer-events-none" rotate={180} />

        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: "rgba(196,154,69,0.12)", border: "1px solid rgba(231,201,122,0.25)" }}>
              <Heart size={12} className="text-[#E7C97A]" fill="#E7C97A" />
              <span className="font-sans text-[#E7C97A] text-[10px] uppercase tracking-[0.25em]">{isGroom ? t.family.groomFamilyBadge : t.family.brideFamilyBadge}</span>
              <Heart size={12} className="text-[#E7C97A]" fill="#E7C97A" />
            </div>
            <h3 className="font-hindi-serif text-[#F3DFAF] mb-2" style={{ fontSize: "clamp(1.8rem,5vw,2.8rem)" }}>{familyTitle}</h3>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C49A45]/70" />
              <span className="text-[#E7C97A]/70 text-xs">❖</span>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C49A45]/70" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {[{ label: t.family.fatherLabel, name: family.father.name }, { label: t.family.motherLabel, name: family.mother.name }].map((p) => (
              <div key={p.label} className="text-center p-5 rounded-sm" style={{ background: "rgba(255,248,237,0.04)", border: "1px solid rgba(231,201,122,0.18)" }}>
                <p className="font-sans text-[#E7C97A]/70 uppercase tracking-[0.25em] text-[10px] mb-2">{p.label}</p>
                <p className="font-serif text-white/90 text-lg leading-snug">{p.name}</p>
              </div>
            ))}
          </div>

          <a href={`tel:${('primaryPhone' in family ? (family as {primaryPhone?: string}).primaryPhone : undefined) || family.contact.split(',')[0].trim()}`} className="flex items-center gap-3 p-4 rounded-sm mb-4 transition-all hover:bg-white/10 group" style={{ border: "1px solid rgba(231,201,122,0.18)" }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(196,154,69,0.15)" }}><Phone size={14} className="text-[#E7C97A]" /></div>
            <div>
              <p className="font-sans text-[#E7C97A]/70 text-[10px] uppercase tracking-wider mb-0.5">{t.family.contactLabel}</p>
              <p className="font-sans text-white/85 text-sm group-hover:text-white transition-colors">{family.contact}</p>
            </div>
          </a>

          <div className="flex items-start gap-3 p-4 rounded-sm" style={{ border: "1px solid rgba(231,201,122,0.18)" }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(196,154,69,0.15)" }}><MapPin size={14} className="text-[#E7C97A]" /></div>
            <div>
              <p className="font-sans text-[#E7C97A]/70 text-[10px] uppercase tracking-wider mb-0.5">{t.family.addressLabel}</p>
              <p className="font-sans text-white/75 text-sm leading-relaxed">{family.address}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FamilySection() {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="family" className="py-28 px-6 overflow-hidden" style={{ background: "linear-gradient(180deg, #F6EBDD 0%, #FFF8ED 100%)" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div ref={headerRef} initial={{ opacity: 0, y: 30 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="wedding-content text-center mb-16">
          <p className="font-sans text-[#8C6424] uppercase tracking-[0.35em] text-[11px] mb-4">{t.family.eyebrow}</p>
          <h2 className="font-hindi-serif text-[#641E2B] mb-4" style={{ fontSize: "clamp(2.2rem,6vw,4rem)" }}>{t.family.heading}</h2>
          <LotusDivider className="max-w-xs mx-auto" />
          <p className="font-serif text-[#6A5648] italic mt-6 max-w-2xl mx-auto leading-relaxed text-base sm:text-lg">{t.family.quote}</p>
        </motion.div>
        <div className="flex flex-col lg:flex-row gap-8">
          <FamilyCard family={weddingConfig.groomFamily} side="groom" delay={0.1} />
          <FamilyCard family={weddingConfig.brideFamily} side="bride" delay={0.25} />
        </div>
      </div>
    </section>
  );
}

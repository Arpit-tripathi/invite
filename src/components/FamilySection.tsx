"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Heart } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";

function FamilyCard({
  family,
  side,
  delay,
}: {
  family: typeof weddingConfig.groomFamily | typeof weddingConfig.brideFamily;
  side: "groom" | "bride";
  delay: number;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isGroom = side === "groom";

  const familyTitle = t.family.familyHeadingPrefix
    ? `${t.family.familyHeadingPrefix}${family.surname}${t.family.familyHeadingSuffix}`
    : `${family.surname} ${t.family.familyHeadingSuffix}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex-1"
    >
      <div
        className="relative p-10 h-full overflow-hidden"
        style={{
          background: isGroom
            ? "linear-gradient(145deg, #3C2415 0%, #6B2D3E 100%)"
            : "linear-gradient(145deg, #6B2D3E 0%, #3C2415 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
      >
        {/* Decorative background pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, #C9A84C 1px, transparent 1px),
                             radial-gradient(circle at 80% 80%, #C9A84C 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#C9A84C]/40" />
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#C9A84C]/40" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#C9A84C]/40" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#C9A84C]/40" />

        <div className="relative z-10">
          {/* Family badge */}
          <div className="text-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)" }}
            >
              <Heart size={12} className="text-[#C9A84C]" fill="#C9A84C" />
              <span className="font-sans text-[#C9A84C] text-xs uppercase tracking-[0.25em]">
                {isGroom ? t.family.groomFamilyBadge : t.family.brideFamilyBadge}
              </span>
              <Heart size={12} className="text-[#C9A84C]" fill="#C9A84C" />
            </div>

            <h3 className="font-script text-[#E8C97A] mb-2" style={{ fontSize: "clamp(2rem,5vw,3rem)" }}>
              {familyTitle}
            </h3>

            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C9A84C]/60" />
              <span className="text-[#C9A84C]/60 text-xs">✦</span>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C9A84C]/60" />
            </div>
          </div>

          {/* Parents (names unchanged, labels translated) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {[
              { label: t.family.fatherLabel, name: family.father.name },
              { label: t.family.motherLabel, name: family.mother.name },
            ].map((parent) => (
              <div
                key={parent.label}
                className="text-center p-5 rounded-sm"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.15)" }}
              >
                <p className="font-sans text-[#C9A84C]/70 uppercase tracking-[0.25em] text-xs mb-2">
                  {parent.label}
                </p>
                <p className="font-serif text-white/90 text-base font-light leading-snug">
                  {parent.name}
                </p>
              </div>
            ))}
          </div>

          {/* Contact (phone unchanged, label translated) */}
          <a
            href={`tel:${family.primaryPhone}`}
            className="flex items-center gap-3 p-4 rounded-sm mb-4 transition-all hover:bg-white/10 group"
            style={{ border: "1px solid rgba(201,168,76,0.2)" }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(201,168,76,0.15)" }}
            >
              <Phone size={14} className="text-[#C9A84C]" />
            </div>
            <div>
              <p className="font-sans text-[#C9A84C]/70 text-xs uppercase tracking-wider mb-0.5">
                {t.family.contactLabel}
              </p>
              <p className="font-sans text-white/80 text-sm group-hover:text-white transition-colors">
                {family.contact}
              </p>
            </div>
          </a>

          {/* Address (address unchanged, label translated) */}
          <div
            className="flex items-start gap-3 p-4 rounded-sm"
            style={{ border: "1px solid rgba(201,168,76,0.2)" }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: "rgba(201,168,76,0.15)" }}
            >
              <MapPin size={14} className="text-[#C9A84C]" />
            </div>
            <div>
              <p className="font-sans text-[#C9A84C]/70 text-xs uppercase tracking-wider mb-0.5">
                {t.family.addressLabel}
              </p>
              <p className="font-sans text-white/70 text-sm leading-relaxed">{family.address}</p>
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
    <section
      id="family"
      className="py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F0E8D8 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
            {t.family.eyebrow}
          </p>
          <h2 className="font-script text-[#6B2D3E] mb-4" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
            {t.family.heading}
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="font-serif text-[#C9A84C] text-xl">❧</span>
          </div>
          <p className="font-serif text-[#9C8E82] italic mt-6 max-w-xl mx-auto leading-relaxed">
            {t.family.quote}
          </p>
        </motion.div>

        {/* Family cards */}
        <div className="flex flex-col lg:flex-row gap-8">
          <FamilyCard family={weddingConfig.groomFamily} side="groom" delay={0.1} />
          <FamilyCard family={weddingConfig.brideFamily} side="bride" delay={0.3} />
        </div>
      </div>
    </section>
  );
}

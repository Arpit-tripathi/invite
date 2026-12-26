"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { Mandala, LotusDivider } from "@/components/TempleDecor";

export default function PortraitArtSection() {
  const { language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const gallery = (weddingConfig as { gallery?: string[] }).gallery;
  const photo = gallery && gallery.length > 0 ? gallery[0] : undefined;

  return (
    <section id="portrait-art" ref={ref} className="py-24 px-6 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #FBF3E6 0%, #FFF8ED 100%)" }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none mandala-spin-slow">
        <Mandala size={700} />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="wedding-content text-center mb-12">
          <p className="font-sans text-[#8C6424] uppercase tracking-[0.35em] text-[11px] mb-4">{language === "hi" ? "प्रेम की कलात्मक झलक" : "An Artistic Portrait"}</p>
          <h2 className="font-hindi-serif text-[#641E2B] mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            {language === "hi" ? "दो दिल, एक दास्तान" : "Two Souls, One Story"}
          </h2>
          <LotusDivider className="max-w-xs mx-auto" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }} className="max-w-4xl mx-auto">
          <div className="relative rounded-sm p-3 sm:p-4" style={{ background: "linear-gradient(135deg, rgba(196,154,69,0.25), rgba(100,30,43,0.12))", boxShadow: "0 20px 70px rgba(58,38,26,0.12)" }}>
            <div className="relative overflow-hidden rounded-sm" style={{ border: "1px solid rgba(196,154,69,0.35)", background: "linear-gradient(180deg, #3A1C16 0%, #641E2B 45%, #2A1712 100%)", minHeight: "420px" }}>
              {photo ? (
                <div className="relative min-h-[420px] sm:min-h-[560px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt={`${weddingConfig.groom.fullName} and ${weddingConfig.bride.fullName}`} className="absolute inset-0 w-full h-full object-cover" style={{ filter: "saturate(0.82) sepia(0.18) contrast(1.02)" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(42,23,18,0.12) 0%, rgba(42,23,18,0.2) 40%, rgba(42,23,18,0.68) 100%)" }} />
                  {/* double-exposure style floral/mandala overlay */}
                  <div className="absolute inset-0 mix-blend-screen opacity-25" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='none' stroke='%23E7C97A' stroke-width='0.7'%3E%3Ccircle cx='100' cy='100' r='70'/%3E%3Ccircle cx='100' cy='100' r='45'/%3E%3Cpath d='M100 30 C120 60 120 80 100 100 C80 80 80 60 100 30 Z'/%3E%3Cpath d='M100 170 C120 140 120 120 100 100 C80 120 80 140 100 170 Z'/%3E%3Cpath d='M30 100 C60 80 80 80 100 100 C80 120 60 120 30 100 Z'/%3E%3Cpath d='M170 100 C140 80 120 80 100 100 C120 120 140 120 170 100 Z'/%3E%3C/g%3E%3C/svg%3E")`, backgroundSize: "420px 420px", backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Cpath d='M60 10 C75 35 75 55 60 75 C45 55 45 35 60 10 Z' fill='none' stroke='%23F2D0CB' stroke-width='0.8'/%3E%3Cpath d='M110 60 C85 75 65 75 45 60 C65 45 85 45 110 60 Z' fill='none' stroke='%23F2D0CB' stroke-width='0.8'/%3E%3Cpath d='M60 110 C45 85 45 65 60 45 C75 65 75 85 60 110 Z' fill='none' stroke='%23F2D0CB' stroke-width='0.8'/%3E%3Cpath d='M10 60 C35 45 55 45 75 60 C55 75 35 75 10 60 Z' fill='none' stroke='%23F2D0CB' stroke-width='0.8'/%3E%3C/svg%3E")`, backgroundSize: "220px 220px" }} />
                </div>
              ) : (
                <div className="relative min-h-[420px] sm:min-h-[560px] flex items-center justify-center">
                  <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(232,201,122,0.18) 0%, transparent 55%), radial-gradient(ellipse at 50% 80%, rgba(184,73,50,0.18) 0%, transparent 50%)" }} />
                  <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <g fill="#E7C97A">
                      <path d="M600 120 L640 200 L700 210 L700 520 L500 520 L500 210 L560 200 Z" />
                      <rect x="420" y="260" width="70" height="260" />
                      <rect x="710" y="260" width="70" height="260" />
                      <path d="M420 260 L455 210 L490 260 Z" />
                      <path d="M710 260 L745 210 L780 260 Z" />
                      <path d="M300 340 L360 280 L420 340 L420 520 L300 520 Z" />
                      <path d="M780 340 L840 280 L900 340 L900 520 L780 520 Z" />
                      <rect x="0" y="500" width="1200" height="200" fill="#E7C97A" opacity="0.5" />
                      <path d="M575 520 L575 400 C575 370 625 370 625 400 L625 520 Z" fill="#2A1712" opacity="0.6" />
                      <path d="M335 520 L335 430 C335 410 385 410 385 430 L385 520 Z" fill="#2A1712" opacity="0.5" />
                      <path d="M815 520 L815 430 C815 410 865 410 865 430 L865 520 Z" fill="#2A1712" opacity="0.5" />
                    </g>
                  </svg>
                  <svg className="absolute inset-0 w-full h-full opacity-30 mix-blend-screen" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <g fill="none" stroke="#F2D0CB" strokeWidth="1">
                      {[120,280,450,620,740].map((x,i)=>(<g key={x} transform={`translate(${x},${100 + (i%2)*80})`}><circle r="28" /><circle r="14" /><path d="M0-28 C10-18 10-8 0 0 C-10-8-10-18 0-28Z" fill="#E8B4A8" fillOpacity="0.2"/><path d="M28 0 C18 10 8 10 0 0 C8-10 18-10 28 0Z" fill="#E8B4A8" fillOpacity="0.2"/><path d="M0 28 C-10 18-10 8 0 0 C10 8 10 18 0 28Z" fill="#E8B4A8" fillOpacity="0.2"/><path d="M-28 0 C-18-10-8-10 0 0 C-8 10-18 10-28 0Z" fill="#E8B4A8" fillOpacity="0.2"/></g>))}
                    </g>
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center px-8 text-center">
                    <div className="absolute opacity-30"><Mandala size={420} /></div>
                    <svg width="220" height="260" viewBox="0 0 220 260" className="relative z-10 drop-shadow-2xl" aria-label="Decorative couple silhouette">
                      <defs>
                        <linearGradient id="silG2" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#FFF8ED" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#E7C97A" stopOpacity="0.7" />
                        </linearGradient>
                      </defs>
                      <g fill="url(#silG2)">
                        <circle cx="92" cy="72" r="22" />
                        <path d="M60 250 L70 140 C72 115 82 100 98 96 L110 120 L105 150 L120 250 Z" />
                        <circle cx="132" cy="78" r="20" />
                        <path d="M100 250 L112 150 L108 120 L125 100 C140 104 150 118 152 145 L165 250 Z" />
                        <path d="M115 120 C125 135 140 135 150 125" fill="none" stroke="#E7C97A" strokeWidth="1.5" opacity="0.8" />
                      </g>
                      <circle cx="112" cy="150" r="58" fill="none" stroke="#E7C97A" strokeWidth="0.8" opacity="0.5" />
                    </svg>
                    <p className="font-couple-script text-4xl sm:text-5xl text-[#F3DFAF] mt-6 relative z-10">
                      {weddingConfig.groom.firstName} & {weddingConfig.bride.firstName}
                    </p>
                    <p className="font-serif italic text-[#EBD4CA]/75 mt-3 text-sm sm:text-base relative z-10 max-w-md">
                      {language === "hi" ? "परंपरा, प्रेम और परिवार के आशीर्वाद का सुंदर संगम" : "A timeless blend of tradition, love, and family blessings"}
                    </p>
                  </div>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-[#2A1712]/90 via-[#2A1712]/40 to-transparent">
                <p className="font-display text-[#F3DFAF] text-xs sm:text-sm tracking-[0.25em] uppercase text-center">
                  {language === "hi" ? "शाही अंदाज़ • पावन भाव • सदा का साथ" : "Royal Grace • Sacred Love • Forever Together"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

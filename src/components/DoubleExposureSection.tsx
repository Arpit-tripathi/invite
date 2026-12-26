"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Sparkles, Eye, Maximize2, X, Sliders, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

type ArtworkId = "palace-union" | "flora-bloom" | "celestial-vows";

interface DoubleExposureArtworkConfig {
  id: ArtworkId;
  baseTheme: string;
  accentColor: string;
  blendMode: "screen" | "overlay" | "soft-light" | "lighten";
  silhouetteSvg: string;
  patternType: "palace" | "floral" | "constellation" | "waves";
}

const artworkConfigs: DoubleExposureArtworkConfig[] = [
  {
    id: "palace-union",
    baseTheme: "linear-gradient(135deg, #1f110c 0%, #3d2012 40%, #150904 100%)",
    accentColor: "#E8C97A",
    blendMode: "screen",
    silhouetteSvg: "couple-embrace",
    patternType: "palace",
  },
  {
    id: "flora-bloom",
    baseTheme: "linear-gradient(135deg, #2a0815 0%, #4a1525 40%, #1b050d 100%)",
    accentColor: "#F2D0CB",
    blendMode: "overlay",
    silhouetteSvg: "couple-hands",
    patternType: "floral",
  },
  {
    id: "celestial-vows",
    baseTheme: "linear-gradient(135deg, #0b1120 0%, #1a233a 40%, #080d19 100%)",
    accentColor: "#C9A84C",
    blendMode: "screen",
    silhouetteSvg: "couple-profile",
    patternType: "constellation",
  },
];

export default function DoubleExposureSection() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const [blendIntensity, setBlendIntensity] = useState(75);
  const [viewMode, setViewMode] = useState<"blended" | "primary" | "secondary">("blended");
  const [lightboxId, setLightboxId] = useState<ArtworkId | null>(null);

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const currentCfg = artworkConfigs[activeIdx];
  const currentText = t.doubleExposure.artworks[currentCfg.id];
  const lightboxCfg = lightboxId ? artworkConfigs.find((a) => a.id === lightboxId) ?? null : null;
  const lightboxText = lightboxCfg ? t.doubleExposure.artworks[lightboxCfg.id] : null;

  return (
    <section
      id="double-exposure"
      ref={ref}
      className="relative py-32 px-6 overflow-hidden bg-[#0d0705] text-[#FAF7F2]"
    >
      {/* Background ambient lighting */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${currentCfg.accentColor} 0%, transparent 70%)`,
          transition: "background 1s ease",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="wedding-content text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 mb-4">
            <Sparkles size={13} className="text-[#E8C97A]" />
            <span className="font-sans text-[#E8C97A] uppercase tracking-[0.28em] text-[11px] font-medium">
              {t.doubleExposure.badge}
            </span>
          </div>

          <h2
            className="font-script text-[#E8C97A] mb-4"
            style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}
          >
            {t.doubleExposure.heading}
          </h2>

          <div className="ornament-divider max-w-xs mx-auto">
            <span className="font-serif text-[#C9A84C] text-xl">❦</span>
          </div>

          <p className="font-serif text-[#FAF7F2]/70 italic mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            {t.doubleExposure.description}
          </p>
        </motion.div>

        {/* Art Showcase Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Visual Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <div
              className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/10] w-full rounded-sm overflow-hidden p-3"
              style={{
                background: "linear-gradient(145deg, rgba(201,168,76,0.3), rgba(60,36,21,0.6))",
                boxShadow: "0 25px 80px rgba(0,0,0,0.8), inset 0 0 40px rgba(201,168,76,0.1)",
              }}
            >
              <div
                className="relative w-full h-full rounded-sm overflow-hidden flex items-center justify-center border border-[#C9A84C]/40"
                style={{ background: currentCfg.baseTheme }}
              >
                <div
                  className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
                  style={{
                    opacity:
                      viewMode === "primary" ? 0 : viewMode === "secondary" ? 1 : blendIntensity / 100,
                  }}
                >
                  <ArtworkEnvironmentPattern type={currentCfg.patternType} accent={currentCfg.accentColor} />
                </div>

                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-700 pointer-events-none"
                  style={{
                    opacity: viewMode === "secondary" ? 0 : 1,
                    mixBlendMode: viewMode === "blended" ? currentCfg.blendMode : "normal",
                  }}
                >
                  <SilhouetteGraphic type={currentCfg.silhouetteSvg} accent={currentCfg.accentColor} />
                </div>

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 70% 20%, rgba(232,201,122,0.35) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(201,168,76,0.2) 0%, transparent 50%)",
                  }}
                />

                <div className="absolute inset-0 pointer-events-none bg-radial from-transparent via-black/20 to-black/75" />

                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-xs">
                  <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: currentCfg.accentColor }} />
                  <span className="font-mono text-[#E8C97A] text-[11px] tracking-wider uppercase">
                    {currentCfg.id.toUpperCase()}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxId(currentCfg.id)}
                  className="absolute top-4 right-4 z-20 p-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-[#E8C97A] hover:scale-105 transition-all cursor-pointer"
                  title={t.doubleExposure.expandTooltip}
                  aria-label={t.doubleExposure.expandTooltip}
                >
                  <Maximize2 size={16} />
                </button>

                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between bg-black/50 backdrop-blur-md p-4 rounded-sm border border-white/10">
                  <div>
                    <p className="font-script text-2xl text-[#E8C97A] mb-0.5">{currentText.title}</p>
                    <p className="font-sans text-xs text-[#FAF7F2]/70 tracking-wider uppercase">
                      {currentText.subtitle}
                    </p>
                  </div>
                  <div className="hidden sm:block text-right">
                    <span className="text-[11px] font-mono text-[#C9A84C] uppercase tracking-wider block">
                      {t.doubleExposure.blendLabel}: {currentCfg.blendMode}
                    </span>
                    <span className="text-[10px] text-white/50 tracking-wider">
                      {t.doubleExposure.intensityLabel}: {blendIntensity}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Controls & Story Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="lg:col-span-5 xl:col-span-4 space-y-6"
          >
            <div
              className="p-8 rounded-sm relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(30,18,12,0.8), rgba(20,10,7,0.95))",
                border: "1px solid rgba(201,168,76,0.3)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-[#C9A84C] text-[11px] uppercase tracking-[0.25em]">
                  {t.doubleExposure.curatedArtwork} #{activeIdx + 1}
                </span>
                <span className="font-mono text-xs text-white/40">0{activeIdx + 1} / 0{artworkConfigs.length}</span>
              </div>

              <h3 className="font-serif text-2xl text-[#FAF7F2] font-normal mb-3">
                {currentText.title}
              </h3>

              <p className="font-serif italic text-[#E8C97A] text-sm leading-relaxed mb-6">
                "{currentText.poem}"
              </p>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div>
                  <span className="text-[#C9A84C] font-semibold block mb-0.5">
                    {t.doubleExposure.primaryLayerLabel}
                  </span>
                  <p className="text-white/70">
                    {currentText.primaryLabel} — {currentText.primaryDescription}
                  </p>
                </div>
                <div>
                  <span className="text-[#C9A84C] font-semibold block mb-0.5">
                    {t.doubleExposure.environmentalLayerLabel}
                  </span>
                  <p className="text-white/70">
                    {currentText.secondaryLabel} — {currentText.secondaryDescription}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="p-6 rounded-sm space-y-5"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <div className="flex items-center gap-2 text-xs text-[#E8C97A] uppercase tracking-wider font-medium">
                <Sliders size={14} />
                <span>{t.doubleExposure.inspectorTitle}</span>
              </div>

              <div>
                <p className="text-[11px] uppercase text-white/50 tracking-wider mb-2">
                  {t.doubleExposure.inspectExposures}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["blended", "primary", "secondary"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setViewMode(mode)}
                      className={`py-2 px-1 text-xs rounded-xs uppercase tracking-wider font-sans transition-all cursor-pointer ${
                        viewMode === mode
                          ? "bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] text-[#3C2415] font-semibold shadow-md"
                          : "bg-white/5 hover:bg-white/10 text-white/70 border border-white/10"
                      }`}
                    >
                      {t.doubleExposure.viewModes[mode]}
                    </button>
                  ))}
                </div>
              </div>

              {viewMode === "blended" && (
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-white/70">{t.doubleExposure.exposureBalance}</span>
                    <span className="font-mono text-[#E8C97A]">{blendIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={blendIntensity}
                    onChange={(e) => setBlendIntensity(Number(e.target.value))}
                    className="w-full accent-[#C9A84C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 mt-1">
                    <span>{t.doubleExposure.subtleOverlay}</span>
                    <span>{t.doubleExposure.highVibrancy}</span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev > 0 ? prev - 1 : artworkConfigs.length - 1))}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm text-xs text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} />
                  <span>{t.doubleExposure.previousPiece}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev < artworkConfigs.length - 1 ? prev + 1 : 0))}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm text-xs text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <span>{t.doubleExposure.nextPiece}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Art Gallery Selector Thumbnails */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {artworkConfigs.map((item, idx) => {
            const itemText = t.doubleExposure.artworks[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 rounded-sm border transition-all cursor-pointer ${
                  activeIdx === idx
                    ? "border-[#E8C97A] bg-white/10 shadow-lg"
                    : "border-white/10 bg-black/40 hover:bg-white/5 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C9A84C]">
                    {t.doubleExposure.artworkPrefix} 0{idx + 1}
                  </span>
                  {activeIdx === idx && <Eye size={12} className="text-[#E8C97A]" />}
                </div>
                <p className="font-serif text-lg text-white font-medium truncate">{itemText.title}</p>
                <p className="font-sans text-xs text-white/60 truncate mt-0.5">{itemText.subtitle}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal (persists across language switch) */}
      <AnimatePresence>
        {lightboxCfg && lightboxText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10"
            onClick={() => setLightboxId(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxId(null)}
              aria-label={t.nav.closeMenu}
              className="absolute top-6 right-6 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer z-50"
            >
              <X size={24} />
            </button>

            <div
              className="relative max-w-4xl w-full aspect-[4/5] sm:aspect-[16/10] rounded-sm overflow-hidden border border-[#C9A84C]/50 shadow-2xl p-4 flex flex-col justify-end"
              style={{ background: lightboxCfg.baseTheme }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0">
                <ArtworkEnvironmentPattern type={lightboxCfg.patternType} accent={lightboxCfg.accentColor} />
              </div>
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ mixBlendMode: lightboxCfg.blendMode }}
              >
                <SilhouetteGraphic type={lightboxCfg.silhouetteSvg} accent={lightboxCfg.accentColor} />
              </div>
              <div className="relative z-10 p-6 bg-black/70 backdrop-blur-md rounded-sm border border-white/10">
                <h3 className="font-script text-3xl sm:text-4xl text-[#E8C97A] mb-1">
                  {lightboxText.title}
                </h3>
                <p className="font-serif italic text-white/80 text-sm sm:text-base">
                  "{lightboxText.poem}"
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ArtworkEnvironmentPattern({
  type,
  accent,
}: {
  type: "palace" | "floral" | "constellation" | "waves";
  accent: string;
}) {
  if (type === "palace") {
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 800 500" fill="none" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="palaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.8" />
            <stop offset="50%" stopColor="#C9A84C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3C2415" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path d="M400 80 C360 120 330 170 330 240 L470 240 C470 170 440 120 400 80 Z" stroke={accent} strokeWidth="2" fill="url(#palaceGrad)" fillOpacity="0.25" />
        <line x1="400" y1="50" x2="400" y2="80" stroke={accent} strokeWidth="3" />
        <circle cx="400" cy="45" r="5" fill={accent} />
        {[-220, -110, 0, 110, 220].map((offset, i) => (
          <g key={i} transform={`translate(${400 + offset}, 240)`}>
            <path d="M -45 160 L -45 50 C -45 10 45 10 45 50 L 45 160" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M -30 160 L -30 65 C -30 35 30 35 30 65 L 30 160" stroke={accent} strokeWidth="1" />
            <circle cx="0" cy="20" r="6" stroke={accent} strokeWidth="1" />
          </g>
        ))}
        <g opacity="0.35" stroke={accent} strokeWidth="0.8">
          <circle cx="200" cy="180" r="50" />
          <circle cx="600" cy="180" r="50" />
          <circle cx="400" cy="350" r="100" />
        </g>
      </svg>
    );
  }

  if (type === "floral") {
    return (
      <svg className="w-full h-full opacity-65" viewBox="0 0 800 500" fill="none" preserveAspectRatio="xMidYMid slice">
        {[100, 250, 400, 550, 700].map((x, idx) => (
          <g key={idx} transform={`translate(${x}, ${150 + (idx % 2) * 80})`}>
            <circle cx="0" cy="0" r="45" stroke={accent} strokeWidth="1" strokeDasharray="4 2" />
            <circle cx="0" cy="0" r="30" stroke={accent} strokeWidth="1.5" />
            <circle cx="0" cy="0" r="12" fill={accent} fillOpacity="0.3" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, k) => (
              <path
                key={k}
                d="M 0 0 C 15 -25 35 -15 25 0 C 35 15 15 25 0 0"
                transform={`rotate(${angle})`}
                stroke={accent}
                strokeWidth="1"
                fill={accent}
                fillOpacity="0.15"
              />
            ))}
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg className="w-full h-full opacity-60" viewBox="0 0 800 500" fill="none" preserveAspectRatio="xMidYMid slice">
      <circle cx="400" cy="250" r="180" stroke={accent} strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="400" cy="250" r="130" stroke={accent} strokeWidth="1.2" />
      <circle cx="400" cy="250" r="80" stroke={accent} strokeWidth="1.5" strokeDasharray="6 3" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((ang, i) => (
        <line
          key={i}
          x1="400"
          y1="250"
          x2={400 + Math.cos((ang * Math.PI) / 180) * 190}
          y2={250 + Math.sin((ang * Math.PI) / 180) * 190}
          stroke={accent}
          strokeWidth="0.8"
          strokeOpacity="0.5"
        />
      ))}
      {[
        [250, 120], [310, 80], [520, 100], [620, 180], [210, 320], [330, 380], [580, 360], [670, 290]
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#FFF" />
      ))}
    </svg>
  );
}

function SilhouetteGraphic({ type, accent }: { type: string; accent: string }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg className="w-3/4 h-3/4 max-w-[480px] drop-shadow-2xl" viewBox="0 0 400 400" fill="none">
        <defs>
          <linearGradient id="silhouetteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF" stopOpacity="0.9" />
            <stop offset="70%" stopColor={accent} stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1a0a00" stopOpacity="0.95" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {type === "couple-embrace" ? (
          <g filter="url(#glow)">
            <path
              d="M 140 110 C 140 85 160 65 185 65 C 205 65 215 80 215 105 C 215 130 195 145 185 150 C 160 160 135 185 130 220 C 120 260 110 330 100 380 L 220 380 C 210 320 200 240 190 200 Z"
              fill="url(#silhouetteGrad)"
            />
            <path
              d="M 235 115 C 235 95 220 75 200 75 C 190 75 180 85 180 95 C 180 120 200 135 210 145 C 225 160 250 185 260 220 C 275 270 295 340 310 380 L 190 380 C 210 300 220 220 215 165 Z"
              fill="url(#silhouetteGrad)"
            />
            <circle cx="198" cy="140" r="3" fill="#FFF" />
          </g>
        ) : type === "couple-hands" ? (
          <g filter="url(#glow)">
            <path
              d="M 120 250 C 150 220 180 200 200 190 C 220 180 250 190 270 210 C 250 240 230 260 200 270 C 170 280 140 270 120 250 Z"
              fill="url(#silhouetteGrad)"
            />
            <path
              d="M 160 300 C 180 270 200 240 210 220 C 220 200 230 220 240 250 C 250 280 230 320 210 340 Z"
              fill="url(#silhouetteGrad)"
              opacity="0.8"
            />
            <circle cx="205" cy="215" r="9" stroke="#E8C97A" strokeWidth="2.5" fill="none" />
            <circle cx="215" cy="225" r="9" stroke="#E8C97A" strokeWidth="2.5" fill="none" />
          </g>
        ) : (
          <g filter="url(#glow)">
            <path
              d="M 150 120 C 150 80 180 50 210 50 C 240 50 260 70 260 110 C 260 140 240 160 220 170 C 240 190 260 240 270 300 C 280 340 285 370 290 380 L 110 380 C 115 350 130 270 140 210 Z"
              fill="url(#silhouetteGrad)"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

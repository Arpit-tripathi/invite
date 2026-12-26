"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Maximize2, X, Camera, Heart } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface GalleryPhotoConfig {
  id: number;
  category: "portraits" | "prewedding" | "rituals";
  gradient: string;
  svgIcon: string;
}

const photoConfigs: GalleryPhotoConfig[] = [
  {
    id: 1,
    category: "portraits",
    gradient: "linear-gradient(145deg, #381d13 0%, #632e3a 50%, #1c0a06 100%)",
    svgIcon: "embrace",
  },
  {
    id: 2,
    category: "prewedding",
    gradient: "linear-gradient(145deg, #1b263b 0%, #415a77 60%, #0d1b2a 100%)",
    svgIcon: "palace",
  },
  {
    id: 3,
    category: "rituals",
    gradient: "linear-gradient(145deg, #4a192c 0%, #7d2e46 60%, #200812 100%)",
    svgIcon: "rings",
  },
  {
    id: 4,
    category: "prewedding",
    gradient: "linear-gradient(145deg, #2b1d0c 0%, #523a1e 60%, #140d04 100%)",
    svgIcon: "nature",
  },
  {
    id: 5,
    category: "portraits",
    gradient: "linear-gradient(145deg, #3d1b28 0%, #5e283c 60%, #1e0912 100%)",
    svgIcon: "joy",
  },
  {
    id: 6,
    category: "rituals",
    gradient: "linear-gradient(145deg, #1f2d1e 0%, #3e563b 60%, #0f170e 100%)",
    svgIcon: "mehendi",
  },
];

export default function GallerySection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "portraits" | "prewedding" | "rituals">("all");
  const [selectedPhotoId, setSelectedPhotoId] = useState<number | null>(null);

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = filter === "all" ? photoConfigs : photoConfigs.filter((p) => p.category === filter);
  const selectedCfg = selectedPhotoId ? photoConfigs.find((p) => p.id === selectedPhotoId) ?? null : null;
  const selectedText = selectedCfg ? t.gallery.photos[selectedCfg.id] : null;

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-32 px-6 overflow-hidden bg-[#120a07] text-[#FAF7F2] relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="wedding-content text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 mb-4">
            <Camera size={13} className="text-[#E8C97A]" />
            <span className="font-sans text-[#E8C97A] uppercase tracking-[0.28em] text-[11px] font-medium">
              {t.gallery.badge}
            </span>
          </div>

          <h2
            className="font-script text-[#E8C97A] mb-4"
            style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}
          >
            {t.gallery.heading}
          </h2>

          <div className="ornament-divider max-w-xs mx-auto">
            <span className="font-serif text-[#C9A84C] text-xl">❦</span>
          </div>

          <p className="font-serif text-[#FAF7F2]/70 italic mt-6 text-base sm:text-lg max-w-lg mx-auto">
            {t.gallery.subtitle}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {(["all", "portraits", "prewedding", "rituals"] as const).map((tabId) => (
              <button
                key={tabId}
                type="button"
                onClick={() => setFilter(tabId)}
                className={`px-4 py-1.5 text-xs rounded-full uppercase tracking-widest font-sans transition-all cursor-pointer ${
                  filter === tabId
                    ? "bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] text-[#3C2415] font-semibold shadow-md"
                    : "bg-white/5 hover:bg-white/10 text-white/70 border border-white/10"
                }`}
              >
                {t.gallery.filters[tabId]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, i) => {
              const photoText = t.gallery.photos[photo.id];
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  onClick={() => setSelectedPhotoId(photo.id)}
                  className="group relative rounded-sm overflow-hidden border border-[#C9A84C]/30 cursor-pointer shadow-xl min-h-[300px] flex flex-col justify-end p-6"
                  style={{ background: photo.gradient }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 pointer-events-none">
                    <GalleryWatermarkIcon type={photo.svgIcon} />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent group-hover:from-black/90 transition-all" />

                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-black/60 rounded-full text-[#E8C97A] border border-white/10">
                    <Maximize2 size={14} />
                  </div>

                  <div className="relative z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E8C97A] block mb-1">
                      {photoText.location}
                    </span>
                    <h3 className="font-serif text-2xl text-white font-medium mb-1.5">{photoText.title}</h3>
                    <p className="font-serif italic text-white/70 text-xs line-clamp-2 leading-relaxed">
                      "{photoText.caption}"
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <p className="text-center font-sans text-white/30 text-xs uppercase tracking-widest mt-12">
          {t.gallery.customizableNote}
        </p>
      </div>

      {/* Lightbox Modal (persists across language switch) */}
      <AnimatePresence>
        {selectedCfg && selectedText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10"
            onClick={() => setSelectedPhotoId(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedPhotoId(null)}
              aria-label={t.nav.closeMenu}
              className="absolute top-6 right-6 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer z-50"
            >
              <X size={24} />
            </button>

            <div
              className="relative max-w-3xl w-full aspect-[4/5] sm:aspect-[16/11] rounded-sm overflow-hidden border border-[#C9A84C]/50 shadow-2xl p-6 sm:p-10 flex flex-col justify-end"
              style={{ background: selectedCfg.gradient }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                <GalleryWatermarkIcon type={selectedCfg.svgIcon} />
              </div>
              <div className="relative z-10 bg-black/80 backdrop-blur-md p-6 rounded-sm border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Heart size={14} className="text-[#C9A84C]" fill="#C9A84C" />
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#E8C97A]">
                    {selectedText.location}
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-white mb-2">
                  {selectedText.title}
                </h3>
                <p className="font-serif italic text-white/80 text-sm sm:text-base leading-relaxed">
                  "{selectedText.caption}"
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GalleryWatermarkIcon({ type }: { type: string }) {
  return (
    <svg className="w-64 h-64 text-[#E8C97A]" viewBox="0 0 200 200" fill="none" stroke="currentColor">
      {type === "embrace" ? (
        <g strokeWidth="1.2">
          <circle cx="100" cy="70" r="30" strokeDasharray="3 3" />
          <path d="M60 180 C 60 130 90 110 100 110 C 110 110 140 130 140 180" />
          <circle cx="100" cy="100" r="60" strokeWidth="0.5" />
        </g>
      ) : type === "palace" ? (
        <g strokeWidth="1">
          <path d="M 50 160 L 50 100 C 50 60 150 60 150 100 L 150 160" />
          <path d="M 100 40 L 100 60" />
          <circle cx="100" cy="35" r="5" />
          <circle cx="100" cy="100" r="80" strokeWidth="0.5" strokeDasharray="4 4" />
        </g>
      ) : type === "rings" ? (
        <g strokeWidth="1.5">
          <circle cx="85" cy="100" r="35" />
          <circle cx="115" cy="100" r="35" />
          <polygon points="100,60 106,70 100,75 94,70" fill="currentColor" />
        </g>
      ) : (
        <g strokeWidth="1">
          <circle cx="100" cy="100" r="50" strokeDasharray="5 5" />
          <circle cx="100" cy="100" r="75" strokeWidth="0.6" />
          <line x1="100" y1="20" x2="100" y2="180" strokeWidth="0.8" />
          <line x1="20" y1="100" x2="180" y2="100" strokeWidth="0.8" />
        </g>
      )}
    </svg>
  );
}

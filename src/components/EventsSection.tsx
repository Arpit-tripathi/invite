"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Clock, MapPin, Shirt } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate, formatLocalizedTime } from "@/i18n/translations";
import { LotusDivider } from "@/components/TempleDecor";

type EventId = "haldi" | "mehendi" | "sangeet" | "wedding" | "reception";

const eventThemes: Record<EventId, {
  bg: string;
  border: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
  badgeBg: string;
  motif: "marigold" | "paisley" | "music" | "mandap" | "bells";
}> = {
  haldi: {
    bg: "linear-gradient(180deg, #FFF9EF 0%, #FFF1D6 100%)",
    border: "rgba(217, 149, 32, 0.35)",
    accent: "#C8891A",
    accentSoft: "rgba(217, 149, 32, 0.12)",
    text: "#5A3A12",
    muted: "#7A6245",
    badgeBg: "rgba(245, 158, 11, 0.12)",
    motif: "marigold",
  },
  mehendi: {
    bg: "linear-gradient(180deg, #F7FAF5 0%, #EDF3E8 100%)",
    border: "rgba(90, 122, 74, 0.35)",
    accent: "#5E7A4A",
    accentSoft: "rgba(94, 122, 74, 0.10)",
    text: "#2F3E28",
    muted: "#66735D",
    badgeBg: "rgba(124, 134, 107, 0.14)",
    motif: "paisley",
  },
  sangeet: {
    bg: "linear-gradient(180deg, #FBF5F2 0%, #F3E6E3 100%)",
    border: "rgba(100, 30, 43, 0.28)",
    accent: "#7A2A3A",
    accentSoft: "rgba(100, 30, 43, 0.08)",
    text: "#4A1E28",
    muted: "#7A5E62",
    badgeBg: "rgba(100, 30, 43, 0.08)",
    motif: "music",
  },
  wedding: {
    bg: "linear-gradient(180deg, #FFFBF6 0%, #F9F0E6 100%)",
    border: "rgba(196, 154, 69, 0.45)",
    accent: "#A1623A",
    accentSoft: "rgba(196, 154, 69, 0.10)",
    text: "#3A261A",
    muted: "#6F5A4C",
    badgeBg: "rgba(196, 154, 69, 0.10)",
    motif: "mandap",
  },
  reception: {
    bg: "linear-gradient(180deg, #FFFDF9 0%, #F7F0E4 100%)",
    border: "rgba(196, 154, 69, 0.35)",
    accent: "#8C6424",
    accentSoft: "rgba(196, 154, 69, 0.10)",
    text: "#3A261A",
    muted: "#7A6A5E",
    badgeBg: "rgba(196, 154, 69, 0.10)",
    motif: "bells",
  },
};

function EventMotif({ motif, color }: { motif: string; color: string }) {
  const common = { stroke: color, strokeWidth: 1, opacity: 0.55 };
  return (
    <svg viewBox="0 0 120 120" className="absolute -right-4 -top-4 w-28 h-28 pointer-events-none" aria-hidden="true">
      {motif === "marigold" && (
        <g transform="translate(60,60)">
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((a) => (
            <ellipse key={a} cx={Math.cos(a*Math.PI/180)*22} cy={Math.sin(a*Math.PI/180)*22} rx="8" ry="12" transform={`rotate(${a} ${Math.cos(a*Math.PI/180)*22} ${Math.sin(a*Math.PI/180)*22})`} fill="#F59E0B" fillOpacity="0.12" stroke="#D97706" strokeWidth="0.8" />
          ))}
          <circle r="10" fill="#FBBF24" fillOpacity="0.2" stroke="#D97706" strokeWidth="0.8" />
          <circle r="4" fill="#F59E0B" fillOpacity="0.35" />
        </g>
      )}
      {motif === "paisley" && (
        <g transform="translate(60,60)">
          <path d="M10 -35 C35 -20 35 20 5 35 C-20 45 -40 20 -25 -5 C-15 -22 0 -10 10 -35 Z" fill="#7C866B" fillOpacity="0.08" {...common} stroke="#5E7A4A" />
          <path d="M5 -18 C18 -10 18 10 2 18 C-10 22 -20 10 -12 -2 C-6 -10 0 -5 5 -18 Z" fill="#7C866B" fillOpacity="0.1" stroke="#5E7A4A" strokeWidth="0.8" />
          <circle cx="0" cy="5" r="2" fill="#5E7A4A" fillOpacity="0.4" />
        </g>
      )}
      {motif === "music" && (
        <g transform="translate(60,60)" stroke="#7A2A3A" fill="none">
          <path d="M-15 20 L-15 -20 L20 -28 L20 12" strokeWidth="1.2" opacity="0.5" />
          <ellipse cx="-20" cy="22" rx="6" ry="4" fill="#7A2A3A" fillOpacity="0.12" strokeWidth="0.9" />
          <ellipse cx="15" cy="14" rx="6" ry="4" fill="#7A2A3A" fillOpacity="0.12" strokeWidth="0.9" />
          <path d="M-5 -5 C10 -10 25 -5 30 8" strokeWidth="0.8" opacity="0.4" />
        </g>
      )}
      {motif === "mandap" && (
        <g transform="translate(60,65)" stroke="#A1623A" fill="none">
          <path d="M-35 30 L-35 -10 C-35 -30 -15 -40 0 -45 C15 -40 35 -30 35 -10 L35 30" strokeWidth="1.2" opacity="0.5" />
          <path d="M-25 30 L-25 -5 C-25 -20 -10 -28 0 -32 C10 -28 25 -20 25 -5 L25 30" strokeWidth="0.8" opacity="0.4" />
          <line x1="0" y1="-45" x2="0" y2="-55" strokeWidth="1" />
          <circle cx="0" cy="-57" r="2" fill="#C49A45" fillOpacity="0.5" />
        </g>
      )}
      {motif === "bells" && (
        <g transform="translate(60,45)" stroke="#8C6424" fill="none">
          <line x1="0" y1="-20" x2="0" y2="0" strokeWidth="1" opacity="0.6" />
          <path d="M-12 0 Q0 22 12 0 Z" fill="#C49A45" fillOpacity="0.12" strokeWidth="1" />
          <circle cx="0" cy="20" r="2.5" fill="#C49A45" fillOpacity="0.5" />
          <path d="M-30 10 C-20 -5 20 -5 30 10" strokeWidth="0.8" opacity="0.4" />
        </g>
      )}
    </svg>
  );
}

function EventCard({ event, index }: { event: (typeof weddingConfig.events)[number]; index: number }) {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const eventText = t.events.items[event.id as EventId];
  const theme = eventThemes[event.id as EventId];

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}>
      <div className="card-luxury relative overflow-hidden p-7 sm:p-8 h-full rounded-sm" style={{ background: theme.bg, border: `1px solid ${theme.border}`, boxShadow: "0 8px 30px rgba(58,38,26,0.05)" }}>
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(to right, transparent, ${theme.accent}, transparent)` }} />
        <EventMotif motif={theme.motif} color={theme.accent} />
        {/* corner dots */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l" style={{ borderColor: theme.accent, opacity: 0.5 }} />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r" style={{ borderColor: theme.accent, opacity: 0.5 }} />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l" style={{ borderColor: theme.accent, opacity: 0.5 }} />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r" style={{ borderColor: theme.accent, opacity: 0.5 }} />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-5">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl" style={{ background: theme.badgeBg, border: `1px solid ${theme.border}` }}>
              {event.emoji}
            </div>
            <span className="font-display text-4xl select-none" style={{ color: theme.accent, opacity: 0.18 }}>{String(index + 1).padStart(2, "0")}</span>
          </div>

          <h3 className="font-hindi-serif text-2xl sm:text-[1.7rem] font-semibold mb-2" style={{ color: theme.text }}>{eventText.name}</h3>
          <p className="font-serif text-sm sm:text-[15px] italic mb-6 leading-relaxed" style={{ color: theme.muted }}>{eventText.description}</p>

          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: theme.accentSoft }}><Calendar size={13} style={{ color: theme.accent }} /></div>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>{t.events.dateLabel}</p>
                <p className="font-serif text-sm font-medium" style={{ color: theme.text }}>{formatLocalizedDate(event.isoDate, language)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: theme.accentSoft }}><Clock size={13} style={{ color: theme.accent }} /></div>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>{t.events.timeLabel}</p>
                <p className="font-serif text-sm font-medium" style={{ color: theme.text }}>{formatLocalizedTime(event.isoDate, language)} {t.events.timeOnwardsSuffix}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: theme.accentSoft }}><MapPin size={13} style={{ color: theme.accent }} /></div>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>{t.events.venueLabel}</p>
                <p className="font-serif text-sm font-medium" style={{ color: theme.text }}>{event.venue}</p>
                <p className="font-sans text-xs mt-0.5 leading-relaxed" style={{ color: theme.muted }}>{event.address}</p>
              </div>
            </div>
            {eventText.dresscode && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: theme.accentSoft }}><Shirt size={13} style={{ color: theme.accent }} /></div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>{t.events.dressCodeLabel}</p>
                  <p className="font-serif text-sm font-medium" style={{ color: theme.text }}>{eventText.dresscode}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: `linear-gradient(to right, transparent, ${theme.accent}55, transparent)` }} />
      </div>
    </motion.div>
  );
}

export default function EventsSection() {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="events" className="py-28 px-6 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #FFF8ED 0%, #FDF6EC 100%)" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C49A45' stroke-width='0.8'%3E%3Ccircle cx='60' cy='60' r='40'/%3E%3Ccircle cx='60' cy='60' r='20'/%3E%3Cpath d='M60 20 L65 40 L85 40 L69 52 L75 72 L60 60 L45 72 L51 52 L35 40 L55 40 Z'/%3E%3C/g%3E%3C/svg%3E")`, backgroundSize: "120px 120px" }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div ref={headerRef} initial={{ opacity: 0, y: 30 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="wedding-content text-center mb-16">
          <p className="font-sans text-[#8C6424] uppercase tracking-[0.35em] text-[11px] mb-4">{t.events.eyebrow}</p>
          <h2 className="font-hindi-serif text-[#641E2B] mb-4" style={{ fontSize: "clamp(2.2rem,6vw,4rem)" }}>{t.events.heading}</h2>
          <LotusDivider className="max-w-xs mx-auto" />
          <p className="font-serif text-[#6A5648] italic mt-6 max-w-2xl mx-auto leading-relaxed text-base sm:text-lg">{t.events.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7">
          {weddingConfig.events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

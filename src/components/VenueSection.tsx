"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Navigation } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedTime } from "@/i18n/translations";
import { Mandala, LotusDivider } from "@/components/TempleDecor";

export default function VenueSection() {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="venue" ref={ref} className="py-28 px-6 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #2A1712 0%, #4A1E28 50%, #2A1712 100%)" }}>
      <div className="absolute -left-20 top-20 opacity-10 mandala-spin-slow pointer-events-none"><Mandala size={360} /></div>
      <div className="absolute -right-20 bottom-10 opacity-10 mandala-spin-slow pointer-events-none" style={{ animationDirection: "reverse" }}><Mandala size={360} /></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="wedding-content text-center mb-16">
          <p className="font-sans text-[#E7C97A] uppercase tracking-[0.35em] text-[11px] mb-4">{t.venue.eyebrow}</p>
          <h2 className="font-hindi-serif text-[#F3DFAF] mb-2" style={{ fontSize: "clamp(2.2rem,6vw,4rem)" }}>{t.venue.heading}</h2>
          <p className="font-serif text-[#EBD4CA]/80 italic text-lg">{t.venue.tagline}</p>
          <LotusDivider className="mt-5 max-w-xs mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            <div className="p-8 sm:p-10 h-full rounded-sm" style={{ background: "rgba(255,248,237,0.05)", border: "1px solid rgba(231,201,122,0.25)", backdropFilter: "blur(8px)" }}>
              <p className="font-sans text-[#E7C97A]/75 uppercase tracking-[0.25em] text-[10px] mb-2">{t.venue.venueLabel}</p>
              <h3 className="font-serif text-white text-3xl font-light mb-1">{weddingConfig.primaryVenue.name}</h3>
              <p className="font-couple-script text-[#E7C97A] text-2xl mb-8">{weddingConfig.primaryVenue.city}, {weddingConfig.primaryVenue.state}</p>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C49A45]/40 to-transparent mb-8" />

              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(196,154,69,0.15)" }}><MapPin size={16} className="text-[#E7C97A]" /></div>
                <div>
                  <p className="font-sans text-[#E7C97A]/75 uppercase tracking-wider text-[10px] mb-1">{t.venue.addressLabel}</p>
                  <p className="font-sans text-white/80 text-sm leading-relaxed">{weddingConfig.primaryVenue.fullAddress}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(196,154,69,0.15)" }}><Phone size={16} className="text-[#E7C97A]" /></div>
                <div>
                  <p className="font-sans text-[#E7C97A]/75 uppercase tracking-wider text-[10px] mb-1">{t.venue.phoneLabel}</p>
                  <a href={`tel:${weddingConfig.primaryVenue.phone}`} className="font-sans text-white/80 text-sm hover:text-[#E7C97A] transition-colors">{weddingConfig.primaryVenue.phone}</a>
                </div>
              </div>

              <a href={weddingConfig.primaryVenue.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 py-4 px-6 font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#3A261A] transition-all btn-gold rounded-sm">
                <Navigation size={16} />
                {t.venue.getDirections}
              </a>

              <div className="mt-8 p-5 rounded-sm" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(231,201,122,0.12)" }}>
                <p className="font-sans text-[#E7C97A]/75 uppercase tracking-[0.25em] text-[10px] mb-4 text-center">{t.venue.eventsAtVenue}</p>
                {/* <div className="space-y-2.5">
                  {weddingConfig.events.map((event) => (
                    <div key={event.id} className="flex items-center justify-between gap-4">
                      <span className="font-sans text-white/75 text-xs">{event.emoji} {t.events.items[event.id as keyof typeof t.events.items].name}</span>
                      <span className="font-sans text-[#E7C97A]/70 text-xs">{formatLocalizedTime(event.isoDate, language)}</span>
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.35 }} className="min-h-[420px]">
            <div className="overflow-hidden h-full min-h-[420px] rounded-sm" style={{ border: "1px solid rgba(231,201,122,0.25)", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
              <iframe src={weddingConfig.primaryVenue.googleMapsEmbed} width="100%" height="100%" className="min-h-[420px] lg:min-h-full" style={{ border: 0, filter: "saturate(0.7) sepia(0.15) contrast(1.02)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={t.venue.mapTitle} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

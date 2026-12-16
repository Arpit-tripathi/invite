"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Navigation } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedTime } from "@/i18n/translations";

export default function VenueSection() {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="venue"
      ref={ref}
      className="py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #3C2415 0%, #6B2D3E 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
            {t.venue.eyebrow}
          </p>
          <h2 className="font-script text-[#E8C97A] mb-2" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
            {t.venue.heading}
          </h2>
          <p className="font-serif text-[#C9A84C]/75 italic text-lg">
            {t.venue.tagline}
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#C9A84C]/60" />
            <span className="text-[#C9A84C]/60 text-sm">✦</span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#C9A84C]/60" />
          </div>
        </motion.div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div
              className="p-10"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(201,168,76,0.25)",
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Venue name */}
              <div className="mb-8">
                <p className="font-sans text-[#C9A84C]/75 uppercase tracking-[0.25em] text-xs mb-2">
                  {t.venue.venueLabel}
                </p>
                <h3 className="font-serif text-white text-3xl font-light mb-1">
                  {weddingConfig.primaryVenue.name}
                </h3>
                <p className="font-couple-script text-[#C9A84C] text-2xl">
                  {weddingConfig.primaryVenue.city}, {weddingConfig.primaryVenue.state}
                </p>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent mb-8" />

              {/* Address */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(201,168,76,0.15)" }}
                >
                  <MapPin size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-sans text-[#C9A84C]/75 uppercase tracking-wider text-xs mb-1">
                    {t.venue.addressLabel}
                  </p>
                  <p className="font-sans text-white/80 text-sm leading-relaxed">
                    {weddingConfig.primaryVenue.fullAddress}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(201,168,76,0.15)" }}
                >
                  <Phone size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-sans text-[#C9A84C]/75 uppercase tracking-wider text-xs mb-1">
                    {t.venue.phoneLabel}
                  </p>
                  <a
                    href={`tel:${weddingConfig.primaryVenue.phone}`}
                    className="font-sans text-white/80 text-sm hover:text-[#E8C97A] transition-colors"
                  >
                    {weddingConfig.primaryVenue.phone}
                  </a>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href={weddingConfig.primaryVenue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-4 px-6 font-sans text-sm uppercase tracking-[0.2em] font-semibold text-[#3C2415] transition-all btn-gold"
              >
                <Navigation size={16} />
                {t.venue.getDirections}
              </a>

              {/* Venue events quick list */}
              <div
                className="mt-8 p-5 rounded-sm"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.1)" }}
              >
                <p className="font-sans text-[#C9A84C]/75 uppercase tracking-[0.25em] text-xs mb-4 text-center">
                  {t.venue.eventsAtVenue}
                </p>
                <div className="space-y-2">
                  {weddingConfig.events
                    .filter((e) => e.venue === weddingConfig.primaryVenue.name || e.address.includes("Rambagh"))
                    .map((event) => (
                      <div key={event.id} className="flex items-center justify-between gap-4">
                        <span className="font-sans text-white/70 text-xs">
                          {event.emoji} {t.events.items[event.id].name}
                        </span>
                        <span className="font-sans text-[#C9A84C]/70 text-xs">
                          {formatLocalizedTime(event.isoDate, language)}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <div
              className="overflow-hidden h-full min-h-[400px]"
              style={{ border: "1px solid rgba(201,168,76,0.25)" }}
            >
              <iframe
                src={weddingConfig.primaryVenue.googleMapsEmbed}
                width="100%"
                height="100%"
                className="min-h-[400px] lg:min-h-[550px]"
                style={{ border: 0, filter: "grayscale(20%) sepia(10%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t.venue.mapTitle}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

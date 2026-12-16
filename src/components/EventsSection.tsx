"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Clock, MapPin, Shirt } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatLocalizedDate, formatLocalizedTime } from "@/i18n/translations";

function EventCard({
  event,
  index,
}: {
  event: (typeof weddingConfig.events)[number];
  index: number;
}) {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const eventText = t.events.items[event.id];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div
        className="card-luxury relative overflow-hidden p-8 rounded-sm h-full"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(245,230,200,0.3))",
          border: "1px solid rgba(201,168,76,0.25)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.05)",
        }}
      >
        {/* Accent stripe */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }}
        />

        {/* Event emoji badge */}
        <div className="flex items-start justify-between mb-6">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.2))",
              border: "1px solid rgba(201,168,76,0.3)",
            }}
          >
            {event.emoji}
          </div>
          <div className="text-right" style={{ opacity: 0.15 }}>
            <span className="font-display text-6xl text-[#C9A84C] select-none">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Event name */}
        <h3 className="font-serif text-[#3C2415] text-2xl font-semibold mb-2">
          {eventText.name}
        </h3>
        <p className="font-sans text-[#9C8E82] text-sm italic mb-6 leading-relaxed">
          {eventText.description}
        </p>

        {/* Details grid */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(201,168,76,0.1)" }}
            >
              <Calendar size={13} className="text-[#C9A84C]" />
            </div>
            <div>
              <p className="font-sans text-[#9C8E82] text-xs uppercase tracking-wider">
                {t.events.dateLabel}
              </p>
              <p className="font-serif text-[#3C2415] text-sm font-medium">
                {formatLocalizedDate(event.isoDate, language)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(201,168,76,0.1)" }}
            >
              <Clock size={13} className="text-[#C9A84C]" />
            </div>
            <div>
              <p className="font-sans text-[#9C8E82] text-xs uppercase tracking-wider">
                {t.events.timeLabel}
              </p>
              <p className="font-serif text-[#3C2415] text-sm font-medium">
                {formatLocalizedTime(event.isoDate, language)} {t.events.timeOnwardsSuffix}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: "rgba(201,168,76,0.1)" }}
            >
              <MapPin size={13} className="text-[#C9A84C]" />
            </div>
            <div>
              <p className="font-sans text-[#9C8E82] text-xs uppercase tracking-wider">
                {t.events.venueLabel}
              </p>
              <p className="font-serif text-[#3C2415] text-sm font-medium">{event.venue}</p>
              <p className="font-sans text-[#9C8E82] text-xs mt-0.5 leading-relaxed">{event.address}</p>
            </div>
          </div>

          {eventText.dresscode && (
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(201,168,76,0.1)" }}
              >
                <Shirt size={13} className="text-[#C9A84C]" />
              </div>
              <div>
                <p className="font-sans text-[#9C8E82] text-xs uppercase tracking-wider">
                  {t.events.dressCodeLabel}
                </p>
                <p className="font-serif text-[#3C2415] text-sm font-medium">{eventText.dresscode}</p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }}
        />
      </div>
    </motion.div>
  );
}

export default function EventsSection() {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="events"
      className="py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #FDF8F0 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
            {t.events.eyebrow}
          </p>
          <h2 className="font-script text-[#6B2D3E] mb-4" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
            {t.events.heading}
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="font-serif text-[#C9A84C] text-xl">❧</span>
          </div>
          <p className="font-serif text-[#9C8E82] italic mt-6 max-w-xl mx-auto leading-relaxed">
            {t.events.subtitle}
          </p>
        </motion.div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {weddingConfig.events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

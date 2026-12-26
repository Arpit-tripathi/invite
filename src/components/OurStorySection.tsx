"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const storyVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.2, ease: "easeOut" as const },
  }),
};

export default function OurStorySection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="our-story"
      ref={ref}
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F5E6C8 50%, #FAF7F2 100%)" }}
    >
      {/* Background ornament */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C9A84C' stroke-width='0.5'%3E%3Ccircle cx='30' cy='30' r='25'/%3E%3Ccircle cx='30' cy='30' r='15'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="wedding-content text-center mb-20"
        >
          <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
            {t.story.eyebrow}
          </p>
          <h2 className="font-script text-[#6B2D3E] mb-4" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
            {t.story.heading}
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="font-serif text-[#C9A84C] text-xl">❧</span>
          </div>
          <p className="font-serif text-[#9C8E82] italic mt-6 max-w-xl mx-auto leading-relaxed">
            {t.story.quote}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <motion.div
            className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, transparent, #C9A84C 15%, #C9A84C 85%, transparent)" }}
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
          />

          {t.story.items.map((item, i) => (
            <motion.div
              key={item.year}
              custom={i}
              variants={storyVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className={`relative flex items-center gap-8 mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              {/* Content card */}
              <div className="flex-1 md:max-w-[45%]">
                <div
                  className="card-luxury p-8 rounded-sm"
                  style={{
                    background: "rgba(255,255,255,0.8)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    boxShadow: "0 4px 30px rgba(0,0,0,0.05)",
                  }}
                >
                  <span
                    className="inline-block font-display text-xs text-[#C9A84C] tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
                    style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)" }}
                  >
                    {item.year}
                  </span>
                  <h3 className="font-serif text-[#3C2415] text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="font-sans text-[#9C8E82] text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>

              {/* Timeline node */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center z-10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)", boxShadow: "0 0 0 4px #FAF7F2, 0 0 0 5px #C9A84C" }}
                >
                  ♡
                </div>
              </div>

              {/* Empty side for alignment */}
              <div className="hidden md:block flex-1 md:max-w-[45%]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

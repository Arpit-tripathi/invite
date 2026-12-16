"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navigation() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.ourStory, href: "#our-story" },
    { label: t.nav.theCouple, href: "#couple" },
    // { label: t.nav.fineArt, href: "#double-exposure" },
    { label: t.nav.family, href: "#family" },
    { label: t.nav.events, href: "#events" },
    { label: t.nav.venue, href: "#venue" },
    // { label: t.nav.gallery, href: "#gallery" },
    // { label: t.nav.rsvp, href: "#rsvp" },
  ];

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3.5"
        style={{
          background: "linear-gradient(to bottom, rgba(26,10,0,0.92), rgba(26,10,0,0.7))",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Logo / Names (unchanged across languages) */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#hero");
            }}
            className="font-couple-script text-[#E8C97A] text-2xl hover:text-[#C9A84C] transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>{weddingConfig.groom.firstName}</span>
            <span className="text-[#C9A84C] text-lg">&amp;</span>
            <span>{weddingConfig.bride.firstName}</span>
          </a>

          {/* Desktop links + Language Switcher */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNav(link.href)}
                className="font-sans text-[#FAF7F2]/85 text-xs uppercase tracking-[0.18em] hover:text-[#E8C97A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}

            <LanguageSwitcher />
          </div>

          {/* Mobile: Language Switcher + Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-[#E8C97A] p-2 cursor-pointer"
              aria-label={t.nav.toggleMenu}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-80 z-50 flex flex-col p-6 shadow-2xl"
            style={{
              background: "linear-gradient(180deg, #23120b 0%, #3d1421 100%)",
              borderLeft: "1px solid rgba(201,168,76,0.3)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <LanguageSwitcher compact />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t.nav.closeMenu}
                className="text-[#E8C97A] p-2 hover:bg-white/10 rounded-full cursor-pointer"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex flex-col items-center gap-1 text-center flex-1 overflow-y-auto">
              <Heart size={20} className="text-[#C9A84C] mb-3" fill="#C9A84C" />
              <p className="font-couple-script text-[#E8C97A] text-3xl mb-6">
                {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
              </p>

              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="w-full py-3 text-center font-sans text-[#FAF7F2]/85 text-xs uppercase tracking-[0.2em] hover:text-[#E8C97A] border-b border-white/5 cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}

              <button
                type="button"
                onClick={() => handleNav("#rsvp")}
                className="btn-gold mt-6 w-full py-3.5 font-sans text-xs uppercase tracking-[0.18em] text-[#3C2415] font-semibold rounded-xs cursor-pointer"
              >
                {t.nav.confirmAttendance}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu overlay backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

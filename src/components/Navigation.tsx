"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { weddingConfig } from "@/config/weddingData";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Navigation() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.theCouple, href: "#couple" },
    { label: t.nav.events, href: "#events" },
    { label: t.nav.venue, href: "#venue" },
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
        className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3"
        style={{
          background: "linear-gradient(to bottom, rgba(42,23,18,0.94), rgba(42,23,18,0.78))",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(231,201,122,0.22)",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <a href="#hero" onClick={(e) => { e.preventDefault(); handleNav("#hero"); }}
            className="font-couple-script text-[#F3DFAF] text-2xl hover:text-[#E7C97A] transition-colors flex items-center gap-1.5 shrink-0">
            <span>{weddingConfig.groom.firstName}</span>
            <span className="text-[#C49A45] text-lg">&amp;</span>
            <span>{weddingConfig.bride.firstName}</span>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button key={link.href} type="button" onClick={() => handleNav(link.href)}
                className="font-sans text-[#FFF8ED]/80 text-[11px] uppercase tracking-[0.18em] hover:text-[#F3DFAF] transition-colors cursor-pointer whitespace-nowrap">
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="text-[#F3DFAF] p-2 cursor-pointer" aria-label={t.nav.toggleMenu}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }} transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-80 z-50 flex flex-col p-6 shadow-2xl"
            style={{ background: "linear-gradient(180deg, #2A1712 0%, #4A1E28 100%)", borderLeft: "1px solid rgba(231,201,122,0.25)" }}>
            <div className="flex items-center justify-between mb-6">
              <button type="button" onClick={() => setMenuOpen(false)} aria-label={t.nav.closeMenu} className="text-[#F3DFAF] p-2 hover:bg-white/10 rounded-full cursor-pointer">
                <X size={22} />
              </button>
            </div>
            <div className="flex flex-col items-center gap-1 text-center flex-1 overflow-y-auto">
              <p className="font-couple-script text-[#F3DFAF] text-3xl mb-2">{weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}</p>
              <p className="font-hindi-serif text-[#E7C97A]/80 text-sm mb-6">॥ शुभ विवाह ॥</p>
              {navLinks.map((link, i) => (
                <motion.button key={link.href} type="button" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="w-full py-3 text-center font-sans text-[#FFF8ED]/85 text-[11px] uppercase tracking-[0.2em] hover:text-[#F3DFAF] border-b border-white/10 cursor-pointer">
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {menuOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/55 lg:hidden" onClick={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

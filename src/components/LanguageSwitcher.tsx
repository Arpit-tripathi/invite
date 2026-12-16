"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Languages } from "lucide-react";

export default function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { language, t, switchLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.switcher.ariaLabel}
      className={`inline-flex items-center rounded-full border border-[#C9A84C]/35 bg-black/35 backdrop-blur-md p-0.5 ${
        compact ? "text-[11px]" : "text-xs"
      }`}
    >
      <span className="hidden sm:inline-flex items-center pl-2 pr-1 text-[#C9A84C]/80">
        <Languages size={13} />
      </span>

      <button
        type="button"
        onClick={() => switchLanguage("hi")}
        aria-pressed={language === "hi"}
        className={`px-2.5 py-1 rounded-full font-hindi transition-all duration-200 cursor-pointer ${
          language === "hi"
            ? "bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] text-[#3C2415] font-semibold shadow-sm"
            : "text-[#FAF7F2]/80 hover:text-[#E8C97A]"
        }`}
      >
        {t.switcher.hindiLabel}
      </button>

      <button
        type="button"
        onClick={() => switchLanguage("en")}
        aria-pressed={language === "en"}
        className={`px-2.5 py-1 rounded-full font-sans transition-all duration-200 cursor-pointer ${
          language === "en"
            ? "bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] text-[#3C2415] font-semibold shadow-sm"
            : "text-[#FAF7F2]/80 hover:text-[#E8C97A]"
        }`}
      >
        {t.switcher.englishLabel}
      </button>
    </div>
  );
}

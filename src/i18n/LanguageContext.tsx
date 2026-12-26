"use client";

import React, { createContext, useContext, useEffect } from "react";
import { translations, type Language, type TranslationContent } from "./translations";

// The invitation is displayed in a single fixed language — no selector or opening prompt.
export const DEFAULT_LANGUAGE: Language = "en";

interface LanguageContextValue {
  language: Language;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = DEFAULT_LANGUAGE;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

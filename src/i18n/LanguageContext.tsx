"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { translations, type Language, type TranslationContent } from "./translations";

const STORAGE_KEY = "wedding_invitation_language";
export const AUTO_SELECT_TIMEOUT_MS = 5000;

interface LanguageContextValue {
  language: Language;
  t: TranslationContent;
  isHydrated: boolean;
  showLanguageScreen: boolean;
  selectLanguage: (lang: Language) => void;
  switchLanguage: (lang: Language) => void;
  reopenLanguageScreen: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Default language is Hindi ("hi") per specification
  const [language, setLanguage] = useState<Language>("hi");
  const [isHydrated, setIsHydrated] = useState(false);
  const [showLanguageScreen, setShowLanguageScreen] = useState(false);
  const hasSelectedRef = useRef(false);

  // Sync <html lang="..."> and document attribute whenever language changes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.lang = language;
  }, [language]);

  // Check localStorage on first client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") {
        hasSelectedRef.current = true;
        setLanguage(saved);
        setShowLanguageScreen(false);
      } else {
        setLanguage("hi");
        setShowLanguageScreen(true);
      }
    } catch {
      // If localStorage is unavailable (e.g. private mode restrictions), show selector
      setLanguage("hi");
      setShowLanguageScreen(true);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const persistLanguage = useCallback((lang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota / security errors gracefully
    }
  }, []);

  // Called from the initial LanguageSelection screen (either manually or after 5s timeout)
  const selectLanguage = useCallback(
    (lang: Language) => {
      hasSelectedRef.current = true;
      setLanguage(lang);
      persistLanguage(lang);
      setShowLanguageScreen(false);
    },
    [persistLanguage]
  );

  // Called from header LanguageSwitcher — updates instantly without reload or scroll reset
  const switchLanguage = useCallback(
    (lang: Language) => {
      hasSelectedRef.current = true;
      setLanguage(lang);
      persistLanguage(lang);
    },
    [persistLanguage]
  );

  const reopenLanguageScreen = useCallback(() => {
    hasSelectedRef.current = false;
    setShowLanguageScreen(true);
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        t: translations[language],
        isHydrated,
        showLanguageScreen,
        selectLanguage,
        switchLanguage,
        reopenLanguageScreen,
      }}
    >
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

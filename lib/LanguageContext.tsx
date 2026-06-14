"use client";

import { createContext, useContext, useEffect, useState } from "react";
import frTranslations from "@/lib/translations/fr.json";
import enTranslations from "@/lib/translations/en.json";

type Locale = "fr" | "en";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, defaultValue?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Locale, any> = {
  fr: frTranslations,
  en: enTranslations
};

/**
 * Get nested value from translation object
 * Example: getNestedValue(translations, "navbar.about") => "À propos"
 */
function getNestedValue(obj: any, path: string, defaultValue: string = ""): string {
  const keys = path.split(".");
  let current = obj;

  for (const key of keys) {
    if (current?.[key] === undefined) {
      return defaultValue || path;
    }
    current = current[key];
  }

  return current || defaultValue || path;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const savedLocale = localStorage.getItem("locale") as Locale | null;
    const browserLocale = navigator.language.split("-")[0];

    let detected: Locale = "fr";
    if (savedLocale && ["fr", "en"].includes(savedLocale)) {
      detected = savedLocale as Locale;
    } else if (["fr", "en"].includes(browserLocale)) {
      detected = browserLocale as Locale;
    }

    setLocaleState(detected);
    document.documentElement.lang = detected;
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("locale", newLocale);
    document.documentElement.lang = newLocale;
  };

  const t = (key: string, defaultValue?: string): string => {
    return getNestedValue(translations[locale], key, defaultValue);
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook to use translations
 * Usage: const { t, locale, setLocale } = useLanguage();
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

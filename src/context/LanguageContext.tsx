"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { en, Translations } from "@/locales/en";
import { hi } from "@/locales/hi";

export type Locale = "en" | "hi";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, defaultText?: string) => string;
  translations: Translations;
}

const dictionaries: Record<Locale, Translations> = {
  en,
  hi,
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "techglaz_locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedLocale = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (savedLocale && (savedLocale === "en" || savedLocale === "hi")) {
      setLocaleState(savedLocale);
      document.documentElement.lang = savedLocale;
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, newLocale);
      document.cookie = `${STORAGE_KEY}=${newLocale}; path=/; max-age=31536000`;
      document.documentElement.lang = newLocale;
    }
  };

  const t = (key: string, defaultText?: string): string => {
    const keys = key.split(".");
    
    // Resolve in selected dictionary
    let result: any = dictionaries[locale];
    for (const k of keys) {
      if (result && typeof result === "object" && k in result) {
        result = result[k];
      } else {
        result = undefined;
        break;
      }
    }

    if (typeof result === "string") {
      return result;
    }

    // Fallback to English dictionary if not found in current locale
    if (locale !== "en") {
      let fallbackResult: any = dictionaries.en;
      for (const k of keys) {
        if (fallbackResult && typeof fallbackResult === "object" && k in fallbackResult) {
          fallbackResult = fallbackResult[k];
        } else {
          fallbackResult = undefined;
          break;
        }
      }
      if (typeof fallbackResult === "string") {
        return fallbackResult;
      }
    }

    return defaultText || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t,
        translations: dictionaries[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

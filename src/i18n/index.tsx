import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { en } from "@/locales/en";
import { fr, type Dictionary } from "@/locales/fr";
import type { Locale } from "@/types";

const dictionaries = { fr, en };
const I18nContext = createContext<{ locale: Locale; t: Dictionary; setLocale: (locale: Locale) => void } | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");
  useEffect(() => {
    const stored = window.localStorage.getItem("secret-domaine-locale");
    if (stored === "fr" || stored === "en") setLocaleState(stored);
  }, []);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("secret-domaine-locale", next);
    document.documentElement.lang = next;
  };
  const value = useMemo(() => ({ locale, t: dictionaries[locale], setLocale }), [locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}

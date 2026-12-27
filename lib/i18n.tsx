"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  dictionary,
  PROJECT_SLUGS,
  type DictionaryCopy,
  type Lang,
  type ProjectEntry,
  type ProjectId,
} from "@/lib/i18n-data";

export { PROJECT_SLUGS, dictionary, type Lang, type ProjectEntry, type ProjectId };

type LanguageContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: DictionaryCopy;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "duta-lang";

const listeners = new Set<() => void>();

function getStoredLang(): Lang {
  if (typeof window === "undefined") return "id";
  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "id";
}

function getServerLang(): Lang {
  return "id";
}

function subscribeLang(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function storeLang(next: Lang) {
  window.localStorage.setItem(STORAGE_KEY, next);
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getStoredLang, getServerLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    storeLang(next);
  }

  function toggleLang() {
    storeLang(lang === "id" ? "en" : "id");
  }

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t: dictionary[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}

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
  type DictionaryCopy,
  type Lang,
  type ProjectEntry,
  type ProjectId,
} from "@/lib/i18n-data";

export { type Lang, type ProjectEntry, type ProjectId };

type LanguageContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: DictionaryCopy;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "duta-lang";

const listeners = new Set<() => void>();
let memoryLang: Lang | null = null;

function getStoredLang(): Lang {
  if (memoryLang !== null) return memoryLang;
  if (typeof window === "undefined") return "id";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "id";
  } catch {
    return "id";
  }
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
  memoryLang = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage unavailable (private mode or blocked); keep in-memory selection.
  }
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

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionary[lang] }}>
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

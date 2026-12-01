"use client";

import {
  DEFAULT_LOCALE,
  isLocale,
  translations,
  type Locale,
  type Translations,
} from "@/lib/i18n/translations";
import { useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "locale";
const listeners = new Set<() => void>();

function readStoredLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Fall back to default locale if storage is unavailable.
  }
  return DEFAULT_LOCALE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  function onStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function setLocale(next: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Still update the active tab when storage is unavailable.
  }
  document.documentElement.lang = next;
  listeners.forEach((listener) => listener());
}

export function useLanguage(): {
  locale: Locale;
  t: Translations;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
} {
  const locale = useSyncExternalStore(subscribe, readStoredLocale, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return {
    locale,
    t: translations[locale],
    setLocale,
    toggleLocale: () => setLocale(locale === "en" ? "ne" : "en"),
  };
}

"use client";

import { useSyncExternalStore } from "react";
import { readLocaleFromStorage, type Locale } from "@/i18n/locale-storage";

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("parrot-locale-change", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("parrot-locale-change", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getServerSnapshot(): Locale {
  return "en";
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, readLocaleFromStorage, getServerSnapshot);
}


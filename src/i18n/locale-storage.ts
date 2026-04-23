export type Locale = "en" | "fr";

export const LOCALE_STORAGE_KEY = "parrot_locale";

export function readLocaleFromStorage(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY) === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
}

export function writeLocaleToStorage(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event("parrot-locale-change"));
}


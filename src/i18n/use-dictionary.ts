"use client";

import { useMemo } from "react";
import { translate } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale-storage";
import { useLocale } from "@/i18n/use-locale";

export function useDictionary() {
  const locale = useLocale();
  return useMemo(() => (path: string) => translate(locale as Locale, path), [locale]);
}


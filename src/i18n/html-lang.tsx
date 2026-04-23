"use client";

import { useEffect } from "react";
import { useLocale } from "@/i18n/use-locale";

export function HtmlLang() {
  const locale = useLocale();
  useEffect(() => {
    document.documentElement.lang = locale === "fr" ? "fr" : "en";
  }, [locale]);
  return null;
}


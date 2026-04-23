"use client";

import { useEffect, useId, useRef, useState } from "react";
import { writeLocaleToStorage, type Locale } from "@/i18n/locale-storage";
import { useDictionary } from "@/i18n/use-dictionary";
import { useLocale } from "@/i18n/use-locale";

function FlagUk({ className, clipId }: { className?: string; clipId: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden>
      <clipPath id={clipId}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" clipPath={`url(#${clipId})`} />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath={`url(#${clipId})`} />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" clipPath={`url(#${clipId})`} />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" clipPath={`url(#${clipId})`} />
    </svg>
  );
}

function FlagFr({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={className} aria-hidden>
      <path fill="#002395" d="M0 0h1v2H0z" />
      <path fill="#fff" d="M1 0h1v2H1z" />
      <path fill="#ED2939" d="M2 0h1v2H2z" />
    </svg>
  );
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = useDictionary();
  const uid = useId().replace(/:/g, "");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  function choose(next: Locale) {
    writeLocaleToStorage(next);
    setOpen(false);
  }

  const code = locale === "fr" ? "FR" : "EN";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("lang.switch")}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-2.5 py-1.5 text-[12px] font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/10"
      >
        {locale === "fr" ? (
          <FlagFr className="size-4 rounded-[3px] ring-1 ring-white/15" />
        ) : (
          <FlagUk clipId={`uk-${uid}`} className="size-4 rounded-[3px] ring-1 ring-white/15" />
        )}
        <span className="hidden tabular-nums sm:inline">{code}</span>
        <svg viewBox="0 0 20 20" className="hidden size-3.5 text-white/70 sm:block" fill="currentColor" aria-hidden>
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.7a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 z-[60] mt-2 w-52 overflow-hidden rounded-xl border border-black/10 bg-white py-1 text-[var(--brand-primary)] shadow-xl ring-1 ring-black/5"
        >
          <button
            type="button"
            role="option"
            aria-selected={locale === "en"}
            onClick={() => choose("en")}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-semibold transition hover:bg-black/[0.04] ${
              locale === "en" ? "bg-black/[0.03]" : ""
            }`}
          >
            <FlagUk clipId={`uk-en-${uid}`} className="size-5 shrink-0 rounded-[3px] ring-1 ring-black/10" />
            <span className="flex-1">{t("lang.english")}</span>
          </button>
          <button
            type="button"
            role="option"
            aria-selected={locale === "fr"}
            onClick={() => choose("fr")}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-semibold transition hover:bg-black/[0.04] ${
              locale === "fr" ? "bg-black/[0.03]" : ""
            }`}
          >
            <FlagFr className="size-5 shrink-0 rounded-[3px] ring-1 ring-black/10" />
            <span className="flex-1">{t("lang.french")}</span>
          </button>
        </div>
      )}
    </div>
  );
}


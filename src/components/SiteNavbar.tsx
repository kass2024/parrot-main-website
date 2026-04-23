"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import { Container } from "./Container";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useDictionary } from "@/i18n/use-dictionary";

const nav = [
  { href: "/", t: "nav.home" },
  { href: "/about", label: "About visaconsultant" },
  { href: "/our-services", label: "Services" },
  { href: "/pay-now", label: "Pay Here" },
  { href: "/scholarship", t: "nav.scholarship" },
  { href: "/parthership-universities", label: "Parthership Universities" },
  { href: "/e-learning", t: "nav.elearning" },
  {
    href: "#",
    label: "Apply Now",
    children: [
      {
        href: "https://franklin.visaconsultantcanada.com/form.html",
        label: "Study At Franlin University",
        external: true,
      },
      {
        href: "https://franklin.visaconsultantcanada.co.ke/form.html",
        label: "Apply For Visa",
        external: true,
      },
    ],
  },
  { href: "/contact-us", label: "Contact Us" },
] as const;

export default function SiteNavbar() {
  const pathname = usePathname();
  const t = useDictionary();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = useMemo(
    () =>
      nav.map((item) => ({
        ...item,
        label: "t" in item ? (mounted ? t(item.t) : "…") : item.label,
        active: pathname === item.href || pathname.startsWith(item.href + "/"),
      })),
    [pathname, t, mounted]
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--brand-primary)]/95 shadow-[0_4px_32px_rgba(0,0,0,0.35)] backdrop-blur-md"
            : "bg-[var(--brand-primary)]"
        }`}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-secondary)] to-[var(--brand-accent)]" />

        <Container className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" prefetch={false} className="group flex shrink-0 items-center gap-3">
            <div className="flex h-10 items-center justify-center rounded-2xl bg-white/10 px-3 text-white ring-1 ring-white/20 transition-all duration-200 group-hover:bg-white/14">
              <img
                src="/assets/images/logo.png"
                alt="CanadaVisaConsultant logo"
                className="h-7 w-auto"
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-[13px] font-bold leading-tight text-white">
                Parrot Canada Visa
              </div>
              <div className="text-[10px] font-medium text-white/45">
                Consultant
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {items.map((item) => {
              const hasChildren = "children" in item && Array.isArray(item.children);
              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                      item.active
                        ? "bg-white/14 text-white"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {item.active && (
                      <span className="absolute -bottom-[1px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[var(--brand-accent)]" />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDesktopOpen(item.label)}
                  onMouseLeave={() => setDesktopOpen((cur) => (cur === item.label ? null : cur))}
                >
                  <button
                    type="button"
                    className="relative rounded-full px-4 py-2 text-[13px] font-semibold text-white/65 transition-all duration-200 hover:bg-white/10 hover:text-white"
                    aria-haspopup="menu"
                    aria-expanded={desktopOpen === item.label}
                    onClick={() => setDesktopOpen((cur) => (cur === item.label ? null : item.label))}
                  >
                    {item.label} <span className="ml-1 text-white/50">+</span>
                  </button>
                  {desktopOpen === item.label && (
                    <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[var(--brand-primary)] shadow-2xl">
                      {item.children.map((c) =>
                        c.external ? (
                          <a
                            key={c.href}
                            href={c.href}
                            target="_blank"
                            rel="noreferrer"
                            className="block px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white transition"
                          >
                            {c.label}
                          </a>
                        ) : (
                          <Link
                            key={c.href}
                            href={c.href}
                            prefetch={false}
                            className="block px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white transition"
                          >
                            {c.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher className="block" />
            <Link
              href="/admin/login"
              prefetch={false}
              className="hidden rounded-full px-3 py-2 text-[13px] font-semibold text-white/55 transition-all hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              {t("nav.admin")}
            </Link>

            <Link
              href="/contact"
              prefetch={false}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--brand-accent)] px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-[var(--brand-accent)]/30 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[var(--brand-accent)]/40"
            >
              {t("nav.book")}
            </Link>

            <button
              type="button"
              aria-label={open ? t("nav.close_menu") : t("nav.open_menu")}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative flex size-10 flex-col items-center justify-center gap-[5px] rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/18"
            >
              <span
                className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </Container>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
          aria-hidden
        />

        <div
          className={`absolute right-0 top-0 h-full w-[min(85vw,360px)] bg-[var(--brand-primary)] shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 items-center justify-center rounded-xl bg-white/10 px-2.5 text-white ring-1 ring-white/20">
                <img
                  src="/assets/images/logo.png"
                  alt="CanadaVisaConsultant logo"
                  className="h-6 w-auto"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-white">
                  Parrot Canada Visa
                </div>
                <div className="text-[10px] text-white/40">Consultant</div>
              </div>
            </div>
            <button
              type="button"
              aria-label={t("nav.close_menu")}
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white/70 hover:bg-white/18 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
            {items.map((item, i) => {
              const hasChildren = "children" in item && Array.isArray(item.children);
              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    onClick={() => setOpen(false)}
                    style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                      item.active
                        ? "bg-white/14 text-white"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        item.active ? "bg-[var(--brand-accent)]" : "bg-white/20"
                      }`}
                    />
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="rounded-2xl bg-white/6 ring-1 ring-white/10 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-white/80">
                    <div className="flex items-center gap-3">
                      <span className="size-1.5 rounded-full bg-white/20" />
                      {item.label}
                    </div>
                    <span className="text-white/45">+</span>
                  </div>
                  <div className="border-t border-white/10">
                    {item.children.map((c) =>
                      c.external ? (
                        <a
                          key={c.href}
                          href={c.href}
                          target="_blank"
                          rel="noreferrer"
                          className="block px-4 py-3 text-sm font-semibold text-white/65 hover:bg-white/10 hover:text-white transition"
                        >
                          {c.label}
                        </a>
                      ) : (
                        <Link
                          key={c.href}
                          href={c.href}
                          prefetch={false}
                          onClick={() => setOpen(false)}
                          className="block px-4 py-3 text-sm font-semibold text-white/65 hover:bg-white/10 hover:text-white transition"
                        >
                          {c.label}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-5 space-y-3">
            <Link
              href="/admin/login"
              prefetch={false}
              className="flex items-center justify-center rounded-2xl bg-white/8 px-4 py-3 text-sm font-semibold text-white/70 ring-1 ring-white/12 hover:bg-white/15 hover:text-white transition-all"
            >
              {t("nav.staff_login")}
            </Link>
            <Link
              href="/contact"
              prefetch={false}
              className="flex items-center justify-center rounded-2xl bg-[var(--brand-accent)] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-[var(--brand-accent)]/30 hover:brightness-110 transition-all"
            >
              {t("nav.book")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}


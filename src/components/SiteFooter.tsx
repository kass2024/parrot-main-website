"use client";

import Link from "next/link";
import { Container } from "./Container";

const socialLinks: Array<{ href: string; label: string }> = [
  { href: "https://www.facebook.com/", label: "Facebook" },
  { href: "https://twitter.com/", label: "Twitter" },
  { href: "https://www.instagram.com/", label: "Instagram" },
  { href: "https://www.youtube.com/", label: "YouTube" },
];

export function SiteFooter() {
  const navGroups = [
    {
      heading: "Company",
      links: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About visaconsultant" },
        { href: "/Our_services", label: "Services" },
        { href: "/Contact_us", label: "Contact Us" },
      ],
    },
    {
      heading: "Sitemap",
      links: [
        { href: "/Scholarship", label: "Scholarship" },
        { href: "/Parthership_Universities", label: "Parthership Universities" },
        { href: "/E_Learning", label: "E‑Learning" },
        { href: "/Visa_application", label: "Visa application" },
      ],
    },
    {
      heading: "Support",
      links: [
        { href: "/Contact_us", label: "Book appointment" },
        { href: "/admin/login", label: "Admin login" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[var(--brand-primary)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 size-[500px] rounded-full bg-[var(--brand-secondary)]/25 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 right-0 size-[400px] rounded-full bg-[var(--brand-accent)]/15 blur-[80px]"
      />

      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-secondary)] to-[var(--brand-accent)]" />

      <Container className="relative py-12 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 items-center justify-center rounded-2xl bg-white/10 px-3 text-white ring-1 ring-white/20 backdrop-blur">
                <img
                  src="/assets/images/logo.png"
                  alt="CanadaVisaConsultant logo"
                  className="h-8 w-auto"
                />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight text-white">
                  Parrot Canada Visa
                </div>
                <div className="text-[11px] font-medium text-white/50">
                  Consultant
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-xs text-sm leading-[1.75] text-white/65">
              Feel free to reach out to us. We're here to assist you with study abroad and visa applications.
            </p>

            <div className="mt-7 space-y-2">
              {[
                { icon: "✉", text: "infos@visaconsultantcanada.com" },
                { icon: "📍", text: "Nduba, Gasabo, Umujyi wa Kigali, RWANDA" },
                { icon: "☎", text: "+1 (431) 302-0226" },
              ].map((c) => (
                <div key={c.text} className="flex items-center gap-2.5 text-xs text-white/55">
                  <span className="text-[var(--brand-accent)]">{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
                Follow
              </p>
              <div className="mt-3 flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-white/8 px-4 text-[12px] font-semibold text-white/70 ring-1 ring-white/12 transition-all duration-200 hover:bg-[var(--brand-accent)] hover:text-white hover:ring-[var(--brand-accent)] hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            {navGroups.map((group) => (
              <div key={group.heading}>
                <h3 className="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-[var(--brand-accent)]">
                  {group.heading}
                </h3>
                <ul className="space-y-3">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        prefetch={false}
                        className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors duration-150 hover:text-white"
                      >
                        <span className="size-1 shrink-0 rounded-full bg-[var(--brand-accent)]/0 transition-all group-hover:bg-[var(--brand-accent)]" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl bg-white/6 ring-1 ring-white/10">
          <div className="flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--brand-accent)]">
                Ready?
              </p>
              <p className="mt-1 text-base font-bold text-white">
                Book your consultation and get a clear plan.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/Contact_us"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full bg-[var(--brand-accent)] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:brightness-110"
              >
                Contact us
              </Link>
              <Link
                href="/Our_services"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-2.5 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/18"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-8 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Parrot Canada Visa Consultant. All rights reserved.</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" prefetch={false} className="transition-colors hover:text-white/70">
              Privacy
            </Link>
            <Link href="/terms" prefetch={false} className="transition-colors hover:text-white/70">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}


"use client";

import Link from "next/link";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

export function AdminDashboardShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { user, logout } = useAdminAuth();

  return (
    <div className="min-h-dvh bg-[var(--brand-primary)] text-white">
      <div className="h-[3px] w-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-secondary)] to-[var(--brand-accent)]" />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-black uppercase tracking-[0.22em] text-white/40">
              Admin
            </div>
            <div className="mt-1 text-2xl font-black">{title}</div>
            <div className="mt-1 text-sm text-white/60">
              Signed in as {user?.email ?? "—"}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              prefetch={false}
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white/16"
            >
              View site
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="rounded-full bg-[var(--brand-accent)] px-4 py-2 text-sm font-black text-white transition hover:brightness-110"
            >
              Logout
            </button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="space-y-2">
              {[
                { href: "/admin", label: "Dashboard" },
                { href: "/admin/site-content", label: "Site content" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  prefetch={false}
                  className="flex items-center justify-between rounded-2xl bg-white/6 px-4 py-3 text-sm font-bold text-white/75 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                >
                  {l.label}
                  <span className="text-white/35">→</span>
                </Link>
              ))}
            </nav>
          </aside>

          <section className="lg:col-span-9">
            <div className="rounded-3xl bg-white/6 p-6 ring-1 ring-white/10">
              {children}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}


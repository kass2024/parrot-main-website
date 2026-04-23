"use client";

import type { ReactNode } from "react";
import SiteNavbar from "@/components/SiteNavbar";
import { SiteFooter } from "@/components/SiteFooter";

export function MarketingChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNavbar />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}


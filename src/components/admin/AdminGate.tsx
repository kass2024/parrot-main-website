"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const { ready, token } = useAdminAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!ready) return;
    if (!token && pathname !== "/admin/login") {
      router.replace("/admin/login");
    }
  }, [ready, token, router, pathname]);

  if (!ready) return null;
  if (!token && pathname !== "/admin/login") return null;
  return <>{children}</>;
}


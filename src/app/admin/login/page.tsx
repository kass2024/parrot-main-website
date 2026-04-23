"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { ready, token, login, loading: authLoading, error: authError } = useAdminAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const canSubmit = useMemo(
    () => username.trim().length > 2 && password.length >= 1,
    [username, password]
  );

  if (ready && token) {
    router.replace("/admin");
  }

  return (
    <div className="min-h-dvh bg-[var(--brand-primary)] text-white">
      <div className="h-[3px] w-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-secondary)] to-[var(--brand-accent)]" />
      <div className="mx-auto flex w-full max-w-md flex-col px-4 py-12">
        <div className="rounded-3xl bg-white/6 p-8 ring-1 ring-white/10">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-base font-black text-white ring-1 ring-white/20">
              PC
            </div>
            <div>
              <div className="text-sm font-black">Admin login</div>
              <div className="text-xs text-white/50">Parrot Canada Visa Consultant</div>
            </div>
          </div>

          <div className="mt-7 space-y-3">
            <div className="relative">
              <input
                className="input-admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username or Email"
                type="text"
                autoComplete="username"
              />
            </div>
            <div className="relative">
              <input
                className="input-admin pr-12"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29-3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="mr-2 rounded border-white/20 bg-white/10 text-white focus:ring-white/50"
              />
              <label htmlFor="remember" className="text-sm text-white/70">
                Remember me for 30 days
              </label>
            </div>

            {authError && (
              <div className="rounded-2xl bg-red-500/15 px-4 py-3 text-sm text-red-100 ring-1 ring-red-500/25">
                {authError}
              </div>
            )}
            
            <button
              type="button"
              disabled={!canSubmit || authLoading}
              onClick={async () => {
                try {
                  await login(username, password, remember);
                  router.replace("/admin");
                } catch (e) {
                  console.error('Login error:', e);
                }
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-2xl bg-[var(--brand-accent)] px-6 py-3 text-sm font-black text-white shadow-lg shadow-[var(--brand-accent)]/25 transition enabled:hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {authLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </button>

            <div className="flex justify-between">
              <a href="/admin/forgot-password" className="text-xs text-white/45 hover:text-white/70 transition-colors">
                Forgot password?
              </a>
              <a href="/" className="text-xs text-white/45 hover:text-white/70 transition-colors">
                Back to site
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


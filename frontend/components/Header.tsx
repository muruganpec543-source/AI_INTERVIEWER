"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { LandingIcon } from "@/components/LandingIcon";
import { clearAuthSession, getAuthSession } from "@/lib/auth";
import type { AccountResponse } from "@/types/auth";

export function Header() {
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState<AccountResponse | null>(null);
  const links = [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Features", href: "/#features" },
    { label: "Why AI Interviewer", href: "/#why-ai-interviewer" },
    { label: "FAQ", href: "/#faq" },
  ];

  useEffect(() => {
    const syncAuth = () => setAccount(getAuthSession()?.account || null);
    syncAuth();
    window.addEventListener("auth-change", syncAuth);
    return () => window.removeEventListener("auth-change", syncAuth);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="AI Interviewer home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white">
            <LandingIcon name="briefcase" className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-bold tracking-tight text-[#0F172A]">AI Interviewer</span>
            <span className="block text-[10px] font-medium text-[#64748B]">AI-Powered Interview Practice</span>
          </span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm font-medium text-[#475569] transition hover:text-[#2563EB]">
              {link.label}
            </Link>
          ))}
          {account ? (
            <>
              <Link
                href="/setup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Dashboard <LandingIcon name="arrow" className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={clearAuthSession}
                className="text-sm font-semibold text-[#475569] hover:text-[#2563EB]"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login?next=/setup" className="text-sm font-semibold text-[#475569] hover:text-[#2563EB]">
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Sign up <LandingIcon name="arrow" className="h-4 w-4" />
              </Link>
            </>
          )}
        </nav>
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F172A] lg:hidden"
        >
          <LandingIcon name={open ? "x" : "menu"} className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-[#E2E8F0] bg-white px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] hover:bg-[#EFF6FF]">
                {link.label}
              </Link>
            ))}
            {account ? (
              <>
                <Link
                  href="/setup"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white"
                >
                  Dashboard <LandingIcon name="arrow" className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    clearAuthSession();
                    setOpen(false);
                  }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#475569]"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login?next=/setup" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#475569]">
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white"
                >
                  Sign up <LandingIcon name="arrow" className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

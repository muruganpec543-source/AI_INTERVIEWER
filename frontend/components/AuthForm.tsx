"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { DemoButton } from "@/components/DemoButton";
import { LandingIcon } from "@/components/LandingIcon";
import { api } from "@/lib/api";
import { getAuthSession, setAuthSession } from "@/lib/auth";

interface AuthFormProps {
  mode: "login" | "signup";
}

function safeNext(value: string | null): string {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/setup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (getAuthSession()) router.replace(next);
  }, [next, router]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const response =
        mode === "signup"
          ? await api.register(name, email, password)
          : await api.login(email, password);
      setAuthSession(response);
      router.push(next);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  const signup = mode === "signup";

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F8FAFC] px-5 py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_70px_-35px_rgba(15,23,42,0.35)] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="hidden bg-[#0F172A] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]">
              <LandingIcon name="briefcase" className="h-6 w-6" />
            </span>
            <h1 className="mt-8 text-3xl font-bold leading-tight">
              {signup ? "Build confidence before your next interview." : "Welcome back to your interview practice."}
            </h1>
            <p className="mt-4 leading-7 text-white/65">
              Create an account to save your interview setup and return to your practice journey.
            </p>
          </div>
          <div className="space-y-4 text-sm text-white/75">
            {["Resume-aware interview practice", "Structured answer feedback", "Personalized project recommendations"].map((item) => (
              <p key={item} className="flex items-center gap-3">
                <LandingIcon name="check" className="h-4 w-4 text-[#93C5FD]" />
                {item}
              </p>
            ))}
          </div>
        </section>

        <section className="p-6 md:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
            {signup ? "CREATE YOUR ACCOUNT" : "WELCOME BACK"}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#0F172A]">
            {signup ? "Start your interview journey" : "Log in to AI Interviewer"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#64748B]">
            {signup ? "Use your email and a secure password to create your account." : "Enter your account details to continue."}
          </p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            {signup && (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#334155]">Full name</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] px-4 py-3 outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                  placeholder="Your full name"
                />
              </label>
            )}
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#334155]">Email address</span>
              <input
                type="email"
                required
                maxLength={255}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-4 py-3 outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                placeholder="you@example.com"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#334155]">Password</span>
              <input
                type="password"
                required
                minLength={signup ? 8 : 1}
                maxLength={128}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-4 py-3 outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                placeholder={signup ? "At least 8 characters" : "Your password"}
              />
            </label>
            {signup && (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#334155]">Confirm password</span>
                <input
                  type="password"
                  required
                  minLength={8}
                  maxLength={128}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] px-4 py-3 outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                  placeholder="Repeat your password"
                />
              </label>
            )}
            {error && <p role="alert" className="rounded-lg bg-[#FEF2F2] p-3 text-sm text-[#B91C1C]">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3.5 font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
            >
              {loading ? "Please wait..." : signup ? "Create Account" : "Log In"}
              {!loading && <LandingIcon name="arrow" className="h-4 w-4" />}
            </button>
          </form>

          {!signup && (
            <div className="mt-5">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
                <span className="h-px flex-1 bg-[#E2E8F0]" />
                or
                <span className="h-px flex-1 bg-[#E2E8F0]" />
              </div>
              <DemoButton className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3.5 font-semibold text-[#0F172A] transition hover:border-[#93C5FD] hover:bg-[#EFF6FF] disabled:opacity-60" />
            </div>
          )}

          <p className="mt-6 text-center text-sm text-[#64748B]">
            {signup ? "Already have an account?" : "New to AI Interviewer?"}{" "}
            <Link
              href={signup ? "/login" : "/signup"}
              className="font-semibold text-[#2563EB] hover:underline"
            >
              {signup ? "Log in" : "Create an account"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

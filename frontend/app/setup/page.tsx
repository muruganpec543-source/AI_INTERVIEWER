"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { FormField } from "@/components/FormField";
import { LoadingState } from "@/components/LoadingState";
import { StepProgress } from "@/components/StepProgress";
import { api } from "@/lib/api";
import { updateSession } from "@/lib/session";

export default function SetupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const candidate = await api.createCandidate(name, role);
      updateSession({ candidateId: candidate.id });
      router.push("/resume");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save details");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <StepProgress current={1} labels={["Details", "Resume", "Review", "Interview"]} />
      <section className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm md:p-10">
        <h1 className="text-3xl font-black">Tell us about your target role</h1>
        <p className="mt-3 text-ink/65">We use this to personalise your questions.</p>
        <form onSubmit={submit} className="mt-8 space-y-6">
          <FormField label="Your name" name="name" value={name} onChange={setName} placeholder="Ada Lovelace" minLength={2} maxLength={80} />
          <FormField label="Target job role" name="role" value={role} onChange={setRole} placeholder="Software Engineer" minLength={2} maxLength={120} />
          {error && <ErrorState message={error} />}
          {loading ? (
            <LoadingState label="Saving details..." />
          ) : (
            <button type="submit" className="rounded-xl bg-coral px-6 py-3 font-bold text-ink">
              Continue to resume
            </button>
          )}
        </form>
      </section>
    </main>
  );
}

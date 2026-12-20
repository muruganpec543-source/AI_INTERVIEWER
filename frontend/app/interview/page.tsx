"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { StepProgress } from "@/components/StepProgress";
import { api } from "@/lib/api";
import { getSession, updateSession } from "@/lib/session";
import type { InterviewMode } from "@/types/api";

export default function InterviewSetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session.candidateId || !session.resumeId) router.replace("/resume");
    else setSessionReady(true);
  }, [router]);

  async function selectMode(mode: InterviewMode) {
    const session = getSession();
    setLoading(true);
    setError("");
    try {
      const interview = await api.createInterview({
        candidate_id: session.candidateId!,
        resume_id: session.resumeId!,
        mode,
      });
      updateSession({ interviewId: interview.id, mode });
      router.push(`/interview/room?interviewId=${interview.id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not create interview");
    } finally {
      setLoading(false);
    }
  }

  if (!sessionReady) return <main className="mx-auto max-w-3xl px-5 py-12"><LoadingState /></main>;

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <StepProgress current={4} labels={["Details", "Resume", "Review", "Interview"]} />
      <h1 className="text-3xl font-black">Choose your interview mode</h1>
      <p className="mt-3 text-ink/65">Both modes use the same resume-aware questions and scoring rubric.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <button
          type="button"
          disabled={loading}
          onClick={() => selectMode("text")}
          className="rounded-2xl border border-ink/10 bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:border-coral"
        >
          <span className="text-2xl font-black">Text interview</span>
          <span className="mt-3 block text-ink/65">7 questions · about 10–15 minutes · no device permission</span>
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => selectMode("video")}
          className="rounded-2xl border border-ink/10 bg-ink p-7 text-left text-white shadow-sm transition hover:-translate-y-1 hover:border-coral"
        >
          <span className="text-2xl font-black">Video interview</span>
          <span className="mt-3 block text-white/65">Avatar session · camera/microphone requested only here · text fallback available</span>
        </button>
      </div>
      {loading && <div className="mt-6"><LoadingState label="Preparing interview..." /></div>}
      {error && <div className="mt-6"><ErrorState message={error} /></div>}
    </main>
  );
}

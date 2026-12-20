"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { StepProgress } from "@/components/StepProgress";
import { api } from "@/lib/api";
import { getSession } from "@/lib/session";
import type { ResumeResponse } from "@/types/api";

export default function ResumeReviewPage() {
  const router = useRouter();
  const [resume, setResume] = useState<ResumeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const resumeId = getSession().resumeId;
      if (!resumeId) {
        router.replace("/resume");
        return;
      }
      let response = await api.getResume(resumeId);
      if (!response.analysis) response = await api.analyzeResume(resumeId);
      setResume(response);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load resume summary");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <StepProgress current={3} labels={["Details", "Resume", "Review", "Interview"]} />
      {loading && <LoadingState label="Reading resume summary..." />}
      {error && <ErrorState message={error} onRetry={load} />}
      {resume?.analysis && (
        <section className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm md:p-10">
          <h1 className="text-3xl font-black">Review extracted resume details</h1>
          <p className="mt-3 text-ink/65">Confirm these details before starting. Missing facts remain unknown.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article>
              <h2 className="font-bold">Skills</h2>
              <p className="mt-2 text-ink/70">{resume.analysis.skills.join(", ") || "No skills extracted"}</p>
            </article>
            <article>
              <h2 className="font-bold">Technologies</h2>
              <p className="mt-2 text-ink/70">{resume.analysis.technologies.join(", ") || "No technologies extracted"}</p>
            </article>
            <article>
              <h2 className="font-bold">Projects</h2>
              <p className="mt-2 text-ink/70">
                {resume.analysis.projects.length
                  ? resume.analysis.projects.map((item) => String(item.name || item.title || "Project")).join(", ")
                  : "No projects extracted"}
              </p>
            </article>
            <article>
              <h2 className="font-bold">Experience</h2>
              <p className="mt-2 text-ink/70">
                {resume.analysis.experience.length
                  ? resume.analysis.experience.map((item) => String(item.role || item.title || "Role")).join(", ")
                  : "No experience extracted"}
              </p>
            </article>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/interview" className="rounded-xl bg-coral px-6 py-3 font-bold text-ink">
              Continue to interview setup
            </Link>
            <Link href="/resume" className="px-4 py-3 font-semibold underline">
              Replace resume
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}

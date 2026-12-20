"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { ScoreCard } from "@/components/ScoreCard";
import { api } from "@/lib/api";
import { labelify } from "@/lib/utils";
import type { ReportResponse } from "@/types/api";

export default function ResultsPage() {
  const params = useParams<{ id: string }>();
  const [report, setReport] = useState<ReportResponse | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      setReport(await api.getReport(params.id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load report");
    }
  }, [params.id]);

  useEffect(() => {
    load();
  }, [load]);

  if (error) return <main className="mx-auto max-w-4xl px-5 py-12"><ErrorState message={error} onRetry={load} /></main>;
  if (!report) return <main className="mx-auto max-w-4xl px-5 py-12"><LoadingState label="Loading report..." /></main>;

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <section className="rounded-3xl bg-ink p-8 text-white md:p-12">
        <p className="text-sm font-bold uppercase tracking-widest text-mint">Practice report</p>
        <div className="mt-5 flex items-end gap-4">
          <span className="text-7xl font-black">{Math.round(report.overall_score)}</span>
          <span className="pb-2 text-xl text-white/60">out of 100</span>
        </div>
        <p className="mt-5 max-w-2xl text-white/70">
          This is an AI-generated practice estimate. It is not a hiring decision and may be imperfect.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-black">Category scores</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {Object.entries(report.category_scores).map(([key, score]) => (
            <ScoreCard key={key} label={key} score={score} />
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl bg-mint p-6">
          <h2 className="text-xl font-black">Strengths</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">{report.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="rounded-2xl bg-coral/15 p-6">
          <h2 className="text-xl font-black">Areas to improve</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">{report.improvements.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-black">Answer-by-answer feedback</h2>
        <div className="mt-5 space-y-5">
          {report.detailed_feedback.map((item) => (
            <article key={item.question_id} className="rounded-2xl border border-ink/10 bg-white p-6">
              <div className="flex justify-between gap-4">
                <h3 className="font-bold">{item.question_number}. {item.question_text}</h3>
                <span className="font-black">{Math.round(item.score)}</span>
              </div>
              <p className="mt-4 text-ink/70">{item.feedback}</p>
              {item.evidence.length > 0 && <p className="mt-3 text-sm"><strong>Evidence:</strong> {item.evidence.join("; ")}</p>}
              <p className="mt-3 text-sm"><strong>Suggested structure:</strong> {item.suggested_structure}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-ink/10 bg-white p-6">
        <h2 className="text-xl font-black">Practice next</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          {report.recommendations.map((item) => <li key={item}>{labelify(item)}</li>)}
        </ul>
      </section>

      <div className="mt-10 flex gap-4">
        <Link href="/interview" className="rounded-xl bg-coral px-6 py-3 font-bold text-ink">Start a new interview</Link>
        <Link href="/" className="px-5 py-3 font-semibold underline">Return home</Link>
      </div>
    </main>
  );
}

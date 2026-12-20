"use client";

import { useEffect, useState } from "react";

import type { Question } from "@/types/api";

interface QuestionPanelProps {
  question: Question;
  progress: string;
  submitting: boolean;
  onSubmit: (answer: string) => void;
  initialAnswer?: string;
}

export function QuestionPanel({ question, progress, submitting, onSubmit, initialAnswer = "" }: QuestionPanelProps) {
  const [answer, setAnswer] = useState(initialAnswer);
  useEffect(() => setAnswer(initialAnswer), [initialAnswer]);
  return (
    <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-8">
      <div className="mb-6 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-ink/50">
        <span>{question.competency}</span>
        <span>{progress}</span>
      </div>
      <h1 className="text-2xl font-bold leading-snug text-ink md:text-3xl">{question.question_text}</h1>
      <label htmlFor="answer" className="mt-8 block">
        <span className="mb-2 block text-sm font-semibold">Your answer</span>
        <textarea
          id="answer"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          rows={8}
          maxLength={12000}
          placeholder="Structure your answer with context, action, and result..."
          className="w-full resize-y rounded-xl border border-ink/20 p-4 outline-none focus:border-coral focus:ring-4 focus:ring-coral/15"
        />
      </label>
      <button
        type="button"
        disabled={submitting || answer.trim().length === 0}
        onClick={() => onSubmit(answer.trim())}
        className="mt-5 rounded-xl bg-ink px-6 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        {submitting ? "Saving answer..." : "Submit answer"}
      </button>
    </section>
  );
}

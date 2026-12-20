"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { QuestionPanel } from "@/components/QuestionPanel";
import { VideoPanel } from "@/components/VideoPanel";
import { useInterview } from "@/hooks/useInterview";
import { getSession } from "@/lib/session";

export default function InterviewRoomPage() {
  const router = useRouter();
  const [interviewId, setInterviewId] = useState("");
  const [transcript, setTranscript] = useState("");
  const interview = useInterview(interviewId);
  const { start, finish, complete, report } = interview;

  useEffect(() => {
    const queryId = new URLSearchParams(window.location.search).get("interviewId");
    const id = queryId || getSession().interviewId || "";
    setInterviewId(id);
  }, []);

  useEffect(() => {
    if (interviewId) start();
  }, [interviewId, start]);

  useEffect(() => {
    if (complete && !report) {
      finish().then((createdReport) => {
        if (createdReport) router.push(`/results/${createdReport.interview_id}`);
      });
    }
  }, [complete, report, finish, router]);

  useEffect(() => {
    function warnBeforeLeaving(event: BeforeUnloadEvent) {
      if (!complete) {
        event.preventDefault();
        event.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [complete]);

  if (!interviewId) return <main className="mx-auto max-w-4xl px-5 py-12"><LoadingState /></main>;
  if (interview.error) return <main className="mx-auto max-w-4xl px-5 py-12"><ErrorState message={interview.error} onRetry={start} /></main>;

  const mode = getSession().mode || "text";

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-bold uppercase tracking-widest text-ink/50">{mode} interview</p>
        <button
          type="button"
          onClick={() => finish().then((createdReport) => createdReport && router.push(`/results/${createdReport.interview_id}`))}
          className="text-sm font-semibold underline"
        >
          End interview
        </button>
      </div>
      {mode === "video" && (
        <div className="mb-6">
          <VideoPanel
            interviewId={interviewId}
            onEnd={() =>
              finish().then((createdReport) => {
                if (createdReport) router.push(`/results/${createdReport.interview_id}`);
              })
            }
            onTranscript={setTranscript}
          />
        </div>
      )}
      {interview.loading && !interview.question && <LoadingState label="Preparing your first question..." />}
      {interview.question && (
        <QuestionPanel
          key={interview.question.question_id}
          question={interview.question}
          progress={interview.progress}
          submitting={interview.loading}
          initialAnswer={transcript}
          onSubmit={interview.submit}
        />
      )}
    </main>
  );
}

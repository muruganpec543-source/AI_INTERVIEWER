"use client";

import { useCallback, useState } from "react";

import { api } from "@/lib/api";
import type { AnswerResponse, Question, ReportResponse } from "@/types/api";

export function useInterview(interviewId: string) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [progress, setProgress] = useState("Preparing...");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [report, setReport] = useState<ReportResponse | null>(null);

  const start = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.startInterview(interviewId);
      setQuestion(response.question);
      setProgress(response.progress);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not start the interview");
    } finally {
      setLoading(false);
    }
  }, [interviewId]);

  const submit = useCallback(
    async (answerText: string) => {
      if (!question) return;
      setLoading(true);
      setError("");
      try {
        const response: AnswerResponse = await api.submitAnswer(
          interviewId,
          question.question_id,
          answerText,
        );
        setQuestion(response.next_question);
        setProgress(response.progress);
        setComplete(response.is_complete);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Could not save your answer");
      } finally {
        setLoading(false);
      }
    },
    [interviewId, question],
  );

  const finish = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.completeInterview(interviewId);
      setReport(response);
      setComplete(true);
      return response;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Evaluation failed");
      return null;
    } finally {
      setLoading(false);
    }
  }, [interviewId]);

  return { question, progress, loading, error, complete, report, start, submit, finish };
}

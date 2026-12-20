import type {
  AnswerResponse,
  CandidateResponse,
  InterviewResponse,
  ReportResponse,
  ResumeResponse,
  StartResponse,
  VideoSessionResponse,
} from "@/types/api";
import type { AuthResponse, DemoSessionResponse } from "@/types/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
  ) {
    super(message);
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  const body = (await response.json().catch(() => null)) as
    | T
    | { error?: { code?: string; message?: string } }
    | null;
  if (!response.ok) {
    const error =
      body && typeof body === "object" && "error" in body
        ? (body as { error?: { code?: string; message?: string } }).error
        : undefined;
    throw new ApiError(
      error?.message || "The request could not be completed",
      response.status,
      error?.code || "request_failed",
    );
  }
  return body as T;
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseResponse<T>(response);
}

export async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  return parseResponse<T>(response);
}

export async function uploadResume(candidateId: string, file: File): Promise<{ resume_id: string }> {
  const form = new FormData();
  form.append("file", file);
  const response = await fetch(`${API_BASE}/resumes/upload?candidate_id=${candidateId}`, {
    method: "POST",
    body: form,
  });
  return parseResponse(response);
}

export const api = {
  register(name: string, email: string, password: string) {
    return postJson<AuthResponse>("/auth/register", { name, email, password });
  },
  login(email: string, password: string) {
    return postJson<AuthResponse>("/auth/login", { email, password });
  },
  createDemoSession() {
    return postJson<DemoSessionResponse>("/auth/demo", {});
  },
  createCandidate(name: string, targetRole: string) {
    return postJson<CandidateResponse>("/candidates", {
      name,
      target_role: targetRole,
    });
  },
  uploadResume,
  getResume(resumeId: string) {
    return getJson<ResumeResponse>(`/resumes/${resumeId}`);
  },
  analyzeResume(resumeId: string) {
    return postJson<ResumeResponse>(`/resumes/${resumeId}/analyze`, {});
  },
  createInterview(payload: {
    candidate_id: string;
    resume_id: string;
    mode: "text" | "video";
  }) {
    return postJson<InterviewResponse>("/interviews", {
      ...payload,
      interview_type: "mixed",
      difficulty: "intermediate",
      question_count: 7,
    });
  },
  startInterview(interviewId: string) {
    return postJson<StartResponse>(`/interviews/${interviewId}/start`, {});
  },
  submitAnswer(interviewId: string, questionId: string, answerText: string) {
    return postJson<AnswerResponse>(`/interviews/${interviewId}/answers`, {
      question_id: questionId,
      answer_text: answerText,
    });
  },
  completeInterview(interviewId: string) {
    return postJson<ReportResponse>(`/interviews/${interviewId}/complete`, {});
  },
  getReport(interviewId: string) {
    return getJson<ReportResponse>(`/interviews/${interviewId}/report`);
  },
  createVideoSession(interviewId: string) {
    return postJson<VideoSessionResponse>("/video/sessions", { interview_id: interviewId });
  },
};

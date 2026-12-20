export interface InterviewSession {
  candidateId?: string;
  resumeId?: string;
  interviewId?: string;
  mode?: "text" | "video";
}

const KEY = "ai-interviewer-session";

export function getSession(): InterviewSession {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as InterviewSession;
  } catch {
    return {};
  }
}

export function updateSession(values: Partial<InterviewSession>): InterviewSession {
  const session = { ...getSession(), ...values };
  localStorage.setItem(KEY, JSON.stringify(session));
  return session;
}

export function clearSession(): void {
  localStorage.removeItem(KEY);
}

import type { AccountResponse, AuthResponse } from "@/types/auth";

const AUTH_KEY = "ai-interviewer-auth";

export interface AuthSession {
  token: string;
  account: AccountResponse;
}

export function getAuthSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const value = JSON.parse(localStorage.getItem(AUTH_KEY) || "null") as AuthSession | null;
    return value?.token && value.account ? value : null;
  } catch {
    return null;
  }
}

export function setAuthSession(response: AuthResponse): AuthSession {
  const session = { token: response.access_token, account: response.account };
  localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event("auth-change"));
  return session;
}

export function clearAuthSession(): void {
  localStorage.removeItem(AUTH_KEY);
  window.dispatchEvent(new Event("auth-change"));
}

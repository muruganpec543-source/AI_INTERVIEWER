export interface AccountResponse {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: "bearer";
  account: AccountResponse;
}

export interface DemoSessionResponse {
  candidate_id: string;
  resume_id: string;
  message: string;
}

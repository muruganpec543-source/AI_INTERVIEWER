export type InterviewMode = "text" | "video";

export interface CandidateResponse {
  id: string;
  name: string;
  target_role: string;
  email: string | null;
  created_at: string;
}

export interface ResumeAnalysis {
  candidate_name: string | null;
  summary: string | null;
  skills: string[];
  technologies: string[];
  experience: Record<string, unknown>[];
  education: Record<string, unknown>[];
  certifications: string[];
  projects: Record<string, unknown>[];
  years_of_experience: number | null;
  potential_topics: string[];
}

export interface ResumeResponse {
  id: string;
  candidate_id: string;
  original_filename: string;
  mime_type: string;
  file_size: number;
  processing_status: string;
  processing_error: string | null;
  analysis: ResumeAnalysis | null;
  created_at: string;
}

export interface InterviewResponse {
  id: string;
  candidate_id: string;
  resume_id: string;
  mode: InterviewMode;
  interview_type: string;
  difficulty: string;
  status: string;
  total_questions: number;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface Question {
  question_id: string;
  question_number: number;
  question_text: string;
  competency: string;
  question_type: string;
}

export interface StartResponse {
  interview_id: string;
  status: string;
  question: Question;
  progress: string;
}

export interface AnswerResponse {
  saved: boolean;
  is_complete: boolean;
  next_question: Question | null;
  progress: string;
}

export interface AnswerFeedback {
  question_id: string;
  question_number: number;
  question_text: string;
  answer_text: string;
  score: number;
  category_scores: Record<string, number>;
  strengths: string[];
  improvements: string[];
  feedback: string;
  evidence: string[];
  suggested_structure: string;
}

export interface ReportResponse {
  id: string;
  interview_id: string;
  overall_score: number;
  category_scores: Record<string, number>;
  strengths: string[];
  improvements: string[];
  detailed_feedback: AnswerFeedback[];
  recommendations: string[];
  created_at: string;
}

export interface VideoSessionResponse {
  id?: string;
  agent_id?: string;
  status?: string;
  livekit_url?: string;
  livekit_token?: string;
  embed_url?: string;
  provider?: "beyond_presence_iframe";
}

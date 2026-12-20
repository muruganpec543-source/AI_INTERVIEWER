from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, field_validator


class InterviewCreate(BaseModel):
    candidate_id: UUID
    resume_id: UUID
    mode: str = Field(pattern="^(text|video)$")
    interview_type: str = Field(default="mixed", pattern="^(technical|behavioural|mixed)$")
    difficulty: str = Field(default="intermediate", pattern="^(beginner|intermediate|advanced)$")
    question_count: int = Field(default=7, ge=5, le=8)


class InterviewResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    candidate_id: UUID
    resume_id: UUID
    mode: str
    interview_type: str
    difficulty: str
    status: str
    total_questions: int
    started_at: datetime | None
    completed_at: datetime | None
    created_at: datetime


class QuestionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    question_id: UUID
    question_number: int
    question_text: str
    competency: str
    question_type: str


class StartResponse(BaseModel):
    interview_id: UUID
    status: str
    question: QuestionResponse
    progress: str


class AnswerSubmit(BaseModel):
    question_id: UUID
    answer_text: str = Field(min_length=1, max_length=12000)
    duration_seconds: int | None = Field(default=None, ge=0)

    @field_validator("answer_text", mode="before")
    @classmethod
    def trim_answer(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Answer text is required")
        return value.strip()


class AnswerResponse(BaseModel):
    saved: bool
    is_complete: bool
    next_question: QuestionResponse | None = None
    progress: str


class InterviewStatus(BaseModel):
    interview_id: UUID
    status: str
    current_question_number: int
    total_questions: int
    answered_questions: int

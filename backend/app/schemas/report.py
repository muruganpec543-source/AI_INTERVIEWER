from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class AnswerFeedback(BaseModel):
    question_id: UUID
    question_number: int
    question_text: str
    answer_text: str
    score: float = Field(ge=0, le=100)
    category_scores: dict[str, float]
    strengths: list[str]
    improvements: list[str]
    feedback: str
    evidence: list[str]
    suggested_structure: str


class ReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    interview_id: UUID
    overall_score: float
    category_scores: dict[str, float]
    strengths: list[str]
    improvements: list[str]
    detailed_feedback: list[AnswerFeedback]
    recommendations: list[str]
    created_at: datetime

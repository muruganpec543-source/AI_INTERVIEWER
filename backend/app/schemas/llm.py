from pydantic import BaseModel, Field


class QuestionPlanItem(BaseModel):
    question_number: int = Field(ge=1)
    question_text: str = Field(min_length=5)
    question_type: str = Field(pattern="^(technical|behavioural|project|experience|situational)$")
    competency: str = Field(min_length=2)
    follow_up_intent: str | None = None


class QuestionPlan(BaseModel):
    questions: list[QuestionPlanItem]


class EvaluationOutput(BaseModel):
    score: float = Field(ge=0, le=100)
    category_scores: dict[str, float | None]
    strengths: list[str]
    improvements: list[str]
    feedback: str
    evidence: list[str]
    suggested_structure: str

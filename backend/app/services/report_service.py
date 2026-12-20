from uuid import UUID

from sqlalchemy.orm import Session

from app.repositories.interview_repository import InterviewRepository
from app.repositories.report_repository import ReportRepository
from app.integrations.groq_client import ProviderError
from app.services.evaluation_service import EvaluationService


CATEGORY_WEIGHTS = {
    "role_knowledge": 0.30,
    "relevance": 0.25,
    "problem_solving": 0.20,
    "communication": 0.15,
    "examples": 0.10,
}


class ReportService:
    def __init__(self, db: Session, evaluation_service: EvaluationService | None = None):
        self.db = db
        self.interviews = InterviewRepository(db)
        self.reports = ReportRepository(db)
        self.evaluator = evaluation_service or EvaluationService(db)

    def complete(self, interview_id: UUID) -> object:
        existing = self.reports.get_by_interview(interview_id)
        if existing:
            return existing
        interview = self.interviews.get(interview_id)
        if interview is None:
            raise ValueError("Interview not found")
        try:
            feedback = self.evaluator.evaluate(interview_id)
            category_scores = self._aggregate_categories(feedback)
            overall = self._weighted_score(category_scores)
            strengths = self._collect(feedback, "strengths")
            improvements = self._collect(feedback, "improvements")
            recommendations = self._recommendations(improvements)
            report = self.reports.create(
                interview_id=interview_id,
                overall_score=overall,
                category_scores=category_scores,
                strengths=strengths,
                improvements=improvements,
                detailed_feedback=feedback,
                recommendations=recommendations,
            )
            self.interviews.complete(interview)
            return report
        except (ProviderError, ValueError):
            self.interviews.fail(interview)
            raise

    def _aggregate_categories(self, feedback: list[dict]) -> dict[str, float]:
        aggregate: dict[str, float] = {}
        for key in CATEGORY_WEIGHTS:
            values = [
                item["category_scores"].get(key)
                for item in feedback
                if item["category_scores"].get(key) is not None
            ]
            if values:
                aggregate[key] = round(sum(values) / len(values), 2)
        return aggregate

    def _weighted_score(self, category_scores: dict[str, float]) -> float:
        available_weight = sum(CATEGORY_WEIGHTS[key] for key in category_scores)
        if available_weight == 0:
            return 0.0
        return round(
            sum(category_scores[key] * CATEGORY_WEIGHTS[key] for key in category_scores)
            / available_weight,
            2,
        )

    def _collect(self, feedback: list[dict], key: str) -> list[str]:
        values = [item for row in feedback for item in row[key]]
        return list(dict.fromkeys(values))[:10]

    def _recommendations(self, improvements: list[str]) -> list[str]:
        return [f"Practice: {item}" for item in improvements[:5]]

from uuid import UUID

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.models.report import InterviewReport


class ReportRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_interview(self, interview_id: UUID) -> InterviewReport | None:
        return self.db.query(InterviewReport).filter(InterviewReport.interview_id == interview_id).first()

    def create(
        self,
        *,
        interview_id: UUID,
        overall_score: float,
        category_scores: dict,
        strengths: list[str],
        improvements: list[str],
        detailed_feedback: list[dict],
        recommendations: list[str],
    ) -> InterviewReport:
        report = InterviewReport(
            interview_id=interview_id,
            overall_score=overall_score,
            category_scores=category_scores,
            strengths=strengths,
            improvements=improvements,
            detailed_feedback=detailed_feedback,
            recommendations=recommendations,
        )
        self.db.add(report)
        try:
            self.db.commit()
        except IntegrityError:
            self.db.rollback()
            existing = self.get_by_interview(interview_id)
            if existing is None:
                raise
            return existing
        self.db.refresh(report)
        return report

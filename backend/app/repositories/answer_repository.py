from uuid import UUID

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.answer import InterviewAnswer


class AnswerRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_question(self, question_id: UUID) -> InterviewAnswer | None:
        return self.db.scalar(select(InterviewAnswer).where(InterviewAnswer.question_id == question_id))

    def create(
        self,
        *,
        interview_id: UUID,
        question_id: UUID,
        answer_text: str,
        duration_seconds: int | None,
    ) -> InterviewAnswer:
        answer = InterviewAnswer(
            interview_id=interview_id,
            question_id=question_id,
            answer_text=answer_text,
            duration_seconds=duration_seconds,
        )
        self.db.add(answer)
        try:
            self.db.commit()
        except IntegrityError:
            self.db.rollback()
            existing = self.get_by_question(question_id)
            if existing is None:
                raise
            return existing
        self.db.refresh(answer)
        return answer

    def list_for_interview(self, interview_id: UUID) -> list[InterviewAnswer]:
        return list(
            self.db.scalars(
                select(InterviewAnswer)
                .where(InterviewAnswer.interview_id == interview_id)
                .order_by(InterviewAnswer.created_at)
            )
        )

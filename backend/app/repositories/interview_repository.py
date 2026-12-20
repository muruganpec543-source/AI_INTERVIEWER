from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.interview import Interview, InterviewQuestion


class InterviewRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self,
        *,
        candidate_id: UUID,
        resume_id: UUID,
        mode: str,
        interview_type: str,
        difficulty: str,
        question_count: int,
    ) -> Interview:
        interview = Interview(
            candidate_id=candidate_id,
            resume_id=resume_id,
            mode=mode,
            interview_type=interview_type,
            difficulty=difficulty,
            total_questions=question_count,
        )
        self.db.add(interview)
        self.db.commit()
        self.db.refresh(interview)
        return interview

    def get(self, interview_id: UUID) -> Interview | None:
        return self.db.get(Interview, interview_id)

    def add_questions(self, interview: Interview, questions: list[dict]) -> list[InterviewQuestion]:
        rows = [
            InterviewQuestion(
                interview_id=interview.id,
                question_number=item["question_number"],
                question_text=item["question_text"],
                question_type=item["question_type"],
                competency=item["competency"],
                follow_up_intent=item.get("follow_up_intent"),
            )
            for item in questions
        ]
        self.db.add_all(rows)
        self.db.commit()
        for row in rows:
            self.db.refresh(row)
        return rows

    def get_questions(self, interview_id: UUID) -> list[InterviewQuestion]:
        return list(
            self.db.scalars(
                select(InterviewQuestion)
                .where(InterviewQuestion.interview_id == interview_id)
                .order_by(InterviewQuestion.question_number)
            )
        )

    def get_question(self, question_id: UUID) -> InterviewQuestion | None:
        return self.db.get(InterviewQuestion, question_id)

    def start(self, interview: Interview) -> Interview:
        interview.status = "in_progress"
        interview.started_at = datetime.now(timezone.utc)
        self.db.commit()
        self.db.refresh(interview)
        return interview

    def complete(self, interview: Interview) -> Interview:
        interview.status = "completed"
        interview.completed_at = datetime.now(timezone.utc)
        self.db.commit()
        self.db.refresh(interview)
        return interview

    def fail(self, interview: Interview) -> Interview:
        interview.status = "failed"
        self.db.commit()
        self.db.refresh(interview)
        return interview

    def answered_count(self, interview_id: UUID) -> int:
        from app.models.answer import InterviewAnswer

        return int(
            self.db.scalar(
                select(func.count(InterviewAnswer.id)).where(InterviewAnswer.interview_id == interview_id)
            )
            or 0
        )

from uuid import UUID

from sqlalchemy.orm import Session

from app.integrations.groq_client import GroqClient
from app.prompts.evaluation import SYSTEM_PROMPT, build_evaluation_prompt
from app.repositories.answer_repository import AnswerRepository
from app.repositories.interview_repository import InterviewRepository
from app.schemas.llm import EvaluationOutput


class EvaluationService:
    def __init__(self, db: Session, groq_client: GroqClient | None = None):
        self.db = db
        self.answers = AnswerRepository(db)
        self.interviews = InterviewRepository(db)
        self.groq = groq_client or GroqClient()

    def evaluate(self, interview_id: UUID) -> list[dict]:
        interview = self.interviews.get(interview_id)
        if interview is None:
            raise ValueError("Interview not found")
        feedback = []
        for answer in self.answers.list_for_interview(interview_id):
            question = self.interviews.get_question(answer.question_id)
            if question is None:
                raise ValueError("Answer question not found")
            result = self.groq.structured(
                SYSTEM_PROMPT,
                build_evaluation_prompt(question.question_text, answer.answer_text),
                EvaluationOutput,
            )
            feedback.append(
                {
                    "question_id": str(answer.question_id),
                    "question_number": question.question_number,
                    "question_text": question.question_text,
                    "answer_text": answer.answer_text,
                    **result.model_dump(),
                }
            )
        return feedback

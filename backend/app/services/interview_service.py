from uuid import UUID

from sqlalchemy.orm import Session

from app.integrations.groq_client import GroqClient
from app.prompts.interviewer import SYSTEM_PROMPT, build_plan_prompt
from app.repositories.answer_repository import AnswerRepository
from app.repositories.candidate_repository import CandidateRepository
from app.repositories.interview_repository import InterviewRepository
from app.repositories.resume_repository import ResumeRepository
from app.schemas.interview import AnswerSubmit, InterviewCreate
from app.schemas.llm import QuestionPlan


class InterviewValidationError(ValueError):
    pass


class InterviewService:
    def __init__(self, db: Session, groq_client: GroqClient | None = None):
        self.db = db
        self.candidates = CandidateRepository(db)
        self.resumes = ResumeRepository(db)
        self.interviews = InterviewRepository(db)
        self.answers = AnswerRepository(db)
        self.groq = groq_client or GroqClient()

    def create(self, payload: InterviewCreate) -> object:
        candidate = self.candidates.get(payload.candidate_id)
        resume = self.resumes.get(payload.resume_id)
        if candidate is None or resume is None:
            raise InterviewValidationError("Candidate or resume not found")
        if resume.candidate_id != candidate.id:
            raise InterviewValidationError("Resume does not belong to candidate")
        return self.interviews.create(
            candidate_id=candidate.id,
            resume_id=resume.id,
            mode=payload.mode,
            interview_type=payload.interview_type,
            difficulty=payload.difficulty,
            question_count=payload.question_count,
        )

    def start(self, interview_id: UUID) -> tuple[object, object]:
        interview = self.interviews.get(interview_id)
        if interview is None:
            raise InterviewValidationError("Interview not found")
        if interview.status == "completed":
            raise InterviewValidationError("Interview has already completed")
        resume = self.resumes.get(interview.resume_id)
        candidate = self.candidates.get(interview.candidate_id)
        if resume is None or candidate is None:
            raise InterviewValidationError("Interview data unavailable")
        questions = self.interviews.get_questions(interview_id)
        if not questions:
            analysis = resume.analysis_json or {}
            plan = self.groq.structured(
                SYSTEM_PROMPT,
                build_plan_prompt(
                    target_role=candidate.target_role,
                    analysis=analysis,
                    interview_type=interview.interview_type,
                    difficulty=interview.difficulty,
                    question_count=interview.total_questions,
                ),
                QuestionPlan,
            )
            if len(plan.questions) != interview.total_questions:
                raise InterviewValidationError("Generated question count did not match configuration")
            questions = self.interviews.add_questions(
                interview,
                [item.model_dump() for item in plan.questions],
            )
        self.interviews.start(interview)
        answered_count = self.interviews.answered_count(interview.id)
        current_index = min(answered_count, len(questions) - 1)
        return interview, questions[current_index]

    def submit_answer(self, interview_id: UUID, payload: AnswerSubmit) -> tuple[object, object | None, bool]:
        interview = self.interviews.get(interview_id)
        if interview is None:
            raise InterviewValidationError("Interview not found")
        if interview.status != "in_progress":
            raise InterviewValidationError("Interview is not active")
        question = self.interviews.get_question(payload.question_id)
        if question is None or question.interview_id != interview.id:
            raise InterviewValidationError("Question does not belong to interview")
        existing = self.answers.get_by_question(payload.question_id)
        if existing:
            next_question = self._next_question(interview.id, question.question_number)
            return existing, next_question, True
        answered_count = self.interviews.answered_count(interview.id)
        if question.question_number != answered_count + 1:
            raise InterviewValidationError("Answers must be submitted in question order")
        answer = self.answers.create(
            interview_id=interview.id,
            question_id=question.id,
            answer_text=payload.answer_text,
            duration_seconds=payload.duration_seconds,
        )
        return answer, self._next_question(interview.id, question.question_number), False

    def _next_question(self, interview_id: UUID, current_number: int) -> object | None:
        for question in self.interviews.get_questions(interview_id):
            if question.question_number > current_number:
                return question
        return None

from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.core.database import get_db
from app.integrations.groq_client import ProviderError
from app.repositories.interview_repository import InterviewRepository
from app.schemas.interview import (
    InterviewCreate,
    InterviewResponse,
    InterviewStatus,
    QuestionResponse,
    StartResponse,
)
from app.schemas.report import ReportResponse
from app.services.interview_service import InterviewService, InterviewValidationError
from app.services.report_service import ReportService

router = APIRouter(prefix="/interviews", tags=["interviews"])


def question_response(question: object) -> QuestionResponse:
    return QuestionResponse(
        question_id=question.id,
        question_number=question.question_number,
        question_text=question.question_text,
        competency=question.competency,
        question_type=question.question_type,
    )


@router.post("", response_model=InterviewResponse, status_code=201)
def create_interview(payload: InterviewCreate, db: Session = Depends(get_db)) -> InterviewResponse:
    try:
        interview = InterviewService(db).create(payload)
    except InterviewValidationError as exc:
        raise APIError(422, "invalid_interview", str(exc)) from exc
    return InterviewResponse.model_validate(interview)


@router.get("/{interview_id}", response_model=InterviewStatus)
def get_interview(interview_id: UUID, db: Session = Depends(get_db)) -> InterviewStatus:
    repository = InterviewRepository(db)
    interview = repository.get(interview_id)
    if interview is None:
        raise APIError(404, "interview_not_found", "Interview not found")
    answered = repository.answered_count(interview_id)
    return InterviewStatus(
        interview_id=interview.id,
        status=interview.status,
        current_question_number=min(answered + 1, interview.total_questions),
        total_questions=interview.total_questions,
        answered_questions=answered,
    )


@router.post("/{interview_id}/start", response_model=StartResponse)
def start_interview(interview_id: UUID, db: Session = Depends(get_db)) -> StartResponse:
    try:
        interview, question = InterviewService(db).start(interview_id)
    except InterviewValidationError as exc:
        raise APIError(422, "invalid_interview", str(exc)) from exc
    except ProviderError as exc:
        raise APIError(503, "provider_unavailable", str(exc)) from exc
    return StartResponse(
        interview_id=interview.id,
        status=interview.status,
        question=question_response(question),
        progress=f"{question.question_number} of {interview.total_questions}",
    )


@router.post("/{interview_id}/complete", response_model=ReportResponse)
def complete_interview(interview_id: UUID, db: Session = Depends(get_db)) -> object:
    try:
        return ReportService(db).complete(interview_id)
    except ValueError as exc:
        raise APIError(404, "interview_not_found", str(exc)) from exc
    except ProviderError as exc:
        raise APIError(503, "provider_unavailable", str(exc)) from exc

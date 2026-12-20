from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.api.v1.interviews import question_response
from app.core.database import get_db
from app.schemas.interview import AnswerResponse, AnswerSubmit
from app.services.interview_service import InterviewService, InterviewValidationError

router = APIRouter(prefix="/interviews", tags=["answers"])


@router.post("/{interview_id}/answers", response_model=AnswerResponse)
def submit_answer(
    interview_id: UUID,
    payload: AnswerSubmit,
    db: Session = Depends(get_db),
) -> AnswerResponse:
    try:
        answer, next_question, duplicate = InterviewService(db).submit_answer(interview_id, payload)
    except InterviewValidationError as exc:
        raise APIError(422, "invalid_answer", str(exc)) from exc
    interview = InterviewService(db).interviews.get(interview_id)
    if interview is None:
        raise APIError(404, "interview_not_found", "Interview not found")
    next_number = next_question.question_number if next_question else interview.total_questions
    progress = (
        f"{next_number} of {interview.total_questions}"
        if next_question
        else f"{interview.total_questions} of {interview.total_questions}"
    )
    return AnswerResponse(
        saved=True,
        is_complete=next_question is None,
        next_question=question_response(next_question) if next_question else None,
        progress=progress,
    )

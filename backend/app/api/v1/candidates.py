from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.core.database import get_db
from app.repositories.candidate_repository import CandidateRepository
from app.schemas.candidate import CandidateCreate, CandidateResponse

router = APIRouter(prefix="/candidates", tags=["candidates"])


@router.post("", response_model=CandidateResponse, status_code=201)
def create_candidate(payload: CandidateCreate, db: Session = Depends(get_db)) -> CandidateResponse:
    try:
        candidate = CandidateRepository(db).create(
            name=payload.name,
            target_role=payload.target_role,
            email=payload.email,
        )
    except ValueError as exc:
        raise APIError(422, "invalid_candidate", str(exc)) from exc
    return CandidateResponse.model_validate(candidate)

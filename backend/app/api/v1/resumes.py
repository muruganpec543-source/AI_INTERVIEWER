from uuid import UUID

from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.core.database import get_db
from app.integrations.groq_client import ProviderError
from app.repositories.resume_repository import ResumeRepository
from app.schemas.resume import ResumeAnalysis, ResumeResponse, ResumeUploadResponse
from app.services.resume_service import ResumeService, ResumeValidationError

router = APIRouter(prefix="/resumes", tags=["resumes"])


@router.post("/upload", response_model=ResumeUploadResponse, status_code=201)
async def upload_resume(
    candidate_id: UUID,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
) -> ResumeUploadResponse:
    content = await file.read()
    try:
        resume = ResumeService(db).upload(
            candidate_id=candidate_id,
            filename=file.filename or "",
            mime_type=file.content_type or "",
            content=content,
        )
    except ResumeValidationError as exc:
        raise APIError(422, "invalid_pdf", str(exc)) from exc
    return ResumeUploadResponse(
        resume_id=resume.id,
        processing_status=resume.processing_status,
        message="PDF uploaded. Extract text to continue.",
    )


@router.get("/{resume_id}", response_model=ResumeResponse)
def get_resume(resume_id: UUID, db: Session = Depends(get_db)) -> ResumeResponse:
    resume = ResumeRepository(db).get(resume_id)
    if resume is None:
        raise APIError(404, "resume_not_found", "Resume not found")
    return ResumeResponse(
        id=resume.id,
        candidate_id=resume.candidate_id,
        original_filename=resume.original_filename,
        mime_type=resume.mime_type,
        file_size=resume.file_size,
        processing_status=resume.processing_status,
        processing_error=resume.processing_error,
        analysis=ResumeAnalysis.model_validate(resume.analysis_json) if resume.analysis_json else None,
        created_at=resume.created_at,
    )


@router.post("/{resume_id}/analyze", response_model=ResumeResponse)
def analyze_resume(resume_id: UUID, db: Session = Depends(get_db)) -> ResumeResponse:
    try:
        resume = ResumeService(db).analyze(resume_id)
    except ResumeValidationError as exc:
        raise APIError(422, "resume_processing_failed", str(exc)) from exc
    except ProviderError as exc:
        raise APIError(503, "provider_unavailable", str(exc)) from exc
    return ResumeResponse(
        id=resume.id,
        candidate_id=resume.candidate_id,
        original_filename=resume.original_filename,
        mime_type=resume.mime_type,
        file_size=resume.file_size,
        processing_status=resume.processing_status,
        processing_error=resume.processing_error,
        analysis=ResumeAnalysis.model_validate(resume.analysis_json) if resume.analysis_json else None,
        created_at=resume.created_at,
    )

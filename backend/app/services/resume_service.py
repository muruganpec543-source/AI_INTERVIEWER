from io import BytesIO
from pathlib import Path
from uuid import UUID

from pydantic import ValidationError
from pypdf import PdfReader
from pypdf.errors import PdfReadError
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import create_random_filename
from app.integrations.groq_client import GroqClient, ProviderError
from app.prompts.resume_analysis import SYSTEM_PROMPT, build_user_prompt
from app.repositories.candidate_repository import CandidateRepository
from app.repositories.resume_repository import ResumeRepository
from app.schemas.resume import ResumeAnalysis


class ResumeValidationError(ValueError):
    pass


class ResumeService:
    def __init__(self, db: Session, groq_client: GroqClient | None = None):
        self.db = db
        self.candidates = CandidateRepository(db)
        self.resumes = ResumeRepository(db)
        self.groq = groq_client or GroqClient()

    def upload(self, *, candidate_id: UUID, filename: str, mime_type: str, content: bytes) -> object:
        if not self.candidates.get(candidate_id):
            raise ResumeValidationError("Candidate not found")
        settings = get_settings()
        if not filename.lower().endswith(".pdf"):
            raise ResumeValidationError("Only PDF files are accepted")
        if mime_type not in {"application/pdf", "application/x-pdf"}:
            raise ResumeValidationError("The file MIME type is not PDF")
        if len(content) > settings.max_upload_size_mb * 1024 * 1024:
            raise ResumeValidationError("PDF exceeds the configured size limit")
        if len(content) < 4 or content[:4] != b"%PDF":
            raise ResumeValidationError("The file signature is not a valid PDF")

        upload_dir = Path(settings.upload_dir)
        upload_dir.mkdir(parents=True, exist_ok=True)
        storage_path = upload_dir / create_random_filename(".pdf")
        storage_path.write_bytes(content)

        return self.resumes.create(
            candidate_id=candidate_id,
            original_filename=filename,
            storage_path=str(storage_path),
            mime_type=mime_type,
            file_size=len(content),
        )

    def extract(self, resume_id: UUID) -> object:
        resume = self.resumes.get(resume_id)
        if resume is None:
            raise ResumeValidationError("Resume not found")
        try:
            reader = PdfReader(BytesIO(Path(resume.storage_path).read_bytes()))
            text = "\n".join(page.extract_text() or "" for page in reader.pages).strip()
            if len(text) < 40:
                raise ResumeValidationError("The PDF contains little or no extractable text")
            return self.resumes.mark_extracted(resume, text)
        except (PdfReadError, OSError, ResumeValidationError) as exc:
            self.resumes.mark_failed(resume, str(exc))
            raise ResumeValidationError(str(exc)) from exc

    def analyze(self, resume_id: UUID) -> object:
        resume = self.resumes.get(resume_id)
        if resume is None:
            raise ResumeValidationError("Resume not found")
        if resume.analysis_json:
            return resume
        if not resume.extracted_text:
            resume = self.extract(resume_id)
        try:
            analysis = self.groq.structured(
                SYSTEM_PROMPT,
                build_user_prompt(resume.extracted_text or ""),
                ResumeAnalysis,
            )
        except (ProviderError, ValidationError) as exc:
            self.resumes.mark_failed(resume, "Resume analysis failed")
            raise ProviderError("Resume analysis failed") from exc
        return self.resumes.save_analysis(resume, analysis.model_dump())

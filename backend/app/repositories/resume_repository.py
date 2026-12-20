from uuid import UUID

from sqlalchemy.orm import Session

from app.models.resume import Resume


class ResumeRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self,
        *,
        candidate_id: UUID,
        original_filename: str,
        storage_path: str,
        mime_type: str,
        file_size: int,
    ) -> Resume:
        resume = Resume(
            candidate_id=candidate_id,
            original_filename=original_filename,
            storage_path=storage_path,
            mime_type=mime_type,
            file_size=file_size,
        )
        self.db.add(resume)
        self.db.commit()
        self.db.refresh(resume)
        return resume

    def get(self, resume_id: UUID) -> Resume | None:
        return self.db.get(Resume, resume_id)

    def mark_extracted(self, resume: Resume, text: str) -> Resume:
        resume.extracted_text = text
        resume.processing_status = "processed"
        resume.processing_error = None
        self.db.commit()
        self.db.refresh(resume)
        return resume

    def mark_failed(self, resume: Resume, error: str) -> Resume:
        resume.processing_status = "failed"
        resume.processing_error = error
        self.db.commit()
        self.db.refresh(resume)
        return resume

    def save_analysis(self, resume: Resume, analysis: dict) -> Resume:
        resume.analysis_json = analysis
        resume.processing_status = "processed"
        resume.processing_error = None
        self.db.commit()
        self.db.refresh(resume)
        return resume

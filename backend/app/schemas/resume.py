from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, field_validator


class ResumeAnalysis(BaseModel):
    candidate_name: str | None = None
    summary: str | None = None
    skills: list[str] = Field(default_factory=list)
    technologies: list[str] = Field(default_factory=list)
    experience: list[dict[str, object]] = Field(default_factory=list)
    education: list[dict[str, object]] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)
    projects: list[dict[str, object]] = Field(default_factory=list)
    years_of_experience: float | None = None
    potential_topics: list[str] = Field(default_factory=list)

    @field_validator("certifications", mode="before")
    @classmethod
    def normalize_certifications(cls, value: object) -> list[str]:
        if not isinstance(value, list):
            return []
        normalized: list[str] = []
        for item in value:
            if isinstance(item, str):
                normalized.append(item)
            elif isinstance(item, dict):
                name = item.get("name") or item.get("title") or item.get("certification")
                if isinstance(name, str) and name.strip():
                    normalized.append(name.strip())
        return normalized


class ResumeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    candidate_id: UUID
    original_filename: str
    mime_type: str
    file_size: int
    processing_status: str
    processing_error: str | None
    analysis: ResumeAnalysis | None = None
    created_at: datetime


class ResumeUploadResponse(BaseModel):
    resume_id: UUID
    processing_status: str
    message: str

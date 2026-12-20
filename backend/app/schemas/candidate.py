from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, field_validator


class CandidateCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    target_role: str = Field(min_length=2, max_length=120)
    email: str | None = Field(default=None, max_length=255)

    @field_validator("name", "target_role", mode="before")
    @classmethod
    def trim_text(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Text is required")
        return value.strip()


class CandidateResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    name: str
    target_role: str
    email: str | None
    created_at: datetime

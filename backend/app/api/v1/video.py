from uuid import UUID

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.core.database import get_db
from app.integrations.beyond_presence_client import BeyondPresenceClient, BeyondPresenceError
from app.repositories.interview_repository import InterviewRepository

router = APIRouter(prefix="/video", tags=["video"])


class VideoSessionRequest(BaseModel):
    interview_id: UUID


@router.post("/sessions")
async def create_video_session(
    payload: VideoSessionRequest,
    db: Session = Depends(get_db),
) -> dict:
    if InterviewRepository(db).get(payload.interview_id) is None:
        raise APIError(404, "interview_not_found", "Interview not found")
    try:
        return await BeyondPresenceClient().create_session(str(payload.interview_id))
    except BeyondPresenceError as exc:
        raise APIError(503, "video_provider_unavailable", str(exc)) from exc

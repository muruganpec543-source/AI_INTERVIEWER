from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.core.database import get_db
from app.repositories.report_repository import ReportRepository
from app.schemas.report import ReportResponse

router = APIRouter(prefix="/interviews", tags=["reports"])


@router.get("/{interview_id}/report", response_model=ReportResponse)
def get_report(interview_id: UUID, db: Session = Depends(get_db)) -> ReportResponse:
    report = ReportRepository(db).get_by_interview(interview_id)
    if report is None:
        raise APIError(404, "report_not_found", "Report not found")
    return ReportResponse.model_validate(report)

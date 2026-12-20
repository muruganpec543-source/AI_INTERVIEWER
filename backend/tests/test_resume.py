from fastapi.testclient import TestClient

from app.repositories.candidate_repository import CandidateRepository
from app.services.resume_service import ResumeService, ResumeValidationError


def test_rejects_non_pdf(client: TestClient) -> None:
    candidate = client.post(
        "/api/v1/candidates",
        json={"name": "Ada Lovelace", "target_role": "Software Engineer"},
    ).json()
    response = client.post(
        "/api/v1/resumes/upload",
        params={"candidate_id": candidate["id"]},
        files={"file": ("resume.txt", b"not pdf", "text/plain")},
    )
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "invalid_pdf"


def test_resume_service_rejects_bad_signature(db) -> None:
    candidate = CandidateRepository(db).create("Ada", "Engineer")
    service = ResumeService(db)
    try:
        service.upload(
            candidate_id=candidate.id,
            filename="resume.pdf",
            mime_type="application/pdf",
            content=b"not pdf",
        )
    except ResumeValidationError:
        return
    raise AssertionError("Bad PDF signature was accepted")

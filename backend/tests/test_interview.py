from fastapi.testclient import TestClient

from app.repositories.candidate_repository import CandidateRepository
from app.repositories.resume_repository import ResumeRepository
from app.schemas.llm import QuestionPlan, QuestionPlanItem
from app.services.interview_service import InterviewService


class FakeGroq:
    def structured(self, *_args, **_kwargs) -> QuestionPlan:
        return QuestionPlan(
            questions=[
                QuestionPlanItem(
                    question_number=index,
                    question_text=f"Question {index} about the target role?",
                    question_type="technical",
                    competency="Role knowledge",
                )
                for index in range(1, 6)
            ]
        )


def test_text_interview_flow(db) -> None:
    candidate = CandidateRepository(db).create("Ada", "Software Engineer")
    resume = ResumeRepository(db).create(
        candidate_id=candidate.id,
        original_filename="resume.pdf",
        storage_path="/private/resume.pdf",
        mime_type="application/pdf",
        file_size=100,
    )
    resume.analysis_json = {"skills": ["Python"]}
    db.commit()

    service = InterviewService(db, groq_client=FakeGroq())
    interview = service.create(
        type(
            "Payload",
            (),
            {
                "candidate_id": candidate.id,
                "resume_id": resume.id,
                "mode": "text",
                "interview_type": "mixed",
                "difficulty": "intermediate",
                "question_count": 5,
            },
        )()
    )
    interview, first = service.start(interview.id)
    assert interview.status == "in_progress"
    assert first.question_number == 1


def test_health(client: TestClient) -> None:
    assert client.get("/api/v1/health").json()["status"] == "ok"


def test_root(client: TestClient) -> None:
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["service"] == "AI Interviewer API"


def test_api_v1_status(client: TestClient) -> None:
    response = client.get("/api/v1")
    assert response.status_code == 200
    assert response.json()["api_version"] == "v1"

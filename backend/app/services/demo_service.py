from sqlalchemy.orm import Session

from app.repositories.candidate_repository import CandidateRepository
from app.repositories.resume_repository import ResumeRepository


class DemoService:
    def __init__(self, db: Session):
        self.db = db
        self.candidates = CandidateRepository(db)
        self.resumes = ResumeRepository(db)

    def create_session(self) -> tuple[object, object]:
        candidate = self.candidates.create(
            name="Demo Candidate",
            target_role="Software Developer",
        )
        resume = self.resumes.create(
            candidate_id=candidate.id,
            original_filename="Demo Resume.pdf",
            storage_path="demo://sample-resume",
            mime_type="application/pdf",
            file_size=0,
        )
        resume = self.resumes.save_analysis(
            resume,
            {
                "candidate_name": "Demo Candidate",
                "summary": "A sample software developer profile for exploring the AI Interviewer.",
                "skills": ["Python", "FastAPI", "SQL", "JavaScript", "TypeScript"],
                "technologies": ["FastAPI", "PostgreSQL", "Next.js"],
                "experience": [
                    {
                        "role": "Software Developer",
                        "company": "Demo Project",
                        "description": "Built and tested a full-stack application.",
                    }
                ],
                "education": [{"degree": "B.Tech in Computer Science"}],
                "certifications": [],
                "projects": [
                    {
                        "name": "AI Interviewer Demo",
                        "description": "A resume-aware interview practice application.",
                    }
                ],
                "years_of_experience": None,
                "potential_topics": ["FastAPI", "database design", "API development"],
            },
        )
        return candidate, resume

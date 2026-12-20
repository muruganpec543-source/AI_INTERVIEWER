from uuid import UUID

from sqlalchemy.orm import Session

from app.models.candidate import Candidate


class CandidateRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, name: str, target_role: str, email: str | None = None) -> Candidate:
        candidate = Candidate(name=name.strip(), target_role=target_role.strip(), email=email)
        self.db.add(candidate)
        self.db.commit()
        self.db.refresh(candidate)
        return candidate

    def get(self, candidate_id: UUID) -> Candidate | None:
        return self.db.get(Candidate, candidate_id)

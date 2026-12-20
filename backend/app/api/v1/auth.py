from fastapi import APIRouter, Depends, Header
from sqlalchemy.orm import Session

from app.api.v1.errors import APIError
from app.core.database import get_db
from app.schemas.auth import AccountCreate, AccountLogin, AccountResponse, AuthResponse
from app.services.auth_service import (
    AccountAlreadyExistsError,
    AuthService,
    InvalidCredentialsError,
)
from app.services.demo_service import DemoService

router = APIRouter(prefix="/auth", tags=["authentication"])


@router.post("/register", response_model=AuthResponse, status_code=201)
def register(payload: AccountCreate, db: Session = Depends(get_db)) -> AuthResponse:
    try:
        account, token = AuthService(db).register(payload)
    except AccountAlreadyExistsError as exc:
        raise APIError(409, "email_already_registered", str(exc)) from exc
    return AuthResponse(
        access_token=token,
        account=AccountResponse.model_validate(account),
    )


@router.post("/login", response_model=AuthResponse)
def login(payload: AccountLogin, db: Session = Depends(get_db)) -> AuthResponse:
    try:
        account, token = AuthService(db).login(payload)
    except InvalidCredentialsError as exc:
        raise APIError(401, "invalid_credentials", str(exc)) from exc
    return AuthResponse(
        access_token=token,
        account=AccountResponse.model_validate(account),
    )


@router.get("/me", response_model=AccountResponse)
def me(
    authorization: str | None = Header(default=None),
    db: Session = Depends(get_db),
) -> AccountResponse:
    if authorization is None or not authorization.startswith("Bearer "):
        raise APIError(401, "authentication_required", "Authentication is required")
    token = authorization.removeprefix("Bearer ").strip()
    try:
        account = AuthService(db).account_from_token(token)
    except InvalidCredentialsError as exc:
        raise APIError(401, "invalid_credentials", str(exc)) from exc
    return AccountResponse.model_validate(account)


@router.post("/demo")
def create_demo_session(db: Session = Depends(get_db)) -> dict:
    candidate, resume = DemoService(db).create_session()
    return {
        "candidate_id": str(candidate.id),
        "resume_id": str(resume.id),
        "message": "Demo interview session is ready.",
    }

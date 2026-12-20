from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.security import (
    InvalidTokenError,
    create_access_token,
    decode_access_token,
    hash_password,
    verify_password,
)
from app.repositories.account_repository import AccountRepository
from app.schemas.auth import AccountCreate, AccountLogin


class AccountAlreadyExistsError(ValueError):
    pass


class InvalidCredentialsError(ValueError):
    pass


class AuthService:
    def __init__(self, db: Session):
        self.db = db
        self.accounts = AccountRepository(db)

    def register(self, payload: AccountCreate) -> tuple[object, str]:
        if self.accounts.get_by_email(payload.email):
            raise AccountAlreadyExistsError("An account with this email already exists")
        try:
            account = self.accounts.create(
                name=payload.name,
                email=payload.email,
                password_hash=hash_password(payload.password),
            )
        except IntegrityError as exc:
            self.db.rollback()
            raise AccountAlreadyExistsError("An account with this email already exists") from exc
        return account, create_access_token(str(account.id))

    def login(self, payload: AccountLogin) -> tuple[object, str]:
        account = self.accounts.get_by_email(payload.email)
        if account is None or not verify_password(payload.password, account.password_hash):
            raise InvalidCredentialsError("Email or password is incorrect")
        account = self.accounts.mark_login(account)
        return account, create_access_token(str(account.id))

    def account_from_token(self, token: str) -> object:
        try:
            account_id = decode_access_token(token)
        except InvalidTokenError as exc:
            raise InvalidCredentialsError("Session is invalid or expired") from exc
        from uuid import UUID

        account = self.accounts.get(UUID(account_id))
        if account is None:
            raise InvalidCredentialsError("Account not found")
        return account

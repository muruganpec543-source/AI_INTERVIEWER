from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.account import Account


class AccountRepository:
    def __init__(self, db: Session):
        self.db = db

    def get(self, account_id: UUID) -> Account | None:
        return self.db.get(Account, account_id)

    def get_by_email(self, email: str) -> Account | None:
        return self.db.scalar(select(Account).where(Account.email == email.lower()))

    def create(self, *, name: str, email: str, password_hash: str) -> Account:
        account = Account(name=name.strip(), email=email.lower(), password_hash=password_hash)
        self.db.add(account)
        self.db.commit()
        self.db.refresh(account)
        return account

    def mark_login(self, account: Account) -> Account:
        account.last_login_at = datetime.now(timezone.utc)
        self.db.commit()
        self.db.refresh(account)
        return account

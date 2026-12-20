from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "development"
    app_secret_key: str = "replace_with_a_secure_random_secret"
    database_url: str = "sqlite:///./ai_interviewer.db"
    groq_api_key: str = ""
    groq_model: str = "qwen/qwen3.8-27b"
    beyond_presence_api_key: str = ""
    beyond_presence_base_url: str = "https://api.bey.dev"
    beyond_presence_agent_id: str = ""
    beyond_presence_avatar_id: str = ""
    frontend_origin: str = "http://localhost:3000"
    upload_dir: Path = Path("./uploads")
    max_upload_size_mb: int = 5
    groq_timeout_seconds: float = 30.0
    groq_max_retries: int = 2
    groq_max_output_tokens: int = 900

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()

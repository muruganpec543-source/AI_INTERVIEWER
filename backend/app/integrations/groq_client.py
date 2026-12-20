import json
import time
from typing import TypeVar

from groq import APIConnectionError, APIStatusError, APITimeoutError, Groq, RateLimitError
from pydantic import BaseModel

from app.core.config import get_settings

T = TypeVar("T", bound=BaseModel)


class ProviderError(RuntimeError):
    pass


class GroqClient:
    def __init__(self) -> None:
        settings = get_settings()
        self.api_key = settings.groq_api_key
        self.model = settings.groq_model
        self.timeout = settings.groq_timeout_seconds
        self.max_retries = settings.groq_max_retries
        self.max_output_tokens = settings.groq_max_output_tokens
        self.client = Groq(api_key=self.api_key, timeout=self.timeout) if self.api_key else None

    def _request(self, system_prompt: str, user_prompt: str) -> str:
        if self.client is None:
            raise ProviderError("Groq API key is not configured")

        for attempt in range(self.max_retries + 1):
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt},
                    ],
                    response_format={"type": "json_object"},
                    temperature=0.2,
                    max_tokens=self.max_output_tokens,
                )
                return response.choices[0].message.content or ""
            except RateLimitError as exc:
                if attempt >= self.max_retries:
                    raise ProviderError("Groq rate limit exceeded") from exc
                time.sleep(0.5 * (2**attempt))
            except (APITimeoutError, APIConnectionError) as exc:
                if attempt >= self.max_retries:
                    raise ProviderError("Groq service is unavailable") from exc
                time.sleep(0.5 * (2**attempt))
            except APIStatusError as exc:
                raise ProviderError(f"Groq request failed ({exc.status_code})") from exc

        raise ProviderError("Groq request failed")

    def structured(
        self,
        system_prompt: str,
        user_prompt: str,
        schema: type[T],
    ) -> T:
        for attempt in range(2):
            content = self._request(system_prompt, user_prompt)
            try:
                return schema.model_validate(json.loads(content))
            except (json.JSONDecodeError, ValueError) as exc:
                if attempt == 1:
                    raise ProviderError("Groq returned malformed structured output") from exc
        raise ProviderError("Groq returned malformed structured output")

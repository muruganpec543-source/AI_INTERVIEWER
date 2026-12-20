import httpx

from app.core.config import get_settings


class BeyondPresenceError(RuntimeError):
    pass


class BeyondPresenceClient:
    def __init__(self) -> None:
        settings = get_settings()
        self.api_key = settings.beyond_presence_api_key
        self.base_url = settings.beyond_presence_base_url.rstrip("/")
        self.agent_id = settings.beyond_presence_agent_id
        self.avatar_id = settings.beyond_presence_avatar_id

    async def create_session(self, interview_id: str) -> dict:
        if not self.api_key:
            raise BeyondPresenceError("Beyond Presence API key is not configured")
        if not self.agent_id:
            raise BeyondPresenceError(
                "Beyond Presence Managed Agent ID is not configured"
            )
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                response = await client.post(
                    f"{self.base_url}/v1/livekit-rooms",
                    headers={"x-api-key": self.api_key},
                    json={
                        "agent_id": self.agent_id,
                        "tags": {"interview_id": interview_id},
                    },
                )
                if response.status_code == 402:
                    return {
                        "embed_url": f"https://bey.chat/{self.agent_id}",
                        "provider": "beyond_presence_iframe",
                        "status": "ready",
                    }
                if response.status_code == 404:
                    raise BeyondPresenceError(
                        "Beyond Presence Managed Agent ID was not found"
                    )
                response.raise_for_status()
                data = response.json()
        except BeyondPresenceError:
            raise
        except httpx.HTTPError as exc:
            detail = exc.response.text[:200] if exc.response is not None else str(exc)
            raise BeyondPresenceError(
                f"Could not create Beyond Presence session: {detail}"
            ) from exc
        return data

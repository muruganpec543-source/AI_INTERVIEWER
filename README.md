# AI Interviewer

Resume-aware text and video interview practice built with FastAPI, SQLAlchemy, Groq, Beyond Presence, and Next.js.

## Requirements

- Python 3.11+
- Node.js 20+
- PostgreSQL 15+ (SQLite is supported for local tests)
- Groq API key
- Beyond Presence API key and Managed Agent ID for video mode

## Backend

```powershell
cd backend
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8002
```

Set `DATABASE_URL`, `GROQ_API_KEY`, `GROQ_MODEL`, `BEYOND_PRESENCE_API_KEY`, and `BEYOND_PRESENCE_AVATAR_ID` in `.env`.
The avatar ID is the Beyond Presence Managed Agent ID. The backend uses the official `POST /v1/livekit-rooms` endpoint and returns short-lived LiveKit credentials to the browser.

Run migrations:

```powershell
alembic upgrade head
```

Run tests:

```powershell
pytest
```

## Frontend

```powershell
cd frontend
npm install
Copy-Item .env.local.example .env.local
npm run dev
```

Only `NEXT_PUBLIC_API_BASE_URL` belongs in the frontend environment. Never expose Groq or Beyond Presence private keys.
The checked-in local frontend configuration uses `http://localhost:8002/api/v1`.

## Application flow

1. Create an account or use the one-click demo.
2. Create candidate details.
3. Upload and analyse a PDF resume.
4. Review extracted facts.
5. Choose text or video interview mode.
6. Answer 5–8 role-specific questions.
7. Complete evaluation and reopen the report.

Authentication endpoints are available at `/api/v1/auth/register`, `/api/v1/auth/login`, and `/api/v1/auth/me`.
The demo endpoint is `/api/v1/auth/demo`; it creates isolated sample candidate and resume data for the landing-page demo flow.

Scores are educational AI estimates, not hiring decisions. The backend stores private uploads outside the public frontend directory and never returns their public URL.

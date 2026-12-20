from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1.errors import APIError
from app.api.v1.router import router
from app.core.config import get_settings
from app.core.database import Base, engine

settings = get_settings()
app = FastAPI(title="AI Interviewer", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def create_tables() -> None:
    Base.metadata.create_all(bind=engine)


@app.exception_handler(APIError)
async def api_error_handler(_: Request, exc: APIError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": exc.detail},
    )


@app.exception_handler(RequestValidationError)
async def validation_error_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(
        status_code=422,
        content={"error": {"code": "validation_error", "message": "Invalid request", "details": exc.errors()}},
    )


@app.get("/")
def root() -> dict:
    return {
        "status": "ok",
        "service": "AI Interviewer API",
        "api_version": "v1",
        "api_url": "/api/v1",
        "health_url": "/api/v1/health",
        "documentation_url": "/docs",
    }


@app.get("/api/v1/health")
def health() -> dict:
    return {"status": "ok", "environment": settings.app_env}


@app.get("/api/v1")
def api_v1_status() -> dict:
    return {
        "status": "ok",
        "api_version": "v1",
        "health_url": "/api/v1/health",
        "documentation_url": "/docs",
    }


app.include_router(router, prefix="/api/v1")

from fastapi import APIRouter

from app.api.v1 import answers, auth, candidates, interviews, reports, resumes, video

router = APIRouter()
router.include_router(auth.router)
router.include_router(candidates.router)
router.include_router(resumes.router)
router.include_router(interviews.router)
router.include_router(answers.router)
router.include_router(reports.router)
router.include_router(video.router)

from fastapi import APIRouter

from app.core.config import settings
from app.core.logger import logger

router = APIRouter()


@router.get("/", summary="Application Information")
async def root():
    logger.info("Root endpoint called")

    return {
        "application": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
        "status": "Running 🚀",
    }
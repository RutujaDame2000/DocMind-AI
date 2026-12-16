from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.router import api_router
from app.core.config import settings
from app.core.logger import logger
from app.database.init_db import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 DocMind AI Backend Started")
    logger.info(f"Environment : {settings.ENVIRONMENT}")
    logger.info(f"Debug Mode  : {settings.DEBUG}")

    await init_db()
    logger.success("✅ MongoDB & Beanie Initialized")

    yield

    logger.warning("Backend stopped.")


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=settings.APP_DESCRIPTION,
    lifespan=lifespan,
)

app.include_router(api_router)
from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.chat import router as chat_router
from app.api.v1.database import router as database_router
from app.api.v1.document import router as document_router
from app.api.v1.health import router as health_router
from app.api.v1.root import router as root_router
from app.api.v1.dashboard import router as dashboard_router

api_router = APIRouter()

api_router.include_router(root_router)
api_router.include_router(health_router)
api_router.include_router(database_router)
api_router.include_router(auth_router)
api_router.include_router(document_router)
api_router.include_router(chat_router)
api_router.include_router(dashboard_router)
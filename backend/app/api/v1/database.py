from fastapi import APIRouter

from app.database.mongodb import database

router = APIRouter(
    prefix="/database",
    tags=["Database"],
)


@router.get("/health")
async def database_health():
    try:
        await database.command("ping")

        return {
            "database": "MongoDB Atlas",
            "status": "connected",
        }

    except Exception as e:
        return {
            "database": "disconnected",
            "error": str(e),
        }
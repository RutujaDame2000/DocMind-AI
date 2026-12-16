# from motor.motor_asyncio import AsyncIOMotorClient

# from app.core.config import settings

# client = AsyncIOMotorClient(settings.MONGODB_URL)

# database = client[settings.DATABASE_NAME]


# async def get_database():
#     return database

from pymongo import AsyncMongoClient

from app.core.config import settings

client = AsyncMongoClient(settings.MONGODB_URL)

database = client[settings.DATABASE_NAME]
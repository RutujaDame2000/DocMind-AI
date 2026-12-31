from beanie import init_beanie

from app.database.mongodb import database
from app.models.user import User
from app.models.document import DocumentModel
from app.database.conversation import Conversation


async def init_db():
    await init_beanie(
    database=database,
    document_models=[
        User,
        DocumentModel,
        Conversation,
    ],
)
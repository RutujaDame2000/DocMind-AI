from beanie import PydanticObjectId

from app.models.document import DocumentModel


class DocumentRepository:

    @staticmethod
    async def create(document: DocumentModel):
        return await document.insert()

    @staticmethod
    async def get_all(user_id: str):
        return await DocumentModel.find(
            DocumentModel.user_id == user_id,
        ).to_list()

    @staticmethod
    async def get_by_id(document_id: str):
        return await DocumentModel.get(
            PydanticObjectId(document_id),
        )

    @staticmethod
    async def update(document: DocumentModel):
        return await document.save()

    @staticmethod
    async def delete(document: DocumentModel):
        return await document.delete()

    @staticmethod
    async def search(
        user_id: str,
        query: str,
    ):
        query = query.strip()

        if not query:
            return []

        return await DocumentModel.find(
            DocumentModel.user_id == user_id,
            {
                "$or": [
                    {
                        "file_name": {
                            "$regex": query,
                            "$options": "i",
                        }
                    },
                    {
                        "original_file_name": {
                            "$regex": query,
                            "$options": "i",
                        }
                    },
                ]
            },
        ).to_list()
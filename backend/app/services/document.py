import os
import shutil

from fastapi import HTTPException, UploadFile, status

from app.models.document import DocumentModel
from app.repositories.document import DocumentRepository


class DocumentService:

    @staticmethod
    async def upload_document(
        file: UploadFile,
        user_id: str,
    ):

        # Create uploads folder if it doesn't exist
        os.makedirs("uploads", exist_ok=True)

        # Save file
        file_path = os.path.join("uploads", file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Create MongoDB document
        document = DocumentModel(
            user_id=user_id,
            file_name=file.filename,
            original_file_name=file.filename,
            file_type=file.content_type,
            file_size=os.path.getsize(file_path),
            file_path=file_path,
            upload_status="uploaded",
        )

        await DocumentRepository.create(document)

        return {
            "message": "Document uploaded successfully",
            "document": document,
        }

    @staticmethod
    async def get_documents(user_id: str):
        return await DocumentRepository.get_all(user_id)

    @staticmethod
    async def get_document(document_id: str):

        document = await DocumentRepository.get_by_id(document_id)

        if not document:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document not found",
            )

        return document

    @staticmethod
    async def delete_document(document_id: str):

        document = await DocumentRepository.get_by_id(document_id)

        if not document:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document not found",
            )

        # Delete physical file
        if os.path.exists(document.file_path):
            os.remove(document.file_path)

        await DocumentRepository.delete(document)

        return {
            "message": "Document deleted successfully",
        }
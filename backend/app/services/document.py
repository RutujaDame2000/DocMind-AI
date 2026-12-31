import os
import shutil

from fastapi import HTTPException, UploadFile, status

from app.models.document import DocumentModel
from app.repositories.document import DocumentRepository
from app.services.rag import RAGService
from fastapi.responses import FileResponse


class DocumentService:

    @staticmethod
    async def upload_document(
        file: UploadFile,
        user_id: str,
    ):
        os.makedirs("uploads", exist_ok=True)

        file_path = os.path.join("uploads", file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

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

        rag = RAGService()
        rag.ingest_document(
            file_path=file_path,
            document_id=str(document.id),
        )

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

        if os.path.exists(document.file_path):
            os.remove(document.file_path)

        await DocumentRepository.delete(document)

        return {
            "message": "Document deleted successfully",
        }

    @staticmethod
    async def rename_document(
        document_id: str,
        file_name: str,
    ):

        document = await DocumentRepository.get_by_id(
            document_id
        )

        if not document:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document not found.",
            )

        document.file_name = file_name

        await DocumentRepository.update(document)

        return {
            "message": "Document renamed successfully.",
            "document": {
                "id": str(document.id),
                "file_name": document.file_name,
            },
        }

    @staticmethod
    async def search_documents(
        user_id: str,
        query: str,
    ):

        documents = await DocumentRepository.search(
            user_id=user_id,
            query=query,
        )

        return [
            {
                "id": str(document.id),
                "file_name": document.file_name,
                "file_type": document.file_type,
                "uploaded_at": document.created_at,
            }
            for document in documents
        ]

    @staticmethod
    async def download_document(
        document_id: str,
    ):
        document = await DocumentRepository.get_by_id(
            document_id
        )

        if not document:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document not found.",
            )

        if not os.path.exists(document.file_path):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="File not found.",
            )

        return FileResponse(
            path=document.file_path,
            filename=document.original_file_name,
            media_type=document.file_type,
        )

    @staticmethod
    async def preview_document(
        document_id: str,
    ):
        document = await DocumentRepository.get_by_id(
            document_id
        )

        if not document:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document not found.",
            )

        if not os.path.exists(document.file_path):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="File not found.",
            )

        return FileResponse(
            path=document.file_path,
            media_type=document.file_type,
        )
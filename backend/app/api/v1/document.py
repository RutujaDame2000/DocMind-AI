from fastapi import APIRouter, File, UploadFile

from app.services.document import DocumentService

router = APIRouter(
    prefix="/documents",
    tags=["Documents"],
)


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
):
    return await DocumentService.upload_document(
        file=file,
        user_id="demo-user",
    )


@router.get("/")
async def get_documents():
    return await DocumentService.get_documents(
        user_id="demo-user",
    )


@router.get("/{document_id}")
async def get_document(
    document_id: str,
):
    return await DocumentService.get_document(
        document_id
    )


@router.delete("/{document_id}")
async def delete_document(
    document_id: str,
):
    return await DocumentService.delete_document(
        document_id
    )
export interface UploadDocument {
    _id: string;
    user_id: string;
    file_name: string;
    original_file_name: string;
    file_type: string;
    file_size: number;
    file_path: string;
    upload_status: string;
    created_at: string;
    updated_at: string;
}

export interface UploadResponse {
    message: string;
    document: UploadDocument;
}
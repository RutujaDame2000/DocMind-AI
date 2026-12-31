import client from "./client";
import { UploadResponse } from "@/types/upload";

export const uploadDocument = async (
    file: File
): Promise<UploadResponse> => {

    const formData = new FormData();

    formData.append("file", file);

    const { data } = await client.post<UploadResponse>(
        "/documents/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return data;
};
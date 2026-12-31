import client from "./client";

export const getDocuments = async () => {
    const { data } = await client.get("/documents/");
    return data;
};

export const getDocument = async (id: string) => {
    const { data } = await client.get(`/documents/${id}`);
    return data;
};

export const uploadDocument = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await client.post(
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

export const deleteDocument = async (id: string) => {
    const { data } = await client.delete(`/documents/${id}`);
    return data;
};

export const renameDocument = async (
    id: string,
    file_name: string
) => {
    const { data } = await client.patch(`/documents/${id}`, {
        file_name,
    });

    return data;
};

export const getSummary = async (id: string) => {
    const { data } = await client.get(
        `/documents/${id}/summary`
    );

    return data;
};

export const getPreviewUrl = (id: string) =>
    `${import.meta.env.VITE_API_URL}/documents/${id}/preview`;

export const getDownloadUrl = (id: string) =>
    `${import.meta.env.VITE_API_URL}/documents/${id}/download`;


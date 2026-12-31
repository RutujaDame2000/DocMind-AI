import client from "./client";

export async function getSummary(documentId: string) {
    const { data } = await client.get(
        `/documents/${documentId}/summary`
    );

    return data;
}
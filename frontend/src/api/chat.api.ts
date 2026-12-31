import client from "./client";

export interface ChatRequest {
    document_id: string;
    question: string;
}

export interface ChatResponse {
    question: string;
    answer: string;
    sources: {
        document: string;
        score: number;
    }[];
}

export async function askAI(
    request: ChatRequest,
): Promise<ChatResponse> {
    const { data } = await client.post(
        "/chat",
        request,
    );

    return data;
}

export async function getHistory(
    documentId: string,
) {
    const { data } = await client.get(
        `/chat/history/${documentId}`,
    );

    return data;
}

export async function clearHistory(
    documentId: string,
) {
    const { data } = await client.delete(
        `/chat/history/${documentId}`,
    );

    return data;
}
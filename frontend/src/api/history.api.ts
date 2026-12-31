import api from "./axios";

export async function getChatHistory(documentId: string) {
    const response = await api.get(`/chat/history/${documentId}`);
    return response.data;
}

export async function clearChatHistory(documentId: string) {
    const response = await api.delete(`/chat/history/${documentId}`);
    return response.data;
}
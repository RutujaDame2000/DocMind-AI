export interface DashboardStats {
    documents: number;
    chats: number;
    questions: number;
    responses: number;
}

export interface RecentDocument {
    id: string;
    name: string;
    uploadedAt: string;
    size: string;
}

export interface RecentChat {
    id: string;
    question: string;
    createdAt: string;
}
import { useQuery } from "@tanstack/react-query";

import { getChatHistory } from "@/api/history.api";

export function useChatHistory(documentId: string) {
    return useQuery({
        queryKey: ["chat-history", documentId],
        queryFn: () => getChatHistory(documentId),
        enabled: !!documentId,
    });
}
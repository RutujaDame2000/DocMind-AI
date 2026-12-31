import { useMutation, useQueryClient } from "@tanstack/react-query";

import { clearChatHistory } from "@/api/history.api";

export function useClearChat(documentId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => clearChatHistory(documentId),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["chat-history", documentId],
            });
        },
    });
}
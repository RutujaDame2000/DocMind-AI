import { useMutation } from "@tanstack/react-query";

import {
    askAI,
    ChatRequest,
} from "@/api/chat.api";

export function useChat() {
    return useMutation({
        mutationFn: (
            request: ChatRequest,
        ) => askAI(request),
    });
}
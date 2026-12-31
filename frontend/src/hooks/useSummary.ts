import { useQuery } from "@tanstack/react-query";

import { getSummary } from "@/api/summary.api";

export function useSummary(documentId: string) {
    return useQuery({
        queryKey: ["summary", documentId],
        queryFn: () => getSummary(documentId),
        enabled: false,
    });
}
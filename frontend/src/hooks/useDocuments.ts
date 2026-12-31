import { useQuery } from "@tanstack/react-query";

import {
    getDocument,
    getDocuments,
} from "@/api/document.api";

export function useDocuments() {
    return useQuery({
        queryKey: ["documents"],
        queryFn: async () => {
            console.log("Fetching documents...");

            const data = await getDocuments();

            console.log("Documents:", data);

            return data;
        },
    });
}

export function useDocument(id: string) {
    return useQuery({
        queryKey: ["document", id],
        enabled: !!id,
        queryFn: async () => {
            console.log("Fetching document:", id);

            const data = await getDocument(id);

            console.log("Document:", data);

            return data;
        },
    });
}
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { renameDocument } from "@/api/document.api";

export function useRenameDocument() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            file_name,
        }: {
            id: string;
            file_name: string;
        }) => renameDocument(id, file_name),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["documents"],
            });

            queryClient.invalidateQueries({
                queryKey: ["document"],
            });
        },
    });
}
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { uploadDocument } from "@/api/document.api";

export function useUploadDocument() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: uploadDocument,

        onSuccess: (response) => {
            queryClient.invalidateQueries({
                queryKey: ["documents"],
            });

            toast.success("Document uploaded successfully");

            console.log(response);
        },

        onError: (error: any) => {
            toast.error(
                error?.response?.data?.detail ||
                "Upload failed"
            );
        },
    });
}
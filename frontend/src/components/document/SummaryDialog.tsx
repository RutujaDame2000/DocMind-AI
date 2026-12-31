import { useEffect } from "react";

import CloseIcon from "@mui/icons-material/Close";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import {
    Alert,
    Box,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button,
    IconButton,
    Typography,
} from "@mui/material";

import { useSummary } from "@/hooks/useSummary";

interface Props {
    open: boolean;
    onClose: () => void;
    documentId: string;
    fileName: string;
}

export default function SummaryDialog({
    open,
    onClose,
    documentId,
    fileName,
}: Props) {
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
    } = useSummary(documentId);

    useEffect(() => {
        if (open) {
            refetch();
        }
    }, [open, refetch]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    <AutoAwesomeIcon color="primary" />

                    <Typography variant="h6">
                        AI Summary
                    </Typography>
                </Box>

                <IconButton onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    mb={3}
                >
                    {fileName}
                </Typography>

                {isLoading && (
                    <Box
                        sx={{
                            py: 8,
                            textAlign: "center",
                        }}
                    >
                        <CircularProgress />

                        <Typography mt={2}>
                            Generating AI summary...
                        </Typography>
                    </Box>
                )}

                {isError && (
                    <Alert severity="error">
                        {(error as Error)?.message ??
                            "Failed to generate summary."}
                    </Alert>
                )}

                {!isLoading && !isError && data && (
                    <Typography
                        sx={{
                            whiteSpace: "pre-wrap",
                            lineHeight: 1.8,
                        }}
                    >
                        {data.summary}
                    </Typography>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Close
                </Button>

                <Button
                    variant="contained"
                    onClick={() => refetch()}
                >
                    Regenerate
                </Button>
            </DialogActions>
        </Dialog>
    );
}
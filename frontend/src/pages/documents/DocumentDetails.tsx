import { useParams } from "react-router-dom";

import {
    Box,
    Button,
    CircularProgress,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import DownloadIcon from "@mui/icons-material/Download";

import ChatBox from "@/components/chat/ChatBox";
import {
    getDownloadUrl,
    getPreviewUrl,
} from "@/api/document.api";
import { useDocument } from "@/hooks/useDocuments";

export default function DocumentDetails() {
    const { id = "" } = useParams();

    const {
        data,
        isLoading,
        isError,
    } = useDocument(id);

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 10,
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !data) {
        return (
            <Box
                sx={{
                    textAlign: "center",
                    mt: 10,
                }}
            >
                <Typography variant="h5">
                    Document not found
                </Typography>
            </Box>
        );
    }

    return (
        <Stack spacing={4}>
            <Paper
                sx={{
                    p: 3,
                    borderRadius: 3,
                }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Box>
                        <Typography variant="h4">
                            {data.file_name}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            mt={1}
                        >
                            {data.file_type} •{" "}
                            {(data.file_size / 1024).toFixed(1)} KB
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<DownloadIcon />}
                        component="a"
                        href={getDownloadUrl(id)}
                    >
                        Download
                    </Button>
                </Stack>
            </Paper>

            <Paper
                sx={{
                    height: "75vh",
                    borderRadius: 3,
                    overflow: "hidden",
                }}
            >
                <iframe
                    src={getPreviewUrl(id)}
                    width="100%"
                    height="100%"
                    title="Document Preview"
                    style={{
                        border: "none",
                    }}
                />
            </Paper>

            {/* AI Chat */}
            <ChatBox documentId={id} />
        </Stack>
    );
}
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

import {
    Box,
    CircularProgress,
    Fade,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

interface Props {
    loading: boolean;
}

export default function UploadProgress({ loading }: Props) {
    return (
        <Fade in={loading}>
            <Paper
                elevation={2}
                sx={{
                    mt: 2,
                    p: 2,
                    borderRadius: 3,
                }}
            >
                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                >
                    {loading ? (
                        <CircularProgress size={28} />
                    ) : (
                        <CheckCircleIcon color="success" />
                    )}

                    <Box>
                        <Typography fontWeight={600}>
                            {loading
                                ? "Uploading document..."
                                : "Upload completed"}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Please wait while we process your document.
                        </Typography>
                    </Box>
                </Stack>
            </Paper>
        </Fade>
    );
}
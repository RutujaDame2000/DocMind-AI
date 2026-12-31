import DescriptionIcon from "@mui/icons-material/Description";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import StorageIcon from "@mui/icons-material/Storage";
import ChatIcon from "@mui/icons-material/Chat";
import SummarizeIcon from "@mui/icons-material/Summarize";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";

import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import { Document } from "@/types/document";

interface Props {
    document: Document;
}

function formatSize(size: number) {
    if (size < 1024) return `${size} B`;

    if (size < 1024 * 1024)
        return `${(size / 1024).toFixed(2)} KB`;

    return `${(size / 1024 / 1024).toFixed(2)} MB`;
}

export default function DocumentInfo({ document }: Props) {
    return (
        <Card
            sx={{
                borderRadius: 3,
                height: "100%",
            }}
        >
            <CardContent>
                <Stack spacing={3}>
                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >
                        Document Information
                    </Typography>

                    <Divider />

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >
                        <DescriptionIcon color="primary" />

                        <Box>
                            <Typography fontWeight={600}>
                                File Name
                            </Typography>

                            <Typography color="text.secondary">
                                {document.file_name}
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >
                        <InsertDriveFileIcon color="primary" />

                        <Box>
                            <Typography fontWeight={600}>
                                Type
                            </Typography>

                            <Chip
                                label={document.file_type}
                                color="primary"
                                size="small"
                            />
                        </Box>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >
                        <StorageIcon color="primary" />

                        <Box>
                            <Typography fontWeight={600}>
                                Size
                            </Typography>

                            <Typography color="text.secondary">
                                {formatSize(document.file_size)}
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >
                        <CalendarMonthIcon color="primary" />

                        <Box>
                            <Typography fontWeight={600}>
                                Uploaded
                            </Typography>

                            <Typography color="text.secondary">
                                {new Date(document.created_at).toLocaleString()}
                            </Typography>
                        </Box>
                    </Stack>

                    <Divider />

                    <Button
                        fullWidth
                        variant="contained"
                        startIcon={<ChatIcon />}
                    >
                        Chat with Document
                    </Button>

                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<SummarizeIcon />}
                    >
                        Generate Summary
                    </Button>

                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<DownloadIcon />}
                    >
                        Download
                    </Button>

                    <Button
                        fullWidth
                        variant="contained"
                        color="error"
                        startIcon={<DeleteIcon />}
                    >
                        Delete
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    );
}
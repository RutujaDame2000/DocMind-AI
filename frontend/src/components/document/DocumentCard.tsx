import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DescriptionIcon from "@mui/icons-material/Description";
import TextSnippetIcon from "@mui/icons-material/TextSnippet";
import ChatIcon from "@mui/icons-material/Chat";
import DeleteIcon from "@mui/icons-material/Delete";
import SummarizeIcon from "@mui/icons-material/Summarize";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import SummaryDialog from "./SummaryDialog";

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

import RenameDialog from "./RenameDialog";
import DeleteDialog from "./DeleteDialog";

import { Document } from "@/types/document";

interface Props {
    document: Document;
}

function formatSize(size: number): string {
    if (size < 1024) return `${size} B`;

    if (size < 1024 * 1024) {
        return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
}

function FileIcon({ type }: { type: string }) {
    if (type.includes("pdf")) {
        return (
            <PictureAsPdfIcon
                color="error"
                sx={{ fontSize: 52 }}
            />
        );
    }

    if (type.includes("word")) {
        return (
            <DescriptionIcon
                color="primary"
                sx={{ fontSize: 52 }}
            />
        );
    }

    return (
        <TextSnippetIcon
            color="success"
            sx={{ fontSize: 52 }}
        />
    );
}

export default function DocumentCard({ document }: Props) {
    const navigate = useNavigate();

    const [renameOpen, setRenameOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [summaryOpen, setSummaryOpen] = useState(false);

    const handleOpen = () => {
        navigate(`/documents/${document._id}`);
    };

    return (
        <>
            <Card
                onClick={handleOpen}
                sx={{
                    cursor: "pointer",
                    height: "100%",
                    borderRadius: 3,
                    transition: "all .25s ease",
                    "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: 8,
                    },
                }}
            >
                <CardContent
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                    }}
                >
                    <Stack spacing={2}>
                        <FileIcon type={document.file_type} />

                        <Typography
                            variant="h6"
                            sx={{
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                fontWeight: 600,
                            }}
                            title={
                                document.original_file_name ??
                                document.file_name
                            }
                        >
                            {document.original_file_name ??
                                document.file_name}
                        </Typography>

                        <Chip
                            label={document.file_type}
                            color="primary"
                            variant="outlined"
                            size="small"
                            sx={{
                                width: "fit-content",
                            }}
                        />

                        <Divider />

                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Size
                            </Typography>

                            <Typography sx={{ fontWeight: 600 }}>
                                {formatSize(document.file_size)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Uploaded
                            </Typography>

                            <Typography sx={{ fontWeight: 600 }}>
                                {formatDate(document.created_at)}
                            </Typography>
                        </Box>

                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                flexWrap: "wrap",
                                rowGap: 1,
                                mt: "auto",
                            }}
                        >
                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<VisibilityIcon />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpen();
                                }}
                            >
                                Preview
                            </Button>

                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<EditIcon />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setRenameOpen(true);
                                }}
                            >
                                Rename
                            </Button>

                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<SummarizeIcon />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSummaryOpen(true);
                                }}
                            >
                                Summary
                            </Button>

                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<ChatIcon />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // Next step
                                }}
                            >
                                Chat
                            </Button>

                            <Button
                                variant="outlined"
                                color="error"
                                size="small"
                                startIcon={<DeleteIcon />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setDeleteOpen(true);
                                }}
                            >
                                Delete
                            </Button>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>

            <RenameDialog
                open={renameOpen}
                onClose={() => setRenameOpen(false)}
                id={document._id}
                fileName={document.file_name}
            />

            <DeleteDialog
                open={deleteOpen}
                onClose={() => setDeleteOpen(false)}
                id={document._id}
                fileName={document.file_name}
            />
            <SummaryDialog
                open={summaryOpen}
                onClose={() => setSummaryOpen(false)}
                documentId={document._id}
                fileName={document.file_name}
            />
        </>
    );
}
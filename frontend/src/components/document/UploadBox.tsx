import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";

import {
    Alert,
    Box,
    Paper,
    Typography,
} from "@mui/material";

import UploadProgress from "./UploadProgress";

import { useUploadDocument } from "@/hooks/useUploadDocument";

export default function UploadBox() {
    const uploadMutation = useUploadDocument();

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (!acceptedFiles.length) {
                return;
            }

            uploadMutation.mutate(acceptedFiles[0]);
        },
        [uploadMutation]
    );

    const {
        getRootProps,
        getInputProps,
        isDragActive,
    } = useDropzone({
        onDrop,
        multiple: false,
        maxFiles: 1,
        maxSize: 20 * 1024 * 1024,

        accept: {
            "application/pdf": [".pdf"],
            "text/plain": [".txt"],
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
                [".docx"],
        },

        disabled: uploadMutation.isPending,
    });

    return (
        <Box
            sx={{
                marginBottom: 4,
            }}
        >
            <Paper
                {...getRootProps()}
                elevation={0}
                sx={{
                    padding: 6,
                    textAlign: "center",
                    cursor: uploadMutation.isPending
                        ? "not-allowed"
                        : "pointer",

                    border: "2px dashed",
                    borderColor: isDragActive
                        ? "primary.main"
                        : "grey.400",

                    borderRadius: 3,

                    backgroundColor: isDragActive
                        ? "rgba(25,118,210,0.08)"
                        : "background.paper",

                    transition: "all .25s ease",

                    "&:hover": {
                        borderColor: "primary.main",
                        backgroundColor: "action.hover",
                    },
                }}
            >
                <input {...getInputProps()} />

                <CloudUploadIcon
                    color="primary"
                    sx={{
                        fontSize: 72,
                        marginBottom: 2,
                    }}
                />

                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 700,
                        marginBottom: 1,
                    }}
                >
                    {isDragActive
                        ? "Drop your file here"
                        : "Drag & Drop your document"}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Supported files
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        marginTop: 1,
                        fontWeight: 600,
                    }}
                >
                    PDF • DOCX • TXT
                </Typography>

                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                        display: "block",
                        marginTop: 1,
                    }}
                >
                    Maximum size: 20 MB
                </Typography>
            </Paper>

            {uploadMutation.isPending && (
                <Box
                    sx={{
                        marginTop: 2,
                    }}
                >
                    <UploadProgress loading />
                </Box>
            )}

            {uploadMutation.isSuccess && (
                <Alert
                    severity="success"
                    sx={{
                        marginTop: 2,
                    }}
                >
                    Document uploaded successfully.
                </Alert>
            )}

            {uploadMutation.isError && (
                <Alert
                    severity="error"
                    sx={{
                        marginTop: 2,
                    }}
                >
                    Failed to upload document. Please try again.
                </Alert>
            )}
        </Box>
    );
}
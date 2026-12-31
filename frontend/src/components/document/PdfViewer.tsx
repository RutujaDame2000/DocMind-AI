import {
    Box,
    Paper,
    Typography,
} from "@mui/material";

import { Document } from "@/types/document";

interface Props {
    document: Document;
}

export default function PdfViewer({
    document,
}: Props) {
    return (
        <Paper
            sx={{
                height: "80vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 3,
            }}
        >
            <Box textAlign="center">
                <Typography variant="h5">
                    PDF Preview
                </Typography>

                <Typography color="text.secondary">
                    {document.file_name}
                </Typography>

                <Typography sx={{ mt: 2 }}>
                    PDF rendering will be added next.
                </Typography>
            </Box>
        </Paper>
    );
}
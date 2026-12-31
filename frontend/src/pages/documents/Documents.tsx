import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import UploadBox from "@/components/document/UploadBox";
import DocumentGrid from "@/components/document/DocumentGrid";

export default function Documents() {
    console.log("Documents Page Rendered");

    return (
        <Container
            maxWidth="xl"
            sx={{
                py: 4,
            }}
        >
            <Stack spacing={4}>
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 700,
                    }}
                >
                    Documents
                </Typography>

                <UploadBox />

                <DocumentGrid />
            </Stack>
        </Container>
    );
}
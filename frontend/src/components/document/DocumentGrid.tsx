import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";

import EmptyState from "@/components/common/EmptyState";
import { useDocuments } from "@/hooks/useDocuments";
import DocumentCard from "./DocumentCard";

export default function DocumentGrid() {
    const { data, isLoading } = useDocuments();

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 6,
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (!data || data.length === 0) {
        return (
            <EmptyState
                title="No documents found"
                description="Upload your first document."
            />
        );
    }

    return (
        <Grid container spacing={3}>
            {data.map((document) => (
                <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    lg={3}
                    key={document._id}
                >
                    <DocumentCard document={document} />
                </Grid>
            ))}
        </Grid>
    );
}
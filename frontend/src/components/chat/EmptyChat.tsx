import SmartToyIcon from "@mui/icons-material/SmartToy";

import {
    Box,
    Typography,
} from "@mui/material";

export default function EmptyChat() {
    return (
        <Box
            sx={{
                height: 500,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "text.secondary",
            }}
        >
            <SmartToyIcon
                sx={{
                    fontSize: 70,
                    mb: 2,
                    color: "primary.main",
                }}
            />

            <Typography
                variant="h5"
                fontWeight={600}
            >
                Ask anything about this document
            </Typography>

            <Typography mt={1}>
                AI will answer using your uploaded file.
            </Typography>
        </Box>
    );
}
import { Avatar, Box, Paper, Stack } from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToy";

export default function TypingIndicator() {
    return (
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Avatar
                sx={{
                    bgcolor: "primary.main",
                }}
            >
                <SmartToyIcon />
            </Avatar>

            <Paper
                elevation={0}
                sx={{
                    px: 3,
                    py: 2,
                    borderRadius: 3,
                    bgcolor: "#f5f7fb",
                }}
            >
                <Stack direction="row" spacing={1}>
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#1976d2",
                            animation: "blink 1.2s infinite",
                        }}
                    />

                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#1976d2",
                            animation: "blink 1.2s infinite .2s",
                        }}
                    />

                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#1976d2",
                            animation: "blink 1.2s infinite .4s",
                        }}
                    />
                </Stack>

                <style>
                    {`
                    @keyframes blink{
                        0%{opacity:.2}
                        50%{opacity:1}
                        100%{opacity:.2}
                    }
                    `}
                </style>
            </Paper>
        </Stack>
    );
}

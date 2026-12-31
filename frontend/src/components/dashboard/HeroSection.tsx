import {
    AutoAwesomeRounded,
    ChatRounded,
    CloudUploadRounded,
} from "@mui/icons-material";

import {
    Box,
    Button,
    Chip,
    Stack,
    Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

export default function HeroSection() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                p: 5,
                borderRadius: 5,
                color: "#fff",
                background:
                    "linear-gradient(135deg,#2563EB 0%,#7C3AED 100%)",
                position: "relative",
                overflow: "hidden",
                mb: 4,

                "&::before": {
                    content: '""',
                    position: "absolute",
                    right: -80,
                    top: -80,
                    width: 250,
                    height: 250,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,.08)",
                },

                "&::after": {
                    content: '""',
                    position: "absolute",
                    left: -60,
                    bottom: -60,
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,.06)",
                },
            }}
        >
            <Stack
                direction={{
                    xs: "column",
                    md: "row",
                }}
                justifyContent="space-between"
                spacing={4}
            >
                <Box sx={{ zIndex: 2 }}>
                    <Chip
                        icon={<AutoAwesomeRounded />}
                        label="AI Powered Workspace"
                        sx={{
                            bgcolor: "rgba(255,255,255,.15)",
                            color: "#fff",
                            mb: 2,
                        }}
                    />

                    <Typography
                        variant="h3"
                        fontWeight={800}
                        mb={2}
                    >
                        Welcome back, Rutuja 👋
                    </Typography>

                    <Typography
                        sx={{
                            opacity: .9,
                            maxWidth: 650,
                            fontSize: 18,
                            lineHeight: 1.8,
                            mb: 4,
                        }}
                    >
                        Upload documents, chat with AI,
                        summarize files, extract insights,
                        and manage everything from one place.
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2}
                    >
                        <Button
                            variant="contained"
                            color="inherit"
                            startIcon={
                                <CloudUploadRounded />
                            }
                            onClick={() =>
                                navigate("/documents")
                            }
                            sx={{
                                color: "#2563EB",
                                fontWeight: 700,
                            }}
                        >
                            Upload Document
                        </Button>

                        <Button
                            variant="outlined"
                            startIcon={<ChatRounded />}
                            onClick={() =>
                                navigate("/chat")
                            }
                            sx={{
                                color: "#fff",
                                borderColor:
                                    "rgba(255,255,255,.4)",

                                "&:hover": {
                                    borderColor: "#fff",
                                    bgcolor:
                                        "rgba(255,255,255,.08)",
                                },
                            }}
                        >
                            Start Chat
                        </Button>
                    </Stack>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 200,
                    }}
                >
                    <AutoAwesomeRounded
                        sx={{
                            fontSize: 130,
                            opacity: .18,
                        }}
                    />
                </Box>
            </Stack>
        </Box>
    );
}
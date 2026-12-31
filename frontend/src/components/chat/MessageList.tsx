import { useEffect, useRef } from "react";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import TypingIndicator from "./TypingIndicator";

import {
    Box,
    Chip,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import MessageBubble from "./MessageBubble";

interface Message {
    role: "user" | "assistant";
    content: string;
    created_at?: string;
}

interface Props {
    messages: Message[];
    loading?: boolean;
}

export default function MessageList({
    messages,
    loading = false,
}: Props) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    if (messages.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    height: 520,
                    borderRadius: 4,
                    border: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background:
                        "linear-gradient(to bottom,#fafafa,#ffffff)",
                }}
            >
                <Stack
                    spacing={3}
                    alignItems="center"
                    textAlign="center"
                    sx={{
                        px: 4,
                    }}
                >
                    <Box
                        sx={{
                            width: 90,
                            height: 90,
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            background:
                                "linear-gradient(135deg,#1976d2,#64b5f6)",
                            color: "#fff",
                            boxShadow:
                                "0 12px 30px rgba(25,118,210,.3)",
                        }}
                    >
                        <AutoAwesomeRoundedIcon
                            sx={{
                                fontSize: 42,
                            }}
                        />
                    </Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        Welcome to DocMind AI
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            maxWidth: 520,
                            lineHeight: 1.8,
                        }}
                    >
                        Ask anything about your uploaded
                        document. AI will answer only from the
                        document content using Retrieval
                        Augmented Generation (RAG).
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={1}
                        flexWrap="wrap"
                        justifyContent="center"
                        useFlexGap
                    >
                        <Chip
                            label="Summarize this document"
                            clickable
                        />

                        <Chip
                            label="What are my skills?"
                            clickable
                        />

                        <Chip
                            label="Explain my experience"
                            clickable
                        />

                        <Chip
                            label="List my projects"
                            clickable
                        />

                        <Chip
                            label="Find certifications"
                            clickable
                        />
                    </Stack>
                </Stack>
            </Paper>
        );
    }

    return (
        <Paper
            elevation={0}
            sx={{
                height: 520,
                overflowY: "auto",
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "#fafafa",
                px: 3,
                py: 2,

                "&::-webkit-scrollbar": {
                    width: 8,
                },

                "&::-webkit-scrollbar-thumb": {
                    background: "#c5c5c5",
                    borderRadius: 10,
                },

                "&::-webkit-scrollbar-thumb:hover": {
                    background: "#9e9e9e",
                },
            }}
        >
            <Stack spacing={2}>
                {messages.map((message, index) => (
                    <MessageBubble
                        key={index}
                        message={message}
                    />
                ))}

                {loading && <TypingIndicator />}

                <div ref={bottomRef} />
            </Stack>
        </Paper>
    );
}


import { useEffect, useState } from "react";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import {
    Box,
    Button,
    CircularProgress,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import ChatInput from "./ChatInput";
import MessageList from "./MessageList";

import { useChat } from "@/hooks/useChat";
import { useChatHistory } from "@/hooks/useChatHistory";
import { useClearChat } from "@/hooks/useClearChat";

interface Props {
    documentId: string;
}

interface Message {
    role: "user" | "assistant";
    content: string;
    created_at?: string;
}

export default function ChatBox({
    documentId,
}: Props) {
    const [messages, setMessages] = useState<Message[]>([]);

    const chatMutation = useChat();

    const historyQuery = useChatHistory(documentId);

    const clearMutation = useClearChat(documentId);

    useEffect(() => {
        if (!historyQuery.data) return;

        const formatted: Message[] =
            historyQuery.data.flatMap((item: any) => [
                {
                    role: "user",
                    content: item.question,
                    created_at: item.created_at,
                },
                {
                    role: "assistant",
                    content: item.answer,
                    created_at: item.created_at,
                },
            ]);

        setMessages(formatted);
    }, [historyQuery.data]);

    const handleSend = (question: string) => {
        const userMessage: Message = {
            role: "user",
            content: question,
            created_at: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, userMessage]);

        chatMutation.mutate(
            {
                document_id: documentId,
                question,
            },
            {
                onSuccess: (response) => {
                    setMessages((prev) => [
                        ...prev,
                        {
                            role: "assistant",
                            content: response.answer,
                            created_at: new Date().toISOString(),
                        },
                    ]);
                },
            }
        );
    };

    const handleClear = () => {
        clearMutation.mutate(undefined, {
            onSuccess: () => setMessages([]),
        });
    };

    if (historyQuery.isLoading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                py={8}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Paper
            elevation={0}
            sx={{
                mt: 4,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                overflow: "hidden",
            }}
        >
            {/* Header */}

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{
                    px: 3,
                    py: 2,
                    background:
                        "linear-gradient(to right,#ffffff,#fafafa)",
                }}
            >
                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                >
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            background:
                                "linear-gradient(135deg,#1976d2,#64b5f6)",
                            color: "#fff",
                        }}
                    >
                        <AutoAwesomeRoundedIcon />
                    </Box>

                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            DocMind AI Assistant
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Ask anything about your document
                        </Typography>
                    </Box>
                </Stack>

                <Button
                    variant="contained"
                    color="error"
                    startIcon={
                        <DeleteOutlineRoundedIcon />
                    }
                    onClick={handleClear}
                    disabled={
                        clearMutation.isPending ||
                        messages.length === 0
                    }
                    sx={{
                        borderRadius: 3,
                        textTransform: "none",
                        px: 3,
                    }}
                >
                    Clear Chat
                </Button>
            </Stack>

            <Divider />

            {/* Conversation */}

            <Box
                sx={{
                    p: 3,
                }}
            >
                <MessageList
                    messages={messages}
                    loading={chatMutation.isPending}
                />
            </Box>

            <Divider />

            {/* Input */}

            <Box
                sx={{
                    p: 3,
                    bgcolor: "#fff",
                }}
            >
                <ChatInput
                    loading={chatMutation.isPending}
                    onSend={handleSend}
                />
            </Box>
        </Paper>
    );
}
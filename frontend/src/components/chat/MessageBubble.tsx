import { useState } from "react";

import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
    Avatar,
    Box,
    Fade,
    IconButton,
    Paper,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";

interface Message {
    role: "user" | "assistant";
    content: string;
    created_at?: string;
}

interface Props {
    message: Message;
}

export default function MessageBubble({ message }: Props) {
    const [copied, setCopied] = useState(false);

    const isUser = message.role === "user";

    const handleCopy = async () => {
        await navigator.clipboard.writeText(message.content);

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 1500);
    };

    return (
        <Fade in timeout={350}>
            <Stack
                direction="row"
                spacing={2}
                justifyContent={isUser ? "flex-end" : "flex-start"}
                sx={{ mb: 3 }}
            >
                {!isUser && (
                    <Avatar
                        sx={{
                            width: 42,
                            height: 42,
                            background:
                                "linear-gradient(135deg,#1976d2,#42a5f5)",
                        }}
                    >
                        <SmartToyRoundedIcon />
                    </Avatar>
                )}

                <Box
                    sx={{
                        maxWidth: {
                            xs: "90%",
                            md: "75%",
                        },
                    }}
                >
                    <Paper
                        elevation={0}
                        sx={{
                            px: 2.5,
                            py: 2,
                            borderRadius: 4,
                            bgcolor: isUser ? "#1976d2" : "#ffffff",
                            color: isUser ? "#fff" : "#222",
                            border: isUser
                                ? "none"
                                : "1px solid #e5e7eb",
                            transition: ".25s",
                            "&:hover": {
                                boxShadow: isUser
                                    ? "0 6px 20px rgba(25,118,210,.25)"
                                    : "0 6px 20px rgba(0,0,0,.08)",
                            },
                        }}
                    >
                        <Box
                            sx={{
                                wordBreak: "break-word",

                                "& p": {
                                    my: 1,
                                    lineHeight: 1.8,
                                },

                                "& ul,& ol": {
                                    pl: 3,
                                    my: 1,
                                },

                                "& li": {
                                    mb: .5,
                                },

                                "& h1,& h2,& h3": {
                                    mt: 2,
                                    mb: 1,
                                    fontWeight: 700,
                                },

                                "& code": {
                                    background: "#ECEFF1",
                                    color: "#d81b60",
                                    px: .8,
                                    py: .2,
                                    borderRadius: 1,
                                    fontFamily: "monospace",
                                    fontSize: 14,
                                },

                                "& pre": {
                                    background: "#1e1e1e",
                                    color: "#fff",
                                    borderRadius: 2,
                                    p: 2,
                                    overflowX: "auto",
                                },

                                "& pre code": {
                                    background: "transparent",
                                    color: "#fff",
                                    padding: 0,
                                },

                                "& table": {
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    my: 2,
                                },

                                "& th": {
                                    bgcolor: "#f5f5f5",
                                    fontWeight: 700,
                                },

                                "& th,& td": {
                                    border: "1px solid #ddd",
                                    padding: "10px",
                                },
                            }}
                        >
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {message.content}
                            </ReactMarkdown>
                        </Box>
                    </Paper>

                    <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{
                            mt: .8,
                            px: 1,
                        }}
                    >
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {message.created_at
                                ? new Date(
                                      message.created_at
                                  ).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                  })
                                : ""}
                        </Typography>

                        {!isUser && (
                            <Tooltip
                                title={copied ? "Copied" : "Copy"}
                            >
                                <IconButton
                                    size="small"
                                    onClick={handleCopy}
                                    sx={{
                                        opacity: .6,
                                        "&:hover": {
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    {copied ? (
                                        <CheckRoundedIcon
                                            color="success"
                                            fontSize="small"
                                        />
                                    ) : (
                                        <ContentCopyRoundedIcon
                                            fontSize="small"
                                        />
                                    )}
                                </IconButton>
                            </Tooltip>
                        )}
                    </Stack>
                </Box>

                {isUser && (
                    <Avatar
                        sx={{
                            width: 42,
                            height: 42,
                            bgcolor: "#43A047",
                        }}
                    >
                        <PersonRoundedIcon />
                    </Avatar>
                )}
            </Stack>
        </Fade>
    );
}
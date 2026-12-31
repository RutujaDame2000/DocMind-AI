import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

import {
    Avatar,
    Box,
    IconButton,
    Paper,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";

interface Props {
    role: "user" | "assistant";
    content: string;
}

export default function MessageItem({
    role,
    content,
}: Props) {
    const isUser = role === "user";

    const handleCopy = async () => {
        await navigator.clipboard.writeText(content);
    };

    return (
        <Stack
            direction="row"
            spacing={2}
            justifyContent={isUser ? "flex-end" : "flex-start"}
            sx={{
                mb: 2,
            }}
        >
            {!isUser && (
                <Avatar
                    sx={{
                        bgcolor: "primary.main",
                    }}
                >
                    <SmartToyIcon />
                </Avatar>
            )}

            <Paper
                elevation={1}
                sx={{
                    p: 2,
                    maxWidth: "75%",
                    borderRadius: 3,
                    bgcolor: isUser
                        ? "primary.main"
                        : "grey.100",
                    color: isUser
                        ? "#fff"
                        : "text.primary",
                }}
            >
                <Typography
                    sx={{
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                        lineHeight: 1.8,
                    }}
                >
                    {content}
                </Typography>

                {!isUser && (
                    <Box
                        display="flex"
                        justifyContent="flex-end"
                        mt={1}
                    >
                        <Tooltip title="Copy">
                            <IconButton
                                size="small"
                                onClick={handleCopy}
                            >
                                <ContentCopyIcon
                                    fontSize="small"
                                />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )}
            </Paper>

            {isUser && (
                <Avatar
                    sx={{
                        bgcolor: "secondary.main",
                    }}
                >
                    <PersonIcon />
                </Avatar>
            )}
        </Stack>
    );
}
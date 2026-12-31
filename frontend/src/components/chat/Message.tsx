import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";

import {
    Avatar,
    Box,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import { Message as ChatMessage } from "@/types/chat";

interface Props {
    message: ChatMessage;
}

export default function Message({
    message,
}: Props) {
    const isUser = message.role === "user";

    return (
        <Stack
            direction="row"
            spacing={2}
            justifyContent={
                isUser ? "flex-end" : "flex-start"
            }
            sx={{
                mb: 2,
            }}
        >
            {!isUser && (
                <Avatar>
                    <SmartToyIcon />
                </Avatar>
            )}

            <Paper
                elevation={2}
                sx={{
                    p: 2,
                    maxWidth: "75%",
                    bgcolor: isUser
                        ? "primary.main"
                        : "grey.100",
                    color: isUser
                        ? "white"
                        : "text.primary",
                    borderRadius: 3,
                }}
            >
                <Typography
                    sx={{
                        whiteSpace: "pre-wrap",
                    }}
                >
                    {message.content}
                </Typography>
            </Paper>

            {isUser && (
                <Avatar>
                    <PersonIcon />
                </Avatar>
            )}
        </Stack>
    );
}
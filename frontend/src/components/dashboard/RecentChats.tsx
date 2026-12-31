import ChatRoundedIcon from "@mui/icons-material/ChatRounded";

import {
    Avatar,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

const chats = [
    {
        id: 1,
        question: "Summarize this resume",
        time: "2 min ago",
    },
    {
        id: 2,
        question: "What are my skills?",
        time: "15 min ago",
    },
    {
        id: 3,
        question: "Explain my projects",
        time: "Yesterday",
    },
    {
        id: 4,
        question: "Generate interview questions",
        time: "Yesterday",
    },
];

export default function RecentChats() {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                height: "100%",
            }}
        >
            <Typography variant="h6" fontWeight={700} mb={3}>
                Recent Chats
            </Typography>

            <Stack spacing={2}>
                {chats.map((chat) => (
                    <Stack
                        key={chat.id}
                        direction="row"
                        spacing={2}
                        alignItems="center"
                        sx={{
                            p: 2,
                            borderRadius: 3,
                            transition: ".25s",

                            "&:hover": {
                                bgcolor: "grey.100",
                            },
                        }}
                    >
                        <Avatar
                            sx={{
                                bgcolor: "#43a047",
                            }}
                        >
                            <ChatRoundedIcon />
                        </Avatar>

                        <Stack>
                            <Typography fontWeight={600}>
                                {chat.question}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {chat.time}
                            </Typography>
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        </Paper>
    );
}
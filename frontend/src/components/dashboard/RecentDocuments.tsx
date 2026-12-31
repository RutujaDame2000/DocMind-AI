import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import {
    Avatar,
    Box,
    IconButton,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

const documents = [
    {
        id: 1,
        name: "Resume.pdf",
        size: "2.4 MB",
        date: "Today",
    },
    {
        id: 2,
        name: "Project Proposal.docx",
        size: "1.1 MB",
        date: "Yesterday",
    },
    {
        id: 3,
        name: "System Design.pdf",
        size: "4.8 MB",
        date: "2 days ago",
    },
    {
        id: 4,
        name: "Research Notes.pdf",
        size: "850 KB",
        date: "Last week",
    },
];

export default function RecentDocuments() {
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
                Recent Documents
            </Typography>

            <Stack spacing={2}>
                {documents.map((doc) => (
                    <Stack
                        key={doc.id}
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{
                            p: 2,
                            borderRadius: 3,
                            transition: ".25s",
                            cursor: "pointer",

                            "&:hover": {
                                bgcolor: "grey.100",
                            },
                        }}
                    >
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar
                                sx={{
                                    bgcolor: "#1976d2",
                                }}
                            >
                                <DescriptionRoundedIcon />
                            </Avatar>

                            <Box>
                                <Typography fontWeight={600}>
                                    {doc.name}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {doc.size} • {doc.date}
                                </Typography>
                            </Box>
                        </Stack>

                        <IconButton>
                            <ArrowForwardRoundedIcon />
                        </IconButton>
                    </Stack>
                ))}
            </Stack>
        </Paper>
    );
}
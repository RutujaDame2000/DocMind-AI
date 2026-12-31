import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

import {
    Avatar,
    Box,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

interface StatCardProps {
    title: string;
    value: string;
    subtitle: string;
    icon: React.ReactNode;
    color: string;
}

function StatCard({
    title,
    value,
    subtitle,
    icon,
    color,
}: StatCardProps) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                transition: ".25s",
                cursor: "pointer",

                "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 35px rgba(0,0,0,.08)",
                },
            }}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Box>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {title}
                    </Typography>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                        mt={1}
                    >
                        {value}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="success.main"
                        mt={1}
                    >
                        {subtitle}
                    </Typography>
                </Box>

                <Avatar
                    sx={{
                        bgcolor: color,
                        width: 58,
                        height: 58,
                    }}
                >
                    {icon}
                </Avatar>
            </Stack>
        </Paper>
    );
}

export default function StatsCards() {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    lg: "repeat(4,1fr)",
                },
                gap: 3,
            }}
        >
            <StatCard
                title="Documents"
                value="12"
                subtitle="+2 Today"
                color="#1976d2"
                icon={<DescriptionRoundedIcon />}
            />

            <StatCard
                title="AI Chats"
                value="148"
                subtitle="+12 Today"
                color="#2e7d32"
                icon={<ChatRoundedIcon />}
            />

            <StatCard
                title="AI Responses"
                value="624"
                subtitle="Generated"
                color="#7b1fa2"
                icon={<AutoAwesomeRoundedIcon />}
            />

            <StatCard
                title="Storage"
                value="86 MB"
                subtitle="Available"
                color="#ef6c00"
                icon={<StorageRoundedIcon />}
            />
        </Box>
    );
}
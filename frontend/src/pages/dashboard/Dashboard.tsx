import {
    Box,
    Typography,
    Paper,
} from "@mui/material";

import HeroSection from "@/components/dashboard/HeroSection";
import StatsCards from "@/components/dashboard/StatsCards";
import ActivityChart from "@/components/dashboard/ActivityChart";
import RecentDocuments from "@/components/dashboard/RecentDocuments";
import RecentChats from "@/components/dashboard/RecentChats";
import QuickActions from "@/components/dashboard/QuickActions";

export default function Dashboard() {
    return (
        <Box
            sx={{
                p: 4,
                bgcolor: "#f7f9fc",
                minHeight: "100vh",
            }}
        >
            {/* Page Header */}

            <Box mb={4}>
                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Dashboard
                </Typography>

                <Typography
                    color="text.secondary"
                    mt={1}
                >
                    Welcome back 👋
                    Manage your documents and AI conversations.
                </Typography>
            </Box>

            {/* Hero */}

            <Box mb={4}>
                <HeroSection />
            </Box>

            {/* Stats */}

            <Box mb={4}>
                <StatsCards />
            </Box>

            {/* Middle Section */}

            <Box
                sx={{
                    p: 3,
                    bgcolor: "white",
                    borderRadius: 3,
                }}
            >
                <Typography variant="h5">
                    Dashboard Working ✅
                </Typography>
            </Box>

            {/* Bottom */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "1fr 1fr",
                    },
                    gap: 3,
                }}
            >
                <RecentDocuments />

                <RecentChats />
            </Box>

            {/* Footer */}

            <Paper
                elevation={0}
                sx={{
                    mt: 5,
                    p: 2,
                    textAlign: "center",
                    borderRadius: 3,
                    bgcolor: "transparent",
                }}
            >
                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    DocMind AI • Powered by FastAPI • React • RAG • MongoDB
                </Typography>
            </Paper>
        </Box>
    );
}
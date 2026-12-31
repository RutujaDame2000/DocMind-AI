import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

import {
    Box,
    LinearProgress,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

const data = [
    { day: "Mon", uploads: 30 },
    { day: "Tue", uploads: 55 },
    { day: "Wed", uploads: 70 },
    { day: "Thu", uploads: 42 },
    { day: "Fri", uploads: 90 },
    { day: "Sat", uploads: 60 },
    { day: "Sun", uploads: 75 },
];

export default function ActivityChart() {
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
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >
                <Box>
                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        Weekly Activity
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Uploads & AI usage this week
                    </Typography>
                </Box>

                <TrendingUpRoundedIcon
                    color="primary"
                    fontSize="large"
                />
            </Stack>

            <Stack spacing={2.5}>
                {data.map((item) => (
                    <Box key={item.day}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            mb={0.5}
                        >
                            <Typography
                                fontWeight={600}
                            >
                                {item.day}
                            </Typography>

                            <Typography
                                color="text.secondary"
                            >
                                {item.uploads}%
                            </Typography>
                        </Stack>

                        <LinearProgress
                            variant="determinate"
                            value={item.uploads}
                            sx={{
                                height: 10,
                                borderRadius: 10,
                            }}
                        />
                    </Box>
                ))}
            </Stack>
        </Paper>
    );
}

import UploadRoundedIcon from "@mui/icons-material/UploadRounded";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

import {
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

export default function QuickActions() {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Typography
                variant="h6"
                fontWeight={700}
                mb={3}
            >
                Quick Actions
            </Typography>

            <Stack spacing={2}>
                <Button
                    fullWidth
                    variant="contained"
                    startIcon={<UploadRoundedIcon />}
                >
                    Upload Document
                </Button>

                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<ChatRoundedIcon />}
                >
                    Start New Chat
                </Button>

                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<DescriptionRoundedIcon />}
                >
                    View Documents
                </Button>

                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<SettingsRoundedIcon />}
                >
                    Settings
                </Button>
            </Stack>
        </Paper>
    );
}
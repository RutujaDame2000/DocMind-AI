import { ReactNode } from "react";

import {
    Paper,
    Typography,
    Box,
} from "@mui/material";

interface Props {
    title?: string;
    subtitle?: string;
    action?: ReactNode;
    children: ReactNode;
    height?: number | string;
    padding?: number;
}

export default function AppCard({
    title,
    subtitle,
    action,
    children,
    height = "100%",
    padding = 3,
}: Props) {
    return (
        <Paper
            elevation={0}
            sx={{
                height,
                p: padding,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                transition: "all .25s ease",

                "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow:
                        "0 12px 35px rgba(15,23,42,.08)",
                },
            }}
        >
            {(title || subtitle || action) && (
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={3}
                >
                    <Box>
                        {title && (
                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                {title}
                            </Typography>
                        )}

                        {subtitle && (
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {subtitle}
                            </Typography>
                        )}
                    </Box>

                    {action}
                </Box>
            )}

            {children}
        </Paper>
    );
}
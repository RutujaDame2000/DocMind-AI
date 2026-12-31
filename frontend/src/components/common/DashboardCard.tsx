import { ReactNode } from "react";

import { Paper } from "@mui/material";

interface DashboardCardProps {
    children: ReactNode;
}

export default function DashboardCard({
    children,
}: DashboardCardProps) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "#fff",
                transition: "all .25s ease",

                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow:
                        "0 15px 40px rgba(0,0,0,.08)",
                },
            }}
        >
            {children}
        </Paper>
    );
}
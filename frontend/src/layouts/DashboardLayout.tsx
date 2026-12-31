import { useState } from "react";
import {
    Outlet,
    useLocation,
    useNavigate,
} from "react-router-dom";

import {
    AppBar,
    Avatar,
    Badge,
    Box,
    CssBaseline,
    Divider,
    Drawer,
    IconButton,
    InputBase,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Paper,
    Toolbar,
    Typography,
} from "@mui/material";

import {
    DashboardRounded,
    DescriptionRounded,
    MenuRounded,
    NotificationsRounded,
    SearchRounded,
    AutoAwesomeRounded,
} from "@mui/icons-material";

const drawerWidth = 270;

const menus = [
    {
        title: "Dashboard",
        icon: <DashboardRounded />,
        path: "/dashboard",
    },
    {
        title: "Documents",
        icon: <DescriptionRounded />,
        path: "/documents",
    },
];

export default function DashboardLayout() {
    console.log("DashboardLayout Rendered");

    const navigate = useNavigate();
    const location = useLocation();

    console.log("Current Route:", location.pathname);

    const [mobileOpen, setMobileOpen] =
        useState(false);

    const drawer = (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#fff",
            }}
        >
            <Toolbar>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <Avatar
                        sx={{
                            bgcolor: "primary.main",
                        }}
                    >
                        <AutoAwesomeRounded />
                    </Avatar>

                    <Box>
                        <Typography
                            sx={{
                                fontWeight: 700,
                                fontSize: 22,
                            }}
                        >
                            DocMind AI
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            AI Assistant
                        </Typography>
                    </Box>
                </Box>
            </Toolbar>

            <Divider />

            <List sx={{ mt: 2 }}>
                {menus.map((item) => (
                    <ListItemButton
                        key={item.path}
                        selected={
                            location.pathname ===
                            item.path
                        }
                        onClick={() =>
                            navigate(item.path)
                        }
                        sx={{
                            mx: 2,
                            mb: 1,
                            borderRadius: 3,

                            "&.Mui-selected": {
                                bgcolor:
                                    "primary.main",
                                color: "#fff",

                                "& .MuiListItemIcon-root":
                                    {
                                        color: "#fff",
                                    },
                            },
                        }}
                    >
                        <ListItemIcon>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText
                            primary={item.title}
                        />
                    </ListItemButton>
                ))}
            </List>

            <Box flexGrow={1} />

            <Divider />

            <Box p={2}>
                <Paper
                    sx={{
                        p: 2,
                        bgcolor: "primary.main",
                        color: "#fff",
                        borderRadius: 3,
                    }}
                >
                    <Typography
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        Rutuja
                    </Typography>

                    <Typography variant="body2">
                        Premium User
                    </Typography>
                </Paper>
            </Box>
        </Box>
    );

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                bgcolor: "#f5f7fb",
            }}
        >
            <CssBaseline />

            {/* Mobile Drawer */}

            <Drawer
                open={mobileOpen}
                onClose={() =>
                    setMobileOpen(false)
                }
                variant="temporary"
                sx={{
                    display: {
                        xs: "block",
                        md: "none",
                    },
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                    },
                }}
            >
                {drawer}
            </Drawer>

            {/* Desktop Drawer */}

            <Drawer
                variant="permanent"
                open
                sx={{
                    display: {
                        xs: "none",
                        md: "block",
                    },
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        border: "none",
                    },
                }}
            >
                {drawer}
            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    ml: {
                        md: `${drawerWidth}px`,
                    },
                    width: {
                        md: `calc(100% - ${drawerWidth}px)`,
                    },
                }}
            >
                <AppBar
                    position="sticky"
                    color="inherit"
                    elevation={0}
                    sx={{
                        borderBottom:
                            "1px solid #e5e7eb",
                    }}
                >
                    <Toolbar>
                        <IconButton
                            sx={{
                                display: {
                                    xs: "flex",
                                    md: "none",
                                },
                                mr: 2,
                            }}
                            onClick={() =>
                                setMobileOpen(true)
                            }
                        >
                            <MenuRounded />
                        </IconButton>

                        <Paper
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                px: 2,
                                py: 1,
                                width: 350,
                                border:
                                    "1px solid #ddd",
                                boxShadow: "none",
                            }}
                        >
                            <SearchRounded
                                color="action"
                            />

                            <InputBase
                                placeholder="Search..."
                                sx={{
                                    ml: 1,
                                    flex: 1,
                                }}
                            />
                        </Paper>

                        <Box flexGrow={1} />

                        <IconButton>
                            <Badge
                                badgeContent={3}
                                color="error"
                            >
                                <NotificationsRounded />
                            </Badge>
                        </IconButton>

                        <Avatar
                            sx={{
                                ml: 2,
                                bgcolor:
                                    "primary.main",
                            }}
                        >
                            R
                        </Avatar>
                    </Toolbar>
                </AppBar>

                <Box p={4}>
                    {/* ROUTER CONTENT */}
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}
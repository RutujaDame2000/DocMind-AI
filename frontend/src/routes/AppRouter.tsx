import { createBrowserRouter } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/dashboard/Dashboard";
import Documents from "../pages/documents/Documents";
import DocumentDetails from "../pages/documents/DocumentDetails";
import Chat from "../pages/chat/Chat";
import Settings from "../pages/settings/Settings";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import NotFound from "../pages/not-found/NotFound";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/",
        element: <DashboardLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: "dashboard",
                element: <Dashboard />,
            },
            {
                path: "documents",
                element: <Documents />,
            },
            {
                path: "documents/:id",
                element: <DocumentDetails />,
            },
        
        ],
    },
    {
        path: "*",
        element: <NotFound />,
    },
]);
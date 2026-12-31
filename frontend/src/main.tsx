import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Toaster } from "sonner";

import App from "./App";
import theme from "./theme/theme";

import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <App />

            <Toaster
                position="top-right"
                richColors
                closeButton
            />
        </ThemeProvider>
    </React.StrictMode>
);
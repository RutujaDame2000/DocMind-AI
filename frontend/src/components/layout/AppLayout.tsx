import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout() {
    return (
        <div
            style={{
                display: "flex",
                height: "100vh",
                overflow: "hidden",
                background: "#f5f7fb",
            }}
        >
            <Sidebar />

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Header />

                <main
                    style={{
                        flex: 1,
                        overflow: "auto",
                        padding: "24px",
                    }}
                >
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
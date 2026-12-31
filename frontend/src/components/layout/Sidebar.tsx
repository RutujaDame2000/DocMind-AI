import { NavLink } from "react-router-dom";

const menus = [
    {
        title: "Dashboard",
        path: "/",
    },
    {
        title: "Documents",
        path: "/documents",
    },
    {
        title: "Chat",
        path: "/chat",
    },
    {
        title: "Settings",
        path: "/settings",
    },
];

export default function Sidebar() {
    return (
        <aside
            style={{
                width: 250,
                background: "#111827",
                color: "#ffffff",
                padding: 24,
            }}
        >
            <h2
                style={{
                    marginBottom: 40,
                }}
            >
                DocMind AI
            </h2>

            {menus.map((menu) => (
                <NavLink
                    key={menu.path}
                    to={menu.path}
                    style={({ isActive }) => ({
                        display: "block",
                        color: "#ffffff",
                        textDecoration: "none",
                        padding: "12px 16px",
                        borderRadius: 8,
                        marginBottom: 10,
                        background: isActive ? "#2563eb" : "transparent",
                    })}
                >
                    {menu.title}
                </NavLink>
            ))}
        </aside>
    );
}
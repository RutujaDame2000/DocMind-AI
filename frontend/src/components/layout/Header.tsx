export default function Header() {
    return (
        <header
            style={{
                height: 70,
                background: "#ffffff",
                borderBottom: "1px solid #e5e7eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 24px",
            }}
        >
            <h2
                style={{
                    margin: 0,
                    fontWeight: 700,
                }}
            >
                DocMind AI
            </h2>

            <div
                style={{
                    fontWeight: 500,
                }}
            >
                Sourabh
            </div>
        </header>
    );
}
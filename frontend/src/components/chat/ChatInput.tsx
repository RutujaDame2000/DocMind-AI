import { useState } from "react";

import SendRoundedIcon from "@mui/icons-material/SendRounded";

import {
    CircularProgress,
    IconButton,
    Paper,
    TextField,
} from "@mui/material";

interface Props {
    loading: boolean;
    onSend: (question: string) => void;
}

export default function ChatInput({
    loading,
    onSend,
}: Props) {
    const [question, setQuestion] = useState("");

    const handleSend = () => {
        const text = question.trim();

        if (!text || loading) return;

        onSend(text);

        setQuestion("");
    };

    return (
        <Paper
            elevation={3}
            sx={{
                mt: 3,
                p: 1,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                gap: 1,
            }}
        >
            <TextField
                fullWidth
                variant="standard"
                placeholder="Ask anything about this document..."
                value={question}
                onChange={(e) =>
                    setQuestion(e.target.value)
                }
                onKeyDown={(e) => {
                    if (
                        e.key === "Enter" &&
                        !e.shiftKey
                    ) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
                multiline
                maxRows={5}
                InputProps={{
                    disableUnderline: true,
                }}
            />

            <IconButton
                color="primary"
                disabled={loading}
                onClick={handleSend}
                sx={{
                    width: 48,
                    height: 48,
                }}
            >
                {loading ? (
                    <CircularProgress size={22} />
                ) : (
                    <SendRoundedIcon />
                )}
            </IconButton>
        </Paper>
    );
}
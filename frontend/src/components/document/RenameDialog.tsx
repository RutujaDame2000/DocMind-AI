import { useEffect, useState } from "react";

import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from "@mui/material";

import { useRenameDocument } from "@/hooks/useRenameDocument";

interface Props {
    open: boolean;
    onClose: () => void;
    id: string;
    fileName: string;
}

export default function RenameDialog({
    open,
    onClose,
    id,
    fileName,
}: Props) {
    const [name, setName] = useState(fileName);

    const mutation = useRenameDocument();

    useEffect(() => {
        setName(fileName);
    }, [fileName]);

    const handleSave = async () => {
        await mutation.mutateAsync({
            id,
            file_name: name,
        });

        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>
                Rename Document
            </DialogTitle>

            <DialogContent>
                <TextField
                    autoFocus
                    fullWidth
                    margin="dense"
                    label="Document Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                />
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSave}
                    disabled={mutation.isPending}
                >
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
} from "@mui/material";

import { useDeleteDocument } from "@/hooks/useDeleteDocument";

interface Props {
    open: boolean;
    onClose: () => void;
    id: string;
    fileName: string;
}

export default function DeleteDialog({
    open,
    onClose,
    id,
    fileName,
}: Props) {
    const mutation = useDeleteDocument();

    const handleDelete = async () => {
        await mutation.mutateAsync(id);
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
        >
            <DialogTitle>
                Delete Document
            </DialogTitle>

            <DialogContent>
                <Typography>
                    Are you sure you want to delete
                </Typography>

                <Typography
                    fontWeight={700}
                    mt={1}
                >
                    {fileName}
                </Typography>

                <Typography
                    mt={2}
                    color="error"
                >
                    This action cannot be undone.
                </Typography>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    color="error"
                    variant="contained"
                    onClick={handleDelete}
                    disabled={mutation.isPending}
                >
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    );
}
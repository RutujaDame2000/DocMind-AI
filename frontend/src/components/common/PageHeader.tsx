import {
    Box,
    Button,
    Stack,
    Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";

interface Props {
    title: string;
    subtitle: string;
    buttonText?: string;
    onButtonClick?: () => void;
}

export default function PageHeader({
    title,
    subtitle,
    buttonText,
    onButtonClick,
}: Props) {
    return (
        <Box mb={4}>
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Box>
                    <Typography
                        variant="h4"
                        fontWeight={800}
                    >
                        {title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mt={1}
                    >
                        {subtitle}
                    </Typography>
                </Box>

                {buttonText && (
                    <Button
                        variant="contained"
                        startIcon={<AddRoundedIcon />}
                        onClick={onButtonClick}
                    >
                        {buttonText}
                    </Button>
                )}
            </Stack>
        </Box>
    );
}
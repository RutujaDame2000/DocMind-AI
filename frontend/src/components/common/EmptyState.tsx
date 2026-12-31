import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

import {
    Box,
    Typography,
} from "@mui/material";

interface Props {
    title: string;
    description: string;
}

export default function EmptyState({
    title,
    description,
}: Props) {
    return (
        <Box
            sx={{
                py: 10,
                textAlign: "center",
            }}
        >
            <DescriptionOutlinedIcon
                sx={{
                    fontSize: 70,
                    color: "grey.400",
                    mb: 2,
                }}
            />

            <Typography
                variant="h5"
                fontWeight={700}
            >
                {title}
            </Typography>

            <Typography
                color="text.secondary"
                mt={1}
            >
                {description}
            </Typography>
        </Box>
    );
}
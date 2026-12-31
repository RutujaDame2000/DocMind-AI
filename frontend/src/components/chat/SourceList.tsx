import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Chip,
    Stack,
    Typography,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface Source {
    document: string;
    score: number;
}

interface Props {
    sources: Source[];
}

export default function SourceList({
    sources,
}: Props) {
    if (!sources.length) return null;

    return (
        <Box mt={2}>
            <Typography
                variant="subtitle2"
                fontWeight={700}
                mb={1}
            >
                Sources
            </Typography>

            {sources.map((source, index) => (
                <Accordion key={index}>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                    >
                        <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                        >
                            <Typography>
                                Chunk {index + 1}
                            </Typography>

                            <Chip
                                size="small"
                                color="primary"
                                label={`Score ${source.score.toFixed(2)}`}
                            />
                        </Stack>
                    </AccordionSummary>

                    <AccordionDetails>
                        <Typography
                            variant="body2"
                            sx={{
                                whiteSpace: "pre-wrap",
                            }}
                        >
                            {source.document}
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            ))}
        </Box>
    );
}
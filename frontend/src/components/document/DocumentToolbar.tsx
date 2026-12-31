import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import FilterListIcon from "@mui/icons-material/FilterList";

import {
    Box,
    Button,
    MenuItem,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

interface Props {
    search: string;
    filter: string;
    total: number;
    onSearchChange: (value: string) => void;
    onFilterChange: (value: string) => void;
    onRefresh: () => void;
}

export default function DocumentToolbar({
    search,
    filter,
    total,
    onSearchChange,
    onFilterChange,
    onRefresh,
}: Props) {
    return (
        <Box
            sx={{
                mb: 4,
                p: 3,
                bgcolor: "background.paper",
                borderRadius: 3,
                boxShadow: 1,
            }}
        >
            <Stack
                direction={{
                    xs: "column",
                    md: "row",
                }}
                spacing={2}
                justifyContent="space-between"
                alignItems={{
                    xs: "stretch",
                    md: "center",
                }}
            >
                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        Documents
                    </Typography>

                    <Typography color="text.secondary">
                        {total} document{total !== 1 ? "s" : ""}
                    </Typography>
                </Box>

                <Stack
                    direction={{
                        xs: "column",
                        md: "row",
                    }}
                    spacing={2}
                >
                    <TextField
                        size="small"
                        placeholder="Search documents..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <SearchIcon
                                    sx={{
                                        mr: 1,
                                        color: "text.secondary",
                                    }}
                                />
                            ),
                        }}
                    />

                    <TextField
                        select
                        size="small"
                        value={filter}
                        onChange={(e) => onFilterChange(e.target.value)}
                        sx={{
                            minWidth: 170,
                        }}
                    >
                        <MenuItem value="all">
                            All Files
                        </MenuItem>

                        <MenuItem value="pdf">
                            PDF
                        </MenuItem>

                        <MenuItem value="docx">
                            DOCX
                        </MenuItem>

                        <MenuItem value="txt">
                            TXT
                        </MenuItem>
                    </TextField>

                    <Button
                        variant="outlined"
                        startIcon={<RefreshIcon />}
                        onClick={onRefresh}
                    >
                        Refresh
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
}
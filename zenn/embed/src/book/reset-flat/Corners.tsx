import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// corners レシピ: Chip の角を shape.borderRadius にそろえる
const corners = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

// corners に足して、Pagination と IconButton の丸もそろえる
const cornersPlus = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
    MuiPagination: { defaultProps: { shape: 'rounded' } },
    MuiIconButton: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'corners recipe', theme: corners },
  { label: '+ Pagination, IconButton', theme: cornersPlus },
];

export default function Corners() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 1.5, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" size="small">
                Save
              </Button>
              <Button variant="outlined" size="small">
                Cancel
              </Button>
            </Stack>
            <TextField size="small" label="Title" defaultValue="Write report" />
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Chip label="Open" />
              <Chip label="Done" size="small" color="success" />
              <Chip label="Mine" size="small" variant="outlined" />
            </Stack>
            {/* ポインターを乗せたときの地を、最初から描いておく */}
            <Stack direction="row" spacing={1}>
              <IconButton aria-label="Edit task" sx={{ bgcolor: 'action.hover' }}>
                <EditOutlinedIcon />
              </IconButton>
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            </Stack>
            <Pagination count={3} page={1} size="small" />
            <Paper variant="outlined" sx={{ p: 1.5, fontSize: 14 }}>
              Paper: 3 tasks
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

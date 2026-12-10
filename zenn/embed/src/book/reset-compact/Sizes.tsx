import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

// compact レシピのうち、ここに並べた部品のぶん。画面のコードには size を書いていない
const compact = createTheme({
  components: {
    MuiButton: SMALL,
    MuiIconButton: SMALL,
    MuiTextField: SMALL,
    MuiChip: SMALL,
    MuiCheckbox: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
  },
});

const COLUMNS: { label: string; theme: Theme; heights: string[] }[] = [
  { label: 'Default (medium)', theme: createTheme(), heights: ['36.5', '40', '56', '32', '42', '38', '48.5', '32'] },
  { label: 'compact recipe (small)', theme: compact, heights: ['30.75', '34', '40', '24', '38', '24', '38.75', '26'] },
];

export default function Sizes() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme, heights }) => {
        const rows = [
          <Button key="b" variant="contained">Save</Button>,
          <IconButton key="i" aria-label="Delete task"><DeleteIcon /></IconButton>,
          <TextField key="t" label="Title" defaultValue="Write report" sx={{ width: 150 }} />,
          <Chip key="c" label="Open" />,
          <Checkbox key="cb" defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />,
          <Switch key="s" defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />,
          <ToggleButtonGroup key="tg" value="list" aria-label="View">
            <ToggleButton value="list">List</ToggleButton>
            <ToggleButton value="board">Board</ToggleButton>
          </ToggleButtonGroup>,
          <Pagination key="p" count={3} page={1} />,
        ];
        return (
          <ThemeProvider key={label} theme={theme}>
            <Box sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {label}
              </Typography>
              <Stack spacing={1}>
                {rows.map((node, index) => (
                  <Stack key={index} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Typography component="code" sx={{ width: 44, flexShrink: 0, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                      {heights[index]}
                    </Typography>
                    {node}
                  </Stack>
                ))}
              </Stack>
            </Box>
          </ThemeProvider>
        );
      })}
    </Box>
  );
}

import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// typography.button を読む部品（Button、Tab、ToggleButton、Fab）は、ここを変えるとまとめて変わる。text レシピと同じ値
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default (uppercase)', theme: createTheme() },
  {
    label: "textTransform: 'none'",
    theme: createTheme({ typography: { button: { textTransform: 'none', letterSpacing: 0 } } }),
  },
];

export default function ButtonText() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0, alignItems: 'flex-start' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Export CSV</Button>
              <Button>Show details</Button>
            </Stack>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All tasks" />
              <Tab label="Assigned to me" />
            </Tabs>
            <ToggleButtonGroup size="small" value="list" aria-label="View">
              <ToggleButton value="list">List view</ToggleButton>
              <ToggleButton value="board">Board view</ToggleButton>
            </ToggleButtonGroup>
            <Fab variant="extended" size="medium" color="primary">
              <AddIcon sx={{ mr: 1 }} />
              New task
            </Fab>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

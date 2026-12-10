import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  {
    // compact レシピ（--density props）の一部
    label: 'size="small" by defaultProps',
    theme: createTheme({
      components: { MuiButton: SMALL, MuiTextField: SMALL, MuiCheckbox: SMALL, MuiChip: SMALL },
    }),
  },
  {
    // compact レシピ（--density enhance）と同じ。touchTarget の既定は32px
    label: 'unstable_enhanceDensity',
    theme: enhanceDensity(createTheme(), { touchTarget: 32 }),
  },
];

export default function ThreeWays() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 1.5, bgcolor: 'background.default', color: 'text.primary', minWidth: 0, alignItems: 'flex-start' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <TextField label="Title" defaultValue="Write report" sx={{ width: '100%' }} />
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Button variant="contained">Save</Button>
              <Chip label="Open" />
            </Stack>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Done" />
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" />
              <Tab label="Mine" />
            </Tabs>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

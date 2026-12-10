import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const noRipple = { MuiButtonBase: { defaultProps: { disableRipple: true } } };

// focusVisible に渡す値ごとの輪郭。どれもキーボードでフォーカスした状態を最初から描く
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
  {
    label: "outlineColor: '#7b1fa2'",
    theme: createTheme({ focusVisible: { outlineColor: '#7b1fa2' }, components: noRipple }),
  },
  {
    label: 'outline + boxShadow',
    theme: createTheme({
      focusVisible: { outlineColor: '#ffffff', outlineOffset: 0, boxShadow: '0 0 0 4px #193146' },
      components: noRipple,
    }),
  },
  {
    label: 'boxShadow only',
    theme: createTheme({
      focusVisible: { outlineColor: 'transparent', boxShadow: '0 0 0 3px #1976d2' },
      components: noRipple,
    }),
  },
];

export default function FocusRingStyles() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Button variant="contained" className="Mui-focusVisible">
                Save
              </Button>
              <Button variant="outlined" className="Mui-focusVisible">
                Cancel
              </Button>
              <Checkbox defaultChecked className="Mui-focusVisible" slotProps={{ input: { 'aria-label': 'Done' } }} />
            </Stack>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

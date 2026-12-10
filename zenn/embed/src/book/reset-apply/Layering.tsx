import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme, ThemeOptions } from '@mui/material/styles';

// プロジェクトにすでにあるテーマの設定（色・角・フォント）
const base: ThemeOptions = {
  palette: { primary: { main: '#00695c' }, secondary: { main: '#6a1b9a' } },
  shape: { borderRadius: 6 },
  typography: { fontFamily: 'system-ui, sans-serif' },
};

// リセットの設定の一部（flat、corners、compact、text、label のレシピから抜き出したもの）
const reset: ThemeOptions = {
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) },
    },
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
  },
};

// 2つめの引数に渡したものが、1つめの上に深く重なる。typography は fontFamily を残したまま button だけが変わる
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'createTheme(base)', theme: createTheme(base) },
  { label: 'createTheme(base, reset)', theme: createTheme(base, reset) },
];

export default function Layering() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Chip label="Open" color="secondary" />
                    <Box sx={{ flexGrow: 1 }} />
                    <Button variant="outlined">Cancel</Button>
                    <Button variant="contained">Save</Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

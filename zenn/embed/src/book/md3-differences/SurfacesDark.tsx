import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: 既定のダーク。elevation の段に応じて影と白の重ね色（overlays）が付く
const defaultDark = createTheme({ palette: { mode: 'dark' } });

// 右: MD3 の基準の配色（ダーク）の面の色を、Paper の elevation ごとに当てたテーマ。
// 重ね色を消し、影も消して、面の色の違いだけで高さを表す
const md3Dark = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#141218', paper: '#211f26' },
    text: { primary: '#e6e0e9', secondary: '#cac4d0' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: 'none',
          variants: [
            { props: { elevation: 1 }, style: { backgroundColor: '#1d1b20' } },
            { props: { elevation: 2 }, style: { backgroundColor: '#211f26' } },
            { props: { elevation: 3 }, style: { backgroundColor: '#2b2930' } },
            { props: { elevation: 8 }, style: { backgroundColor: '#36343b' } },
          ],
        },
      },
    },
  },
});

const LEVELS = [1, 2, 3, 8];

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default dark', theme: defaultDark },
  { label: 'MD3 surface containers', theme: md3Dark },
];

export default function SurfacesDark() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            {LEVELS.map((level) => (
              <Paper key={level} elevation={level} sx={{ p: 1.5 }}>
                <Typography variant="body2">elevation={level}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  3 tasks due this week
                </Typography>
              </Paper>
            ))}
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

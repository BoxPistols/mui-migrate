import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 同じsxを、palette.modeの違う2つのテーマで描く
const THEMES = [
  { label: "palette.mode: 'light'", theme: createTheme({ palette: { mode: 'light' } }) },
  { label: "palette.mode: 'dark'", theme: createTheme({ palette: { mode: 'dark' } }) },
];

export default function ApplyStyles() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ width: 300, maxWidth: '100%', p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Box
              sx={[
                { p: 1.5, borderRadius: 1, border: 2, borderColor: '#1565c0', bgcolor: '#e3f2fd', color: '#0d47a1' },
                // 配列の最後に置く。モードがdarkのときだけ、この中のスタイルが当たる
                (t) => t.applyStyles('dark', { borderColor: '#90caf9', bgcolor: '#0d2a4a', color: '#e3f2fd' }),
              ]}
            >
              Review PR (due today)
            </Box>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'fontSize: 13, h6: { fontWeight: 700 }', theme: createTheme({ typography: { fontSize: 13, h6: { fontWeight: 700 } } }) },
];

// 同じ見出しと本文を、typographyの違う2つのテーマで描く
export default function TaskHeader() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Typography variant="h6">Tasks</Typography>
            <Typography variant="body1">Write the release notes</Typography>
            <Typography variant="body2">Due tomorrow</Typography>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

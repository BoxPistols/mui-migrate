import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: "primary.main: '#00695c'", theme: createTheme({ palette: { primary: { main: '#00695c' } } }) },
];

// 同じButtonを、primaryの色だけが違う2つのテーマで描く
export default function PrimaryColor() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', alignItems: 'flex-start' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Button variant="contained">Add task</Button>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

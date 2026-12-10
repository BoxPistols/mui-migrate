import { blue } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 章のcolorSchemesの2つの配色を、見本では入れ子のテーマ2つで並べて描く
const SCHEMES = [
  { label: 'colorSchemes.light', theme: createTheme({ palette: { mode: 'light', primary: { main: blue[700] } } }) },
  { label: 'colorSchemes.dark', theme: createTheme({ palette: { mode: 'dark', primary: { main: blue[300] } } }) },
];

export default function LightAndDark() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {SCHEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Typography variant="body1">Review the pull request</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Due tomorrow
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" variant="outlined" />
            </Stack>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

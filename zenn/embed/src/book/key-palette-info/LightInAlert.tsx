import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// lightだけをmainと離れた色にして、Alertのどこがlightを読むかを見分ける
const theme = createTheme({
  palette: {
    info: { main: '#0288d1', light: '#26a69a' },
  },
});

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function LightInAlert() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', maxWidth: 520 }}>
        <Typography variant="body2" sx={{ mb: 1, color: 'text.primary' }}>
          main: {theme.palette.info.main} / light: {theme.palette.info.light}
        </Typography>
        <Stack spacing={2}>
          {VARIANTS.map((variant) => (
            <Alert key={variant} severity="info" variant={variant}>
              Tasks are sorted by due date ({variant}).
            </Alert>
          ))}
        </Stack>
      </Box>
    </ThemeProvider>
  );
}

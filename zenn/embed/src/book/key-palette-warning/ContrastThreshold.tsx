import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// warning.main（#ed6c02）と白の比は約3.1。しきい値を4.5にすると、文字の色が黒に変わる
const THEMES = [
  { label: 'contrastThreshold: 3', theme: createTheme() },
  { label: 'contrastThreshold: 4.5', theme: createTheme({ palette: { contrastThreshold: 4.5 } }) },
];

export default function ContrastThreshold() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ width: 240, p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
            <Typography variant="body2" sx={{ mb: 1, color: 'text.primary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" color="warning">
                Postpone
              </Button>
              <Chip label="Due soon" color="warning" />
            </Stack>
            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
              contrastText: {theme.palette.warning.contrastText}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

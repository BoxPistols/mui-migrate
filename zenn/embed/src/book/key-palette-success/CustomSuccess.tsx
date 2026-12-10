import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// mainだけを渡す。light・dark・contrastTextはmainから計算される
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;

export default function CustomSuccess() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', maxWidth: 520 }}>
        <Alert>The task was marked as done.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="success">
            Complete
          </Button>
          <Button variant="outlined" color="success">
            Reopen
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <Box
              key={shade}
              sx={{
                px: 2,
                py: 1,
                borderRadius: 1,
                fontSize: 14,
                bgcolor: `success.${shade}`,
                color: 'success.contrastText',
              }}
            >
              {shade}: {theme.palette.success[shade]}
            </Box>
          ))}
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// mainだけを渡す。入力欄の枠と補足の文字、Alertの色がまとめて変わる
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});

export default function CustomError() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', maxWidth: 520 }}>
        <TextField error label="Task title" defaultValue="" helperText="Enter a title." sx={{ maxWidth: 280 }} />
        <Alert severity="error">The task could not be saved.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" color="error">
            Delete
          </Button>
          <Box sx={{ alignSelf: 'center', fontSize: 14, color: 'text.secondary' }}>
            light: {theme.palette.error.light} / dark: {theme.palette.error.dark}
          </Box>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}

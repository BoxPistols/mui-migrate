import Box from '@mui/material/Box';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem', lineHeight: 1.7 },
  },
});

function PlainText() {
  return (
    <>
      <p style={{ margin: 0 }}>Plain HTML paragraph with no MUI component.</p>
      <ul style={{ margin: '8px 0 0' }}>
        <li>Write tests</li>
        <li>Review the release notes</li>
      </ul>
    </>
  );
}

export default function ScopedBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
        <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
          <Typography variant="overline" component="p" color="textSecondary">
            Without CssBaseline
          </Typography>
          <PlainText />
        </Box>
        {/* ScopedCssBaselineはCssBaselineのbodyのスタイル（body1を含む）を、自分の要素にだけ当てる */}
        <ScopedCssBaseline sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider' }}>
          <Typography variant="overline" component="p" color="textSecondary">
            Inside ScopedCssBaseline (body1: 15px / 1.7)
          </Typography>
          <PlainText />
        </ScopedCssBaseline>
      </Stack>
    </ThemeProvider>
  );
}

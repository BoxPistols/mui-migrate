import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, responsiveFontSizes } from '@mui/material/styles';

// h1〜h6のfontSizeが、sm・md・lgの幅ごとのメディアクエリになる
const theme = responsiveFontSizes(createTheme());

const VARIANTS = ['h1', 'h3', 'h5', 'h6'] as const;

export default function Responsive() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', width: '100%', maxWidth: 560 }}>
        <Stack spacing={1}>
          {VARIANTS.map((variant) => (
            <Typography key={variant} variant={variant}>
              Tasks ({variant})
            </Typography>
          ))}
        </Stack>
      </Box>
    </ThemeProvider>
  );
}

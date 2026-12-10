import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const HEADING_FONT = 'Georgia, "Times New Roman", serif';

// 見出しだけ書体を変える。本文とボタンは既定のRobotoのまま
const customTheme = createTheme({
  typography: {
    h4: { fontFamily: HEADING_FONT, fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontFamily: HEADING_FONT, fontWeight: 700 },
    h6: { fontFamily: HEADING_FONT, fontWeight: 700, lineHeight: 1.4 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['h4–h6: Georgia, 700', customTheme],
];

export default function HeadingFont() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h4">Sprint 12</Typography>
            <Typography variant="h5">Release tasks</Typography>
            <Typography variant="h6">Write tests</Typography>
            <Typography variant="body2" color="textSecondary">
              Add unit tests for the task list filters.
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

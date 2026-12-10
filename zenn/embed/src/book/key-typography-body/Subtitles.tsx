import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// typographyに関数を渡すと、paletteの値を使ってバリアントを決められる
const customTheme = createTheme({
  typography: (palette) => ({
    subtitle1: { fontWeight: 500 },
    subtitle2: { color: palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.06em' },
  }),
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['subtitle1: 500, subtitle2: secondary text', customTheme],
];

export default function Subtitles() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            {/* subtitle1とsubtitle2は既定で<h6>になる。ここではcomponentで要素を選ぶ */}
            <Typography variant="subtitle2" component="h3">
              Due today
            </Typography>
            <Typography variant="subtitle1" component="p">
              Write tests for the task filters
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Cover the status and owner filters.
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

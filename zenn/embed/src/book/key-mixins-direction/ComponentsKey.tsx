import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// componentsに、部品ごとのpropsの既定値・スタイル・条件つきのスタイルを書く
const custom = createTheme({
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: {
          fontWeight: 600,
          variants: [{ props: { variant: 'outlined' }, style: { borderStyle: 'dashed' } }],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'components: {} (default)', theme: createTheme() },
  { label: 'components: { MuiButton, MuiChip }', theme: custom },
];

export default function ComponentsKey() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ width: 300, maxWidth: '100%', p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            {/* どちらも同じJSX。違いはテーマのcomponentsだけ */}
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button>Add task</Button>
              <Chip label="Open" />
              <Chip label="Done" variant="outlined" />
            </Stack>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

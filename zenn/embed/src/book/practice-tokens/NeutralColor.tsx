import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// テーマの型にneutralを足し、ButtonとChipのcolorでも選べるようにする
declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

// 無彩色に近い灰色をmainにする。light・dark・contrastTextはaugmentColorが作る
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});

const ROWS = [
  { label: 'color="inherit" / default', color: undefined },
  { label: 'color="neutral"', color: 'neutral' as const },
];

export default function NeutralColor() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 2,
          p: 2,
          borderRadius: 1,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        {ROWS.map(({ label, color }) => (
          <Stack key={label} spacing={1.5}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" color={color ?? 'inherit'}>
                Archive
              </Button>
              <Button variant="outlined" color={color ?? 'inherit'}>
                Snooze
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Chip label="Backlog" color={color ?? 'default'} />
              <Chip label="Someday" color={color ?? 'default'} variant="outlined" />
            </Stack>
          </Stack>
        ))}
      </Box>
    </ThemeProvider>
  );
}

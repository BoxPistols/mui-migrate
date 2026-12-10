import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// flat レシピと同じ式の影
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// 直す順に1段ずつ足す。それぞれ mui-migrate modernize のレシピの一部
const flat: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};
const corners: ThemeOptions = {
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
};
const compact: ThemeOptions = {
  components: {
    MuiButton: { defaultProps: { size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
  },
};
const label: ThemeOptions = {
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
  },
};
const rippleAndText: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
};

const STEPS: { title: string; options: ThemeOptions[] }[] = [
  { title: '0. Default', options: [] },
  { title: '1. + flat', options: [flat] },
  { title: '2. + corners', options: [flat, corners] },
  { title: '3. + compact', options: [flat, corners, compact] },
  { title: '4. + label', options: [flat, corners, compact, label] },
  { title: '5. + ripple, text', options: [flat, corners, compact, label, rippleAndText] },
];

export default function Steps() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1 }}>
      {STEPS.map(({ title, options }, index) => (
        <ThemeProvider key={title} theme={createTheme({}, ...options)}>
          <Box sx={{ p: 1.5, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {title}
            </Typography>
            <Paper sx={{ p: 1.5 }}>
              <Stack spacing={1.5}>
                <TextField label="Assignee" sx={{ width: '100%' }} />
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Chip label="Open" />
                  {/* 最後の段では、キーボードでフォーカスしたときの輪郭を最初から描く */}
                  <Button variant="contained" className={index === STEPS.length - 1 ? 'Mui-focusVisible' : undefined}>
                    Save
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// label レシピを、3つの variant に当てる。filled と standard は入力欄の側にもラベルのぶんの余白があるので、
// ラベルを枠の外に出すと余白が残る
const theme = createTheme({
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
});

const VARIANTS = ['outlined', 'filled', 'standard'] as const;

export default function Variants() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 2,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
          alignItems: 'start',
        }}
      >
        {VARIANTS.map((variant) => (
          <Box key={variant} sx={{ minWidth: 0 }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              variant="{variant}"
            </Typography>
            <TextField variant={variant} label="Title" defaultValue="Write report" fullWidth />
          </Box>
        ))}
      </Box>
    </ThemeProvider>
  );
}

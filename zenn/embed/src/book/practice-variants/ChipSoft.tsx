import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// Chipのvariantにsoftを足す
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    soft: true;
  }
}

// warningはdarkの色（#e65100）を薄い地に置くとコントラスト比が4.5に届かないので、ここでは並べない
const COLORS = ['primary', 'secondary', 'success', 'error', 'info'] as const;

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: COLORS.map((color) => ({
            // 地はmainを12%の濃さにした色、文字はdark。ダークの配色では文字をlightにする
            props: { variant: 'soft' as const, color },
            style: {
              backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.12),
              color: (theme.vars ?? theme).palette[color].dark,
              ...theme.applyStyles('dark', {
                backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.16),
                color: (theme.vars ?? theme).palette[color].light,
              }),
            },
          })),
        }),
      },
    },
  },
});

const VARIANTS = ['filled', 'outlined', 'soft'] as const;

export default function ChipSoft() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'auto repeat(5, max-content)',
          columnGap: 1,
          rowGap: 1.5,
          alignItems: 'center',
          p: 2,
          borderRadius: 1,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        {VARIANTS.map((variant) => (
          <Box key={variant} sx={{ display: 'contents' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13, color: 'text.secondary', pr: 1 }}>
              variant=&quot;{variant}&quot;
            </Typography>
            {COLORS.map((color) => (
              <Chip key={color} label={color} color={color} variant={variant} size="small" />
            ))}
          </Box>
        ))}
      </Box>
    </ThemeProvider>
  );
}

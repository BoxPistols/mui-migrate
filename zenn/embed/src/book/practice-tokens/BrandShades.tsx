import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// テーマの型にbrandを足す（同じ宣言は、ほかのデモにもある）
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

// Tailwind CSSのbrand-50〜brand-900のような段を、palette.brandの50〜900に置く
const BRAND = {
  50: '#f3f0fc',
  100: '#e2dbf8',
  200: '#c6b7f1',
  300: '#a68fe8',
  400: '#8565dc',
  500: '#6a45d0',
  600: '#5b3cc4',
  700: '#4a30a3',
  800: '#3a2680',
  900: '#2b1c5e',
};

// mainが無いときは500がmainに、300がlightに、700がdarkになる。ここではmainを600にする
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    brand: augmentColor({ color: { ...BRAND, main: BRAND[600] }, name: 'brand' }),
  },
});

const STEPS = Object.keys(BRAND);

export default function BrandShades() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: 0.5 }}>
          {STEPS.map((step) => (
            <Box key={step}>
              {/* sxでは'brand.500'のように、段の名前をそのまま書ける */}
              <Box sx={{ height: 40, borderRadius: 0.5, bgcolor: `brand.${step}` }} />
              <Typography sx={{ mt: 0.5, fontFamily: 'monospace', fontSize: 12, textAlign: 'center' }}>{step}</Typography>
            </Box>
          ))}
        </Box>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, bgcolor: 'brand.50', color: 'brand.800' }}>Todo</Box>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, bgcolor: 'brand.100', color: 'brand.900' }}>In progress</Box>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, bgcolor: 'brand.main', color: 'brand.contrastText' }}>Done</Box>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, border: 1, borderColor: 'brand.300', color: 'brand.700' }}>
            Blocked
          </Box>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}

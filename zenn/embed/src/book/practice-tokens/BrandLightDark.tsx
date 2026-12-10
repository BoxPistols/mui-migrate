import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// テーマの型にbrandを足す（同じ宣言は、ほかのデモにもある）
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}

// augmentColorは配色に関係なく同じ計算をするので、1つのテーマの関数を両方に使える
const { augmentColor } = createTheme().palette;

const light = createTheme({
  palette: { mode: 'light', brand: augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }) },
});
const dark = createTheme({
  palette: { mode: 'dark', brand: augmentColor({ color: { main: '#b39ddb' }, name: 'brand' }) },
});

const SHADES = ['light', 'main', 'dark', 'contrastText'] as const;

function Column({ theme }: { theme: Theme }) {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={1.5} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
          mode: {theme.palette.mode}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="brand">
            Save
          </Button>
          <Button variant="outlined" color="brand">
            Cancel
          </Button>
          <Chip label="In progress" color="brand" />
        </Stack>
        <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 1.5, rowGap: 0.5 }}>
          {SHADES.map((shade) => (
            <Box key={shade} sx={{ display: 'contents' }}>
              <Box component="dt" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
                brand.{shade}
              </Box>
              <Box component="dd" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: 1, fontFamily: 'monospace', fontSize: 13 }}>
                <Box sx={{ width: 16, height: 16, borderRadius: 0.5, border: 1, borderColor: 'divider', bgcolor: `brand.${shade}` }} />
                {theme.palette.brand[shade]}
              </Box>
            </Box>
          ))}
        </Box>
      </Stack>
    </ThemeProvider>
  );
}

export default function BrandLightDark() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      <Column theme={light} />
      <Column theme={dark} />
    </Box>
  );
}

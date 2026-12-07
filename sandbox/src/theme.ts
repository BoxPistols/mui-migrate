import { createTheme, type Overlays, type ThemeOptions } from '@mui/material/styles';

const FONT = '"IBM Plex Sans JP", "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif';

// マテリアルの浮いた影の代わりに、1pxの輪郭とごく薄い落ち影を重ねる。段階は25個（MUIの決まり）
const shadow = (y: number, blur: number, alpha: number) =>
  `0 0 0 1px rgba(20, 23, 28, 0.08), 0 ${y}px ${blur}px rgba(20, 23, 28, ${alpha})`;
const SHADOWS = [
  'none',
  ...Array.from({ length: 24 }, (_, i) => shadow(Math.min(1 + Math.floor(i / 3), 8), 2 + i, Math.min(0.04 + i * 0.004, 0.14))),
] as ThemeOptions['shadows'];

// 見本のテーマ。CSS 変数を使い、theme.vars.palette.* が使える
export const themeOptions: ThemeOptions = {
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#3346D3' },
        success: { main: '#1B7A50', light: '#23875A', dark: '#135C3C' },
        error: { main: '#A82D24', light: '#C2372D', dark: '#7E1F18' },
        warning: { main: '#A76A12' },
        background: { default: '#EEF1F4', paper: '#FFFFFF' },
        text: { primary: '#14171C', secondary: '#5B6470' },
        divider: '#D5DBE2',
        action: { hover: 'rgba(51, 70, 211, 0.06)' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#8E9BFF' },
        success: { main: '#4CC38A', light: '#1F7A52', dark: '#2E9E6B' },
        error: { main: '#F2756A', light: '#B8382E', dark: '#D4544A' },
        warning: { main: '#E0A54B' },
        background: { default: '#0F1216', paper: '#171B21' },
        text: { primary: '#E6E9EE', secondary: '#9AA3AF' },
        divider: '#2A3039',
        action: { hover: 'rgba(142, 155, 255, 0.08)' },
      },
      // ダークで面を明るく重ねるマテリアルの仕組み（overlays）は使わない
      overlays: Array(25).fill('none') as Overlays,
    },
  },
  shape: { borderRadius: 6 },
  shadows: SHADOWS,
  typography: {
    fontFamily: FONT,
    fontWeightMedium: 500,
    h5: { fontWeight: 600, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600, fontSize: '1.0625rem', letterSpacing: '-0.005em' },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  components: {
    // 押したときの波紋はマテリアルで最も目立つ特徴なので消す
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 4, height: 24, fontWeight: 600, fontSize: '0.75rem' },
        label: { paddingLeft: 8, paddingRight: 8 },
      },
    },
  },
};

export const theme = createTheme({ cssVariables: true, ...themeOptions });

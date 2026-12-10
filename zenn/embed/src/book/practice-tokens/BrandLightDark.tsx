import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';
import { Fragment } from 'react';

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
type Shade = (typeof SHADES)[number];

// 色の値の横に置く四角の1辺
const SWATCH_SIZE = 16;

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で囲む箱。入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

// brandの4つの色の名前と値を、2列に並べる一覧
const ShadeList = styled('dl')(({ theme }) => ({
  margin: 0,
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(0.5),
}));

const ShadeName = styled('dt')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

const ShadeValue = styled('dd')(({ theme }) => ({
  ...theme.typography.caption,
  margin: 0,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  fontFamily: 'monospace',
}));

// 色の見本の四角。地の色は、shadeごとにテーマのpalette.brandから読む。
// shadeは見た目のためだけのpropsなので、divには渡さない
const Swatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  width: SWATCH_SIZE,
  height: SWATCH_SIZE,
  // shape.borderRadiusは数か文字。sxのborderRadius: 0.5と同じ計算にする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.brand[shade] },
  })),
}));

function Column({ theme }: { theme: Theme }) {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={1.5}>
        <CodeLabel>mode: {theme.palette.mode}</CodeLabel>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="brand">
            Save
          </Button>
          <Button variant="outlined" color="brand">
            Cancel
          </Button>
          <Chip label="In progress" color="brand" />
        </Stack>
        <ShadeList>
          {SHADES.map((shade) => (
            <Fragment key={shade}>
              <ShadeName>brand.{shade}</ShadeName>
              <ShadeValue>
                <Swatch shade={shade} />
                {theme.palette.brand[shade]}
              </ShadeValue>
            </Fragment>
          ))}
        </ShadeList>
      </Surface>
    </ThemeProvider>
  );
}

export default function BrandLightDark() {
  return (
    <Columns>
      <Column theme={light} />
      <Column theme={dark} />
    </Columns>
  );
}

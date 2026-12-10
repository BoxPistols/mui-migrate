import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled, type Palette, type Theme } from '@mui/material/styles';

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

type Step = keyof typeof BRAND;
// Object.keysは文字を返すので、数に戻してBRANDのキーの型に合わせる
const STEPS = Object.keys(BRAND).map(Number) as Step[];

// ほかのデモと共通の型の宣言（Palette['primary']）には段のキーが無いので、段を読むところで型を足す。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
type BrandWithSteps = Palette['brand'] & Record<Step, string>;
const brandOf = (theme: Theme) => (theme.vars ?? theme).palette.brand as BrandWithSteps;

type Status = 'todo' | 'doing' | 'done' | 'blocked';

// 段の色の四角の高さ
const SWATCH_HEIGHT = 40;

// 入れ子のテーマの地と文字の色で囲む箱
const Surface = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 10個の段を横に並べる
const ShadeScale = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(10, minmax(0, 1fr))',
  gap: theme.spacing(0.5),
}));

// 段の色の四角。地の色は、段ごとにテーマのpalette.brandから読む。
// stepは見た目のためだけのpropsなので、divには渡さない
const Swatch = styled('div', { shouldForwardProp: (prop) => prop !== 'step' })<{ step: Step }>(({ theme }) => ({
  height: SWATCH_HEIGHT,
  // shape.borderRadiusは数か文字。sxのborderRadius: 0.5と同じ計算にする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
  variants: STEPS.map((step) => ({
    props: { step },
    style: { backgroundColor: brandOf(theme)[step] },
  })),
}));

const StepLabel = styled('div')(({ theme }) => ({
  ...theme.typography.caption,
  marginTop: theme.spacing(0.5),
  fontFamily: 'monospace',
  textAlign: 'center',
}));

// 状態のラベル。地と文字に使う段の組み合わせを、状態ごとにvariantsで決める
const StatusLabel = styled('div', { shouldForwardProp: (prop) => prop !== 'status' })<{ status: Status }>(({ theme }) => {
  const brand = brandOf(theme);
  return {
    ...theme.typography.body2,
    paddingInline: theme.spacing(1),
    paddingBlock: theme.spacing(0.25),
    borderRadius: theme.shape.borderRadius,
    variants: [
      { props: { status: 'todo' }, style: { backgroundColor: brand[50], color: brand[800] } },
      { props: { status: 'doing' }, style: { backgroundColor: brand[100], color: brand[900] } },
      { props: { status: 'done' }, style: { backgroundColor: brand.main, color: brand.contrastText } },
      { props: { status: 'blocked' }, style: { border: '1px solid', borderColor: brand[300], color: brand[700] } },
    ],
  };
});

export default function BrandShades() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <ShadeScale>
          {STEPS.map((step) => (
            <div key={step}>
              <Swatch step={step} />
              <StepLabel>{step}</StepLabel>
            </div>
          ))}
        </ShadeScale>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <StatusLabel status="todo">Todo</StatusLabel>
          <StatusLabel status="doing">In progress</StatusLabel>
          <StatusLabel status="done">Done</StatusLabel>
          <StatusLabel status="blocked">Blocked</StatusLabel>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}

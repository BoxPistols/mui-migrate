---
title: "実践：独自の色と値をテーマに足す（2/2）"
---

次の見本は、段の色の四角と、段を組み合わせた状態のラベルです。どちらも`styled()`の部品で、段ごと・状態ごとの色を`variants`に並べています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><div class="x2"></div><div class="x3">50</div></div><div><div class="x4"></div><div class="x3">100</div></div><div><div class="x5"></div><div class="x3">200</div></div><div><div class="x6"></div><div class="x3">300</div></div><div><div class="x7"></div><div class="x3">400</div></div><div><div class="x8"></div><div class="x3">500</div></div><div><div class="x9"></div><div class="x3">600</div></div><div><div class="xa"></div><div class="x3">700</div></div><div><div class="xb"></div><div class="x3">800</div></div><div><div class="xc"></div><div class="x3">900</div></div></div><div class="xd"><div class="xe">Todo</div><div class="xf">In progress</div><div class="xg">Done</div><div class="xh">Blocked</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xd{display:flex}.x0{flex-direction:column;width:100%;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.xd{flex-direction:row;gap:8px;flex-wrap:wrap}.x1{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px}.x2,.x4,.x5,.x6,.x7,.x8,.x9,.xa,.xb,.xc{height:40px;border-radius:2px}.x2{background-color:#f3f0fc}.x4{background-color:#e2dbf8}.x5{background-color:#c6b7f1}.x6{background-color:#a68fe8}.x7{background-color:#8565dc}.x8{background-color:#6a45d0}.x9{background-color:#5b3cc4}.xa{background-color:#4a30a3}.xb{background-color:#3a2680}.xc{background-color:#2b1c5e}.x3{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;margin-top:4px;text-align:center}.xe,.xf,.xg,.xh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding-inline:8px;padding-block:2px;border-radius:4px}.xe{background-color:#f3f0fc;color:#3a2680}.xf{background-color:#e2dbf8;color:#2b1c5e}.xg{background-color:#5b3cc4;color:#fff}.xh{border:1px solid;border-color:#a68fe8;color:#4a30a3}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:16px}</style>
```

:::details BrandShades.tsx（コード、123行）
```tsx:BrandShades.tsx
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
```
:::

見本のコードは、段を読むところで型を足しています（`BrandWithSteps`）。この本の見本は型の宣言を共有していて、ほかの見本の宣言（`Palette['primary']`）に段のキーが無いためです。自分のプロジェクトでは、上の例のように宣言のほうに`Partial<Color>`を足せば、この型は要りません。

`Partial<Color>`の`Color`は`A100`〜`A700`も持つ型です。段を自分で決めた名前だけにしたいときは、`{ 50: string; 100: string; … }`のように型を書きます。

## 無彩色を足す

ボタンやラベルを、色を付けずに灰色で描きたいことがあります。既定のテーマでは、Buttonは`color="inherit"`、Chipは`color="default"`で灰色になりますが、`inherit`のButtonの文字は親の文字の色を、`contained`の地は`palette.grey`の値を使います（ライトは`grey[300]`、ダークは`grey[800]`）。ほかの色と同じ形で使える灰色が欲しいときは、`neutral`のような名前で色を足します。

```ts
import { createTheme } from '@mui/material/styles';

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

const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});
```

次の見本は、左が既定の灰色（Buttonは`color="inherit"`、Chipは`color="default"`）、右が`color="neutral"`です。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">color="inherit" / default</code><div class="x7"><span class="x0" role="button" style="text-align: center;">Archive</span><span class="x1" role="button" style="text-align: center;">Snooze</span></div><div class="x7"><div class="x8"><span class="x9">Backlog</span></div><div class="xa"><span class="xb">Someday</span></div></div></div><div class="x5"><code class="x6">color="neutral"</code><div class="x7"><span class="x2" role="button" style="text-align: center;">Archive</span><span class="x3" role="button" style="text-align: center;">Snooze</span></div><div class="x7"><div class="xc"><span class="x9">Backlog</span></div><div class="xd"><span class="xb">Someday</span></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedBg:#e0e0e0;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;color:inherit}.x1{border-radius:4px;padding:5px 15px;border:1px solid;background-color:var(--variant-outlinedBg);color:inherit}.x2,.x3{--variant-outlinedColor:#475569;--variant-outlinedBorder:rgba(71,85,105,0.5);--variant-containedColor:#fff;--variant-containedBg:#475569;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x2{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x3{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x5,.x7{display:flex}.x5{flex-direction:column}.x7{flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center}.x6{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x8,.xa,.xc,.xd{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xa{background-color:transparent;border:1px solid #bdbdbd}.xc,.xd{background-color:#475569;color:#fff}.xd{background-color:transparent;border:1px solid #bdbdbd;color:#475569;border:1px solid rgba(71,85,105,0.7)}.x9,.xb{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xb{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:12px}</style>
```

:::details NeutralColor.tsx（コード、88行）
```tsx:NeutralColor.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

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

// 入れ子のテーマの地と文字の色で囲み、2つの色を左右に並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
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

// 部品を横に並べる行。折り返しと縦の位置はStackのpropsに無いので、ここに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function NeutralColor() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {ROWS.map(({ label, color }) => (
          <Stack key={label} spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color={color ?? 'inherit'}>
                Archive
              </Button>
              <Button variant="outlined" color={color ?? 'inherit'}>
                Snooze
              </Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Chip label="Backlog" color={color ?? 'default'} />
              <Chip label="Someday" color={color ?? 'default'} variant="outlined" />
            </ControlRow>
          </Stack>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::

## 色のほかの値を足す

色のほかにも、テーマに独自の値を足せます。どれも、値を`createTheme()`に書く手続きと、型を広げる手続きの2つです。

### 角の丸み

`shape`には、`borderRadius`のほかのキーを足せます。型は`Shape`と`ShapeOptions`の両方を広げます（「テーマのキー：shape」）。

```tsx
import Box from '@mui/material/Box';
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusLg: number;
  }
  interface ShapeOptions {
    borderRadiusLg?: number;
  }
}

export const theme = createTheme({
  shape: { borderRadiusLg: 12 },
});

// 繰り返し使う見た目は、styledの部品でテーマから読む。数はそのままpxになる
export const TaskCard = styled('div')(({ theme }) => ({
  borderRadius: theme.shape.borderRadiusLg,
}));

export function Notice() {
  // 1か所だけの調整はsxで書く。sxのborderRadiusは名前を読み替えず、数は倍にするので、
  // 関数でテーマから読んで単位を付ける
  return <Box sx={(theme) => ({ borderRadius: `${theme.shape.borderRadiusLg}px` })} />;
}
```

`styled()`の中では、`theme.shape.borderRadiusLg`の数がそのままpxの値になります。`sx`の`borderRadius`は、数を`shape.borderRadius`の倍にするだけで、名前を`shape`の中から探しません。v9.6.0で`borderRadius: 'borderRadiusLg'`を出力すると、そのまま`borderRadius: 'borderRadiusLg'`という無効なCSSになります。CSSテーマ変数を有効にしたテーマでは、`--mui-shape-borderRadiusLg`（値は`12px`）が作られ、`theme.vars.shape.borderRadiusLg`は`'var(--mui-shape-borderRadiusLg, 12px)'`です。

### 重なりの順

`zIndex`にキーを足すと、`styled()`の中で`theme.zIndex.taskPanel`と読めます。

```tsx
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface ZIndex {
    taskPanel: number;
  }
}

export const theme = createTheme({
  // drawer（1200）より上、modal（1300）より下に置く
  zIndex: { taskPanel: 1250 },
});

export const TaskPanel = styled('aside')(({ theme }) => ({
  position: 'fixed',
  zIndex: theme.zIndex.taskPanel,
}));
```

1か所だけの調整なら、`sx={{ zIndex: 'taskPanel' }}`のように、`sx`の`zIndex`に名前で書けます。`sx`の`zIndex`は`themeKey: 'zIndex'`を持つので、名前が`zIndex`の中から探されます。

`createTheme()`に渡す型の`ZIndexOptions`は`Partial<ZIndex>`なので、`ZIndex`だけを広げれば両方に効きます。既定の値の並びは「テーマのキー：zIndex」にあります。

### 文字のバリアント

`typography`に独自のバリアントを足す手続き（`TypographyVariants`・`TypographyVariantsOptions`・`TypographyPropsVariantOverrides`の3つの型を広げる）は、「テーマのキー：typographyのbutton・caption・overline・inherit」で説明しています。足したバリアントは、`<Typography variant="バリアントの名前">`で使います。Typographyでない要素に当てるときは、`styled()`の中で`...theme.typography.バリアントの名前`と広げます（1か所だけなら、`sx`の`typography: 'バリアントの名前'`でも書けます）。

### 余白の単位

`spacing`は関数で、`palette`のように名前の付いたキーを足して`sx`から使う形ではありません。余白の段を選びたいときは、数の配列を渡して添字で選ぶか、「実践：Tailwindの書き方との対応」の方法で単位を決めます（「テーマのキー：spacing」）。

`spacing`に文字も受け取る関数を渡すと、`theme.spacing('sm')`のように名前で呼べます。v9.6.0の`@mui/system`には、この名前を型に登録するための`SpacingKeyOverrides`があります。ただし型だけの仕組みで、名前を値に直す関数は自分で書きます。`sx`の`p: 'sm'`は`theme.spacing()`を通らず、`padding: sm`のまま出るので、名前で書けるのは`styled()`の中などで`theme.spacing()`を呼ぶところだけです。

### 独自のキー

`palette`や`shape`の外に、`status`のような独自のキーを足すこともできます。型は`Theme`と`ThemeOptions`の両方を広げます。公式のドキュメント（https://mui.com/material-ui/customization/theming/#custom-variables ）の例と同じ形です。

```tsx
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    status: {
      overdue: string;
    };
  }
  interface ThemeOptions {
    status?: {
      overdue?: string;
    };
  }
}

export const theme = createTheme({
  status: { overdue: '#c62828' },
});

export const DueDate = styled('span')(({ theme }) => ({
  color: theme.status.overdue,
}));
```

CSSテーマ変数を有効にしたテーマでは、独自のキーにもCSS変数が作られます。v9.6.0で`status: { overdue: '#c62828' }`を渡すと、`--mui-status-overdue`が`:root`に書かれ、`theme.vars.status.overdue`は`'var(--mui-status-overdue, #c62828)'`になります。ただし`theme.vars`の型（`ThemeVars`）には`status`が無いので、TypeScriptでは`theme.status.overdue`を使います。

独自のキーは、上の例のように`styled()`の中で`theme.status.overdue`と読みます。`sx`の名前では読めないので、1か所だけ`sx`で使うときは、`sx={(theme) => ({ color: theme.status.overdue })}`のように関数で書きます。色であれば、`palette`に足すほうが`sx`の名前と部品の`color`の両方で使えます。

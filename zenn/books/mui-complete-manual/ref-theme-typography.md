---
title: "カスタマイズ：タイポグラフィ"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Typography](https://mui.com/material-ui/customization/typography/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# タイポグラフィ（Typography）

テーマには、互いに、またレイアウトのグリッドともよく合う文字の大きさのセットが入っています。

:::message
【この本の注釈】このページの要点
- フォントファミリーは`theme.typography.fontFamily`で変えます。自前で配信するフォントは`CssBaseline`の`styleOverrides`で`@font-face`を宣言します
- 文字の大きさは`rem`で決まり、基準は`theme.typography.fontSize`（既定は14px）と`theme.typography.htmlFontSize`です
- バリアントごとにメディアクエリを書けます。`responsiveFontSizes()`を使うと自動で設定できます
- 既定の13のバリアントは個別に変えられ、独自のバリアントを足したり既定のものを無効にしたりもできます。TypeScriptでは型の拡張も要ります
:::

## フォントファミリー（Font family）

フォントファミリーは`theme.typography.fontFamily`プロパティで変えられます。

たとえば、この例は既定のRobotoの代わりにシステムのフォントを使います。

```js
const theme = createTheme({
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
  },
});
```

### 自前で配信するフォント（Self-hosted fonts）

フォントを自前で配信するには、`woff2`形式のフォントのファイルをダウンロードし、コードに読み込みます。

:::message alert
これには、`woff2`のファイルを読み込めるプラグインかローダーがビルドの過程に入っている必要があります。フォントはバンドルには埋め込まれません。CDNからではなく、自分のWebサーバーから読み込まれます。
:::

```js
import RalewayWoff2 from './fonts/Raleway-Regular.woff2';
```

次に、この新しいフォントを使うようにテーマを変えます。Ralewayをフォントフェイスとして全体に定義するには、[`CssBaseline`](https://mui.com/material-ui/react-css-baseline/)コンポーネント（または好みのほかのCSSの手段）を使えます。

```jsx
import RalewayWoff2 from './fonts/Raleway-Regular.woff2';

const theme = createTheme({
  typography: {
    fontFamily: 'Raleway, Arial',
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @font-face {
          font-family: 'Raleway';
          font-style: normal;
          font-display: swap;
          font-weight: 400;
          src: local('Raleway'), local('Raleway-Regular'), url(${RalewayWoff2}) format('woff2');
          unicodeRange: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF;
        }
      `,
    },
  },
});

// ...
return (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Box sx={{ fontFamily: 'Raleway' }}>Raleway</Box>
  </ThemeProvider>
);
```

`@font-face`の宣言をさらに足したい場合は、スタイルの上書きを文字列のCSSテンプレートの構文で書く必要があります。こうすると、先に定義した`@font-face`の宣言が置き換えられません。

## フォントサイズ（Font size）

Material UIは、フォントサイズに`rem`の単位を使います。ブラウザの`<html>`要素の既定のフォントサイズは`16px`ですが、ブラウザにはこの値を変える設定があります。`rem`の単位を使うと利用者の設定に合わせられるので、アクセシビリティへの対応がよくなります。利用者がフォントサイズの設定を変える理由はさまざまで、視力が弱いこともあれば、大きさや見る距離が大きく異なる機器に合わせて最適な設定を選ぶこともあります。

Material UIのフォントサイズを変えるには、`fontSize`プロパティを渡します。既定値は`14px`です。

```js
const theme = createTheme({
  typography: {
    // In Chinese and Japanese the characters are usually larger,
    // so a smaller fontsize may be appropriate.
    fontSize: 12,
  },
});
```

:::message
【この本の注釈】補足：コードのコメントは「中国語と日本語では文字がふつう大きめなので、小さめのフォントサイズが合うことがある」という意味です（根拠：公式のTypographyのページ）。
:::

ブラウザが計算するフォントサイズは、次の式に従います。

  ![font size calculation](https://mui.com/static/images/font-size.svg)

:::message
【この本の注釈】補足：画像の式は「計算後の値 = 仕様の値 × typography.fontSize ÷ 14 × htmlのフォントサイズ ÷ typography.htmlFontSize」です（根拠：公式のTypographyのページの原文に残っている式の注記）。
:::

### レスポンシブなフォントサイズ（Responsive font sizes）

`theme.typography.*`の[バリアント](#%E3%83%90%E3%83%AA%E3%82%A2%E3%83%B3%E3%83%88%EF%BC%88variants%EF%BC%89)のプロパティは、作られるCSSにそのまま対応します。その中で[メディアクエリ](https://mui.com/material-ui/customization/breakpoints/#api)を使えます。

```js
const baseTheme = createTheme();

const theme = createTheme({
  typography: {
    h3: {
      fontSize: '1.2rem',
      '@media (min-width:600px)': {
        fontSize: '1.5rem',
      },
      [baseTheme.breakpoints.up('md')]: {
        fontSize: '2.4rem',
      },
    },
  },
});
```

デモ「CustomResponsiveFontSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#responsive-font-sizes)）

```html-embed
<div class="mui-demo"><h3 class="x0">Responsive h3</h3></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{margin:0;font-size:1.2rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x0{font-size:1.5rem}}@media (min-width:900px){.x0{font-size:2rem}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography variant="h3">Responsive h3</Typography>
</ThemeProvider>
```

:::details CustomResponsiveFontSizes.tsx（コードの全体、22行）
```tsx:CustomResponsiveFontSizes.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const theme = createTheme();

theme.typography.h3 = {
  fontSize: '1.2rem',
  '@media (min-width:600px)': {
    fontSize: '1.5rem',
  },
  [theme.breakpoints.up('md')]: {
    fontSize: '2rem',
  },
};

export default function CustomResponsiveFontSizes() {
  return (
    <ThemeProvider theme={theme}>
      <Typography variant="h3">Responsive h3</Typography>
    </ThemeProvider>
  );
}
```
:::

この設定を自動にするには、[`responsiveFontSizes()`](https://mui.com/material-ui/customization/theming/#responsivefontsizes-theme-options-theme)ヘルパーを使って、テーマのTypographyのフォントサイズをレスポンシブにできます。

デモ「ResponsiveFontSizesChart」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#responsive-font-sizes)）

:::details ResponsiveFontSizesChart.jsx（コード、109行）
```jsx:ResponsiveFontSizesChart.jsx
// import of a small, pure module in a private demo
// bundle size and module duplication is negligible

// eslint-disable-next-line no-restricted-imports
import { convertLength } from '@mui/material/styles/cssUtils';
import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { LineChart } from '@mui/x-charts';

let theme = createTheme();
theme = responsiveFontSizes(theme);

const colors = [
  '#443dc2',
  '#2060df',
  '#277e91',
  '#378153',
  '#4d811d',
  '#63780d',
  '#996600',
];
const variants = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1'];

export default function ResponsiveFontSizesChart() {
  const convert = convertLength(theme.typography.htmlFontSize);
  const toPx = (rem) => parseFloat(convert(rem, 'px'));

  let dataset = theme.breakpoints.keys.map((key) => {
    const viewport = theme.breakpoints.values[key];
    const value = theme.breakpoints.up(key);

    const rep = { viewport };
    variants.forEach((variantName) => {
      const variant = theme.typography[variantName];
      if (variant[value]) {
        const fontSize = toPx(variant[value].fontSize);
        rep[variantName] = fontSize;
      } else if (viewport === 0) {
        const fontSize = toPx(variant.fontSize);
        rep[variantName] = fontSize;
      }
    });
    return rep;
  });

  dataset = [
    ...dataset.slice(0, dataset.length - 1),
    {
      ...dataset[dataset.length - 2],
      viewport: dataset[dataset.length - 1].viewport,

      subtitle1: dataset[0].subtitle1,
    },
  ];

  return (
    <Box sx={{ height: 380, width: '100%', color: 'black' }}>
      <LineChart
        dataset={dataset}
        series={variants.map((variantName) => ({
          curve: 'stepAfter',
          dataKey: variantName,
          label: variantName,
          connectNulls: true,
        }))}
        xAxis={[
          {
            scaleType: 'linear',
            dataKey: 'viewport',
            valueFormatter: (value) => value.toString(),
            tickNumber: 10,
            max: 1600,
            tickLabelStyle: { fontSize: 15 },
            label: 'viewport (px)',
          },
        ]}
        yAxis={[
          {
            valueFormatter: (value) => value.toString(),
            tickNumber: 5,
            min: 0,
            max: 100,
            tickLabelStyle: { fontSize: 15 },
            labelStyle: {
              fontSize: 15,
            },
            label: 'font-size (px)',
          },
        ]}
        colors={colors}
        margin={{ left: 70 }}
        sx={{
          [`.MuiChartsAxis-left .MuiChartsAxis-label`]: {
            transform: 'translateX(-5px)',
          },
          [`.MuiChartsAxis-bottom .MuiChartsAxis-label`]: {
            transform: 'translateY(5px)',
          },
          [`.MuiChartsAxis-root text`]: {
            fill: '#808080',
          },
          [`.MuiChartsAxis-root line`]: {
            stroke: '#808080',
          },
        }}
      />
    </Box>
  );
}
```
:::

下の例で動きを確かめられます。ブラウザのウィンドウの大きさを変えて、幅が各[ブレークポイント](https://mui.com/material-ui/customization/breakpoints/)をまたぐときにフォントサイズが変わるのを確かめてください。

```js
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme();
theme = responsiveFontSizes(theme);
```

デモ「ResponsiveFontSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#responsive-font-sizes)）

```html-embed
<div class="mui-demo"><div><h3 class="x0">Responsive h3</h3><h4 class="x1">Responsive h4</h4><h5 class="x2">Responsive h5</h5></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1,.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x0{font-size:2rem;line-height:1.167;letter-spacing:0em}.x1{font-size:1.5625rem;line-height:1.235;letter-spacing:0.00735em}.x2{font-size:1.25rem;line-height:1.334;letter-spacing:0em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x0{font-size:2.5707rem}}@media (min-width:900px){.x0{font-size:2.7849rem}}@media (min-width:1200px){.x0{font-size:3rem}}@media (min-width:600px){.x1{font-size:1.8219rem}}@media (min-width:900px){.x1{font-size:2.0243rem}}@media (min-width:1200px){.x1{font-size:2.125rem}}@media (min-width:600px){.x2{font-size:1.3118rem}}@media (min-width:900px){.x2{font-size:1.4993rem}}@media (min-width:1200px){.x2{font-size:1.5rem}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography variant="h3">Responsive h3</Typography>
  <Typography variant="h4">Responsive h4</Typography>
  <Typography variant="h5">Responsive h5</Typography>
</ThemeProvider>
```

:::details ResponsiveFontSizes.tsx（コードの全体、21行）
```tsx:ResponsiveFontSizes.tsx
import {
  createTheme,
  responsiveFontSizes,
  ThemeProvider,
} from '@mui/material/styles';
import Typography from '@mui/material/Typography';

let theme = createTheme();
theme = responsiveFontSizes(theme);

export default function ResponsiveFontSizes() {
  return (
    <div>
      <ThemeProvider theme={theme}>
        <Typography variant="h3">Responsive h3</Typography>
        <Typography variant="h4">Responsive h4</Typography>
        <Typography variant="h5">Responsive h5</Typography>
      </ThemeProvider>
    </div>
  );
}
```
:::

### 流動的なフォントサイズ（Fluid font sizes）

未対応です：[#15251](https://github.com/mui/material-ui/issues/15251)。

### HTMLのフォントサイズ（HTML font size）

`<html>`要素の既定のフォントサイズを変えたい場合があります。たとえば、[10pxにして計算を簡単にする方法](https://www.sitepoint.com/understanding-and-using-rem-units-in-css/)を使う場合です。

:::message alert
フォントサイズを変えると、アクセシビリティを損なうことがあります。ほとんどのブラウザは既定の大きさを16pxにしていますが、利用者はこれを変えられます。たとえば、視覚に障害のある人は、ブラウザの既定のフォントサイズを大きくしていることがあります。
:::

この場合のために`theme.typography.htmlFontSize`プロパティがあります。これは、`<html>`要素のフォントサイズがいくつかをMaterial UIに伝えます。この値で`rem`の値を調整し、計算後のフォントサイズが常に仕様どおりになるようにします。

```js
const theme = createTheme({
  typography: {
    // Tell Material UI what the font-size on the html element is.
    htmlFontSize: 10,
  },
});
```

```css
html {
  font-size: 62.5%; /* 62.5% of 16px = 10px */
}
```

下のデモを正しく表示するには、このページのHTML要素に上のCSSを当てる必要があります。

デモ「FontSizeTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#html-font-size)）

```html-embed
<div class="mui-demo"><p class="x0">body1</p></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.6rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography>body1</Typography>
</ThemeProvider>
```

:::details FontSizeTheme.tsx（コードの全体、17行）
```tsx:FontSizeTheme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  typography: {
    // Tell MUI what the font-size on the html element is.
    htmlFontSize: 10,
  },
});

export default function FontSizeTheme() {
  return (
    <ThemeProvider theme={theme}>
      <Typography>body1</Typography>
    </ThemeProvider>
  );
}
```
:::

## バリアント（Variants）

typographyのオブジェクトには、既定で[13のバリアント](https://mui.com/material-ui/react-typography/#component)があります。

- h1
- h2
- h3
- h4
- h5
- h6
- subtitle1
- subtitle2
- body1
- body2
- button
- caption
- overline

それぞれのバリアントは個別にカスタマイズできます。

```js
const theme = createTheme({
  typography: {
    subtitle1: {
      fontSize: 12,
    },
    body1: {
      fontWeight: 500,
    },
    button: {
      fontStyle: 'italic',
    },
  },
});
```

デモ「TypographyVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#variants)）

```html-embed
<div class="mui-demo"><div><h6 class="x1">subtitle</h6><p class="x2">body1</p><span class="x0" role="button" style="text-align: center;">Button</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-style:italic;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{margin:0;font-size:12px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;line-height:1.75;letter-spacing:0.00938em}.x2{margin:0;font-weight:500;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography variant="subtitle1">subtitle</Typography>
  <Typography>body1</Typography>
  <Button>Button</Button>
</ThemeProvider>
```

:::details TypographyVariants.tsx（コードの全体、29行）
```tsx:TypographyVariants.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const theme = createTheme({
  typography: {
    subtitle1: {
      fontSize: 12,
    },
    body1: {
      fontWeight: 500,
    },
    button: {
      fontStyle: 'italic',
    },
  },
});

export default function TypographyVariants() {
  return (
    <div>
      <ThemeProvider theme={theme}>
        <Typography variant="subtitle1">subtitle</Typography>
        <Typography>body1</Typography>
        <Button>Button</Button>
      </ThemeProvider>
    </div>
  );
}
```
:::

## バリアントを足す・無効にする（Adding & disabling variants）

既定のタイポグラフィのバリアントを使うだけでなく、独自のバリアントを足したり、不要なものを無効にしたりできます。手順は次のとおりです。

手順1. テーマのtypographyのオブジェクトを更新する

下のコードは、`poster`という独自のバリアントをテーマに足し、既定の`h3`のバリアントを取り除きます。

```js
const theme = createTheme({
  typography: {
    poster: {
      fontSize: '4rem',
      color: 'red',
    },
    // Disable h3 variant
    h3: undefined,
  },
});
```

手順2.（省略可）新しいバリアントの既定の意味的な要素を決める

この時点で、新しい`poster`のバリアントはもう使えます。既定では、独自のスタイルを当てた`<span>`をレンダーします。意味づけのために別のHTML要素を既定にしたい場合や、スタイルのためにインラインの`<span>`をブロックレベルの要素に替えたい場合もあります。

そのためには、テーマの段階で`Typography`コンポーネントの`variantMapping`のpropを全体に対して更新します。

```js
const theme = createTheme({
  typography: {
    poster: {
      fontSize: 64,
      color: 'red',
    },
    // Disable h3 variant
    h3: undefined,
  },
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          // Map the new variant to render a <h1> by default
          poster: 'h1',
        },
      },
    },
  },
});
```

手順3. 必要な型を更新する（TypeScriptを使っている場合）

:::message
TypeScriptを使っていない場合は、この手順を飛ばしてください。
:::

テーマの`typography`のバリアントの型と、`Typography`の`variant`のpropの型が、新しいバリアントの組み合わせを反映するようにする必要があります。

```ts
declare module '@mui/material/styles' {
  interface TypographyVariants {
    poster: React.CSSProperties;
  }

  // allow configuration using `createTheme()`
  interface TypographyVariantsOptions {
    poster?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    poster: true;
    h3: false;
  }
}
```

手順4. 新しいバリアントを使う

デモ「TypographyCustomVariant」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#adding-disabling-variants)）

```html-embed
<div class="mui-demo"><div class="x0"><h1 class="x1">poster</h1><h3 class="x2">h3</h3></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x1{margin:0}.x1{font-size:4rem;color:indianred}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>*{display:block}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Box sx={{ '& > *': { display: 'block' } }}>
    {/* @ts-ignore */}
    <Typography variant="poster">poster</Typography>
    <Typography variant="h3">h3</Typography>
  </Box>
</ThemeProvider>
```

:::details TypographyCustomVariant.tsx（コードの全体、37行）
```tsx:TypographyCustomVariant.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  typography: {
    // @ts-ignore
    poster: {
      fontSize: '4rem',
      color: 'indianred',
    },
    // Disable v3 variant
    h3: undefined,
  },
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          // @ts-ignore
          poster: 'h1', // map our new variant to render an <h1> by default
        },
      },
    },
  },
});

export default function TypographyCustomVariant() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ '& > *': { display: 'block' } }}>
        {/* @ts-ignore */}
        <Typography variant="poster">poster</Typography>
        <Typography variant="h3">h3</Typography>
      </Box>
    </ThemeProvider>
  );
}
```
:::

```jsx
<Typography variant="poster">poster</Typography>;

/* This variant is no longer supported. If you are using TypeScript it will give an error */
<Typography variant="h3">h3</Typography>;
```

## 既定値（Default values）

タイポグラフィの既定値は、[テーマの一覧](https://mui.com/material-ui/customization/default-theme/?expand-path=$.typography)で確かめられます。このページで開発者ツールのコンソールを開き、`window.theme.typography`を見ても確かめられます。

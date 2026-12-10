---
title: "Typography（タイポグラフィ）"
original: "Typography"
---

# タイポグラフィ（Typography）

<p class="description">テーマには、互いに、またレイアウトのグリッドともよく合う文字の大きさのセットが入っています。</p>

:::annot
このページの要点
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

:::warning
これには、`woff2`のファイルを読み込めるプラグインかローダーがビルドの過程に入っている必要があります。フォントはバンドルには埋め込まれません。CDNからではなく、自分のWebサーバーから読み込まれます。
:::

```js
import RalewayWoff2 from './fonts/Raleway-Regular.woff2';
```

次に、この新しいフォントを使うようにテーマを変えます。Ralewayをフォントフェイスとして全体に定義するには、[`CssBaseline`](/material-ui/react-css-baseline/)コンポーネント（または好みのほかのCSSの手段）を使えます。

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

:::annot
補足：コードのコメントは「中国語と日本語では文字がふつう大きめなので、小さめのフォントサイズが合うことがある」という意味です（根拠：公式のTypographyのページ）。
:::

ブラウザが計算するフォントサイズは、次の式に従います。

<div class="only-light-mode">
  <img alt="font size calculation" style="width: 550px; display: block;" src="/static/images/font-size.svg" width="436" height="48" />
</div>
<div class="only-dark-mode">
  <img alt="font size calculation" style="width: 550px; display: block;" src="/static/images/font-size-dark.svg" width="436" height="48" />
</div>

<!-- https://latex.codecogs.com/svg.latex?\dpi{200}&space;\text{computed}&space;=&space;\text{specification}\cdot\frac{\text{typography.fontSize}}{14}\cdot\frac{\text{html&space;fontsize}}{\text{typography.htmlFontSize}} -->

:::annot
補足：画像の式は「計算後の値 = 仕様の値 × typography.fontSize ÷ 14 × htmlのフォントサイズ ÷ typography.htmlFontSize」です（根拠：公式のTypographyのページの原文に残っている式の注記）。
:::

### レスポンシブなフォントサイズ（Responsive font sizes）

`theme.typography.*`の[バリアント](#variants)のプロパティは、作られるCSSにそのまま対応します。その中で[メディアクエリ](/material-ui/customization/breakpoints/#api)を使えます。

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

{{"demo": "CustomResponsiveFontSizes.js"}}

この設定を自動にするには、[`responsiveFontSizes()`](/material-ui/customization/theming/#responsivefontsizes-theme-options-theme)ヘルパーを使って、テーマのTypographyのフォントサイズをレスポンシブにできます。

{{"demo": "ResponsiveFontSizesChart.js", "hideToolbar": true}}

下の例で動きを確かめられます。ブラウザのウィンドウの大きさを変えて、幅が各[ブレークポイント](/material-ui/customization/breakpoints/)をまたぐときにフォントサイズが変わるのを確かめてください。

```js
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme();
theme = responsiveFontSizes(theme);
```

{{"demo": "ResponsiveFontSizes.js"}}

### 流動的なフォントサイズ（Fluid font sizes）

未対応です：[#15251](https://github.com/mui/material-ui/issues/15251)。

### HTMLのフォントサイズ（HTML font size）

`<html>`要素の既定のフォントサイズを変えたい場合があります。たとえば、[10pxにして計算を簡単にする方法](https://www.sitepoint.com/understanding-and-using-rem-units-in-css/)を使う場合です。

:::warning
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

{{"demo": "FontSizeTheme.js"}}

## バリアント（Variants）

typographyのオブジェクトには、既定で[13のバリアント](/material-ui/react-typography/#component)があります。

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

{{"demo": "TypographyVariants.js"}}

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

:::info
TypeScriptを使っていない場合は、この手順を飛ばしてください。
:::

テーマの`typography`のバリアントの型と、`Typography`の`variant`のpropの型が、新しいバリアントの組み合わせを反映するようにする必要があります。

<!-- Tested with packages/mui-material/test/typescript/augmentation/typographyVariants.spec.ts -->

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

{{"demo": "TypographyCustomVariant.js", "hideToolbar": true}}

```jsx
<Typography variant="poster">poster</Typography>;

/* This variant is no longer supported. If you are using TypeScript it will give an error */
<Typography variant="h3">h3</Typography>;
```

## 既定値（Default values）

タイポグラフィの既定値は、[テーマの一覧](/material-ui/customization/default-theme/?expand-path=$.typography)で確かめられます。このページで開発者ツールのコンソールを開き、`window.theme.typography`を見ても確かめられます。

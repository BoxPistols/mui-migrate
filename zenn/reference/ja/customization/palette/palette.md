---
title: "Palette（パレット）"
original: "Palette"
---

# パレット（Palette）

<p class="description">パレットを使うと、コンポーネントの色をブランドに合わせて変えられます。</p>

:::annot
このページの要点
- パレットの色は`main`・`light`・`dark`・`contrastText`の4つのトークンで表します
- 既定の色を上書きするときは`main`だけ渡せば、残りのトークンは`contrastThreshold`と`tonalOffset`から計算されます
- 独自の色はトークンが自動で計算されないので、すべて手で書くか`augmentColor`で作ります。TypeScriptではモジュール拡張も要ります
- ライトとダークの両方の配色は`colorSchemes`で作り、`palette`と両方を渡すと`palette`が優先されます
:::

## 色のトークン（Color tokens）

パレットの色は、4つのトークンで表します。

- `main`：その色の主な色合い
- `light`：`main`より明るい色合い
- `dark`：`main`より暗い色合い
- `contrastText`：`main`との対比がはっきりするように選ぶ、文字の色

Material UIの既定のテーマでは、primaryの色のトークンを次のように決めています。

```js
const primary = {
  main: '#1976d2',
  light: '#42a5f5',
  dark: '#1565c0',
  contrastText: '#fff',
};
```

Material Designのカラーシステムの詳細は、[色](/material-ui/customization/color/)のドキュメントを参照してください。

## 既定の色（Default colors）

テーマは、次の既定のパレットの色を持っています（`theme.palette.*`で参照できます）。

- `primary`：主なインターフェースの要素に使います。
- `secondary`：副次的なインターフェースの要素に使います。
- `error`：利用者に気付いてもらうべき要素に使います。
- `warning`：危険になりうる操作や、重要なメッセージに使います。
- `info`：中立的な情報を目立たせるのに使います。
- `success`：利用者が行った操作が成功したことを示すのに使います。

色の使い方とガイドラインの詳細は、Material Designの[カラーシステム](https://m2.material.io/design/color/the-color-system.html)を参照してください。

### 値（Values）

既定のパレットの値は、[テーマの一覧](/material-ui/customization/default-theme/?expand-path=$.palette)で確かめるか、このページで開発者ツールのコンソールを開いて（`window.theme.palette`）確かめられます。

{{"demo": "Intentions.js", "bg": "inline", "hideToolbar": true}}

既定のパレットでは、secondaryの色には`A`が付いた色合い（`A200`など）を、そのほかの色には`A`の付かない色合いを使っています。

### カスタマイズ（Customization）

テーマにパレットのオブジェクトを含めると、既定のパレットの値を上書きできます。次のパレットの色のオブジェクトのどれかを渡すと、既定のものと置き換わります。

- [`.palette.primary`](/material-ui/customization/default-theme/?expand-path=$.palette.primary)
- [`.palette.secondary`](/material-ui/customization/default-theme/?expand-path=$.palette.secondary)
- [`.palette.error`](/material-ui/customization/default-theme/?expand-path=$.palette.error)
- [`.palette.warning`](/material-ui/customization/default-theme/?expand-path=$.palette.warning)
- [`.palette.info`](/material-ui/customization/default-theme/?expand-path=$.palette.info)
- [`.palette.success`](/material-ui/customization/default-theme/?expand-path=$.palette.success)

これには、色のオブジェクトを使う方法と、色を直接渡す方法があります。

#### 色のオブジェクトを使う（Using a color object）

パレットの色をカスタマイズする最も直接的な方法は、1つ以上の[色のオブジェクト](/material-ui/customization/color/#2014-material-design-color-palettes)を読み込んで使うことです。次のように書きます。

{{"demo": "UsingColorObject.js", "defaultCodeOpen": true}}

#### 色を直接渡す（Providing the colors directly）

それぞれの色を直接変えるには、1つ以上の色のトークンを持つオブジェクトを渡します。必須なのは`main`のトークンだけです。`light`・`dark`・`contrastText`は省略でき、渡さなければ値は自動で計算されます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5733',
      // light: will be calculated from palette.primary.main,
      // dark: will be calculated from palette.primary.main,
      // contrastText: will be calculated to contrast with palette.primary.main
    },
    secondary: {
      main: '#E0C2FF',
      light: '#F5EBFF',
      // dark: will be calculated from palette.secondary.main,
      contrastText: '#47008F',
    },
  },
});
```

{{"demo": "ManuallyProvidePaletteColor.js", "defaultCodeOpen": false}}

### コントラストのしきい値（Contrast threshold）

`contrastText`のトークンは、背景と文字の対比が最も大きくなるように、`contrastThreshold`の値を使って計算されます。

コントラストのしきい値を高くすると、背景の色が明るいとみなされ、暗い`contrastText`が与えられる境目が上がります。コントラストのしきい値は線形でない曲線に沿うことに注意してください。既定値は3で、これは最小のコントラスト比が3:1であることを表します。

{{"demo": "ContrastThreshold.js", "defaultCodeOpen": false}}

### 色調のずらし幅（Tonal offset）

`light`と`dark`のトークンは、`main`の色の輝度をずらすために、`tonalOffset`の値を使って計算されます。色調のずらし幅を大きくすると、`light`のトークンはより明るく、`dark`のトークンはより暗くなります。

:::warning
これは独自の色を使うときだけに当てはまり、[既定値](#default-colors)には影響しません。
:::

たとえば、色調のずらし幅の既定値`0.2`は、輝度をおよそ2段階ずらします。そのため、`main`のトークンが`blue[500]`なら、`light`のトークンは`blue[300]`、`dark`は`blue[700]`になります。

色調のずらし幅の値には、0から1までの数（`light`と`dark`の両方のトークンに使われます）か、`light`と`dark`のキーを持つオブジェクトを渡せます。

{{"demo": "TonalOffset.js", "defaultCodeOpen": false}}

## 独自の色（Custom colors）

:::warning
[既定の色](#default-colors)と違い、独自の色のトークンは自動では計算されません。
:::

独自の色を足すには、トークンを手で書くか、`augmentColor`のユーティリティで作る必要があります。

### トークンを手で書く（Provide tokens manually）

最も単純な方法は、すべてのトークン（`main`・`light`・`dark`・`contrastText`）を手で書くことです。

```jsx
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    ochre: {
      main: '#E3D026',
      light: '#E9DB5D',
      dark: '#A29415',
      contrastText: '#242105',
    },
  },
});
```

{{"demo": "ManuallyProvideCustomColor.js", "defaultCodeOpen": false}}

:::info
対応している色の形式は、`hex`・`rgb`・`hsl`です。`oklch`のようなほかの形式を使いたいときは、[ネイティブの色](/material-ui/customization/css-theme-variables/native-color/)の機能を有効にする必要があります。
:::

<!-- #target-branch-reference -->

色を加工する必要があるときのために、`@mui/material/styles`は[いくつかのユーティリティ](https://github.com/mui/material-ui/blob/v9.x/packages/mui-material/src/styles/index.d.ts#L52-L67)を用意しています。次の例は、`alpha()`と`getContrastRatio()`のユーティリティを使い、不透明度でトークンを決める例です。

```jsx
import { createTheme, alpha, getContrastRatio } from '@mui/material/styles';

const violetBase = '#7F00FF';
const violetMain = alpha(violetBase, 0.7);

const theme = createTheme({
  palette: {
    violet: {
      main: violetMain,
      light: alpha(violetBase, 0.5),
      dark: alpha(violetBase, 0.9),
      contrastText: getContrastRatio(violetMain, '#fff') > 4.5 ? '#fff' : '#111',
    },
  },
});
```

{{"demo": "UsingStylesUtils.js", "defaultCodeOpen": false}}

### augmentColorのユーティリティでトークンを作る（Generate tokens using augmentColor utility）

ほかに、パレットの`augmentColor`のユーティリティを使って、`light`・`dark`・`contrastText`のトークンを作る方法もあります。これは既定のパレットの色に使われているのと同じ関数です。この方法では、テーマを2段階で作り、ほかのトークンの元になる`main`のトークンを渡す必要があります。

```jsx
import { createTheme } from '@mui/material/styles';

let theme = createTheme({
  // Theme customization goes here as usual, including tonalOffset and/or
  // contrastThreshold as the augmentColor() function relies on these
});

theme = createTheme(theme, {
  // Custom colors created with augmentColor go here
  palette: {
    salmon: theme.palette.augmentColor({
      color: {
        main: '#FF5733',
      },
      name: 'salmon',
    }),
  },
});
```

{{"demo": "UsingAugmentColor.js", "defaultCodeOpen": false}}

このユーティリティで決めた色には、[コントラストのしきい値](#contrast-threshold)と[色調のずらし幅](#tonal-offset)の値が使われます。

### コンポーネントで使う（Using in components）

独自の色を足したあとは、既定のパレットの色と同じように、コンポーネントで使えます。

```js
<Button color="custom">
```

### TypeScript

TypeScriptを使っているときは、独自の色のために[モジュール拡張](/material-ui/guides/typescript/#customization-of-theme)を使う必要があります。

パレットに独自の色を足すには、`Palette`と`PaletteOptions`のインターフェースにその色を足す必要があります。

<!-- tested with packages/mui-material/test/typescript/augmentation/paletteColors.spec.ts -->

```ts
declare module '@mui/material/styles' {
  interface Palette {
    custom: Palette['primary'];
  }

  interface PaletteOptions {
    custom?: PaletteOptions['primary'];
  }
}
```

コンポーネントの`color`のpropに独自の色を使うには、そのコンポーネントの`PropsColorOverrides`のインターフェースにその色を足す必要があります。次の例は、Buttonコンポーネントでの書き方です。

<!-- tested with packages/mui-material/test/typescript/augmentation/paletteColors.spec.ts -->

```ts
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    custom: true;
  }
}
```

:::annot
補足：`PropsColorOverrides`は、コンポーネントごとに`ButtonPropsColorOverrides`・`ChipPropsColorOverrides`のような名前で用意されています。`color`のpropを持つコンポーネントごとに、使う独自の色を足します（根拠：MUI v9.6.0の型の`Button.d.ts`と`Chip.d.ts`）。
:::

## 色のトークンを足す（Adding color tokens）

新しい[色のトークン](#color-tokens)を足すには、次のように、その色のオブジェクトに含めます。

```jsx
import { createTheme } from '@mui/material/styles';
import { blue } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      light: blue[300],
      main: blue[500],
      dark: blue[700],
      darker: blue[900],
    },
  },
});
```

{{"demo": "AddingColorTokens.js", "defaultCodeOpen": false}}

### TypeScript

TypeScriptを使っているときは、[モジュール拡張](/material-ui/guides/typescript/#customization-of-theme)を使い、新しい色のトークンを`PaletteColor`と`SimplePaletteColorOptions`のインターフェースに次のように足す必要があります。

<!-- tested with packages/mui-material/test/typescript/augmentation/paletteColors.spec.ts -->

```ts
declare module '@mui/material/styles' {
  interface PaletteColor {
    darker?: string;
  }

  interface SimplePaletteColorOptions {
    darker?: string;
  }
}
```

## パレットの外の色（Non-palette colors）

`theme.palette`の外に色を足す方法は、[テーマ設定の独自の変数](/material-ui/customization/theming/#custom-variables)を参照してください。

## アクセシビリティ（Accessibility）

[WCAG 2.2の達成基準1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)で決められた、少なくとも4.5:1の最小のコントラストを満たすには、次のように[コントラストのしきい値](#contrast-threshold)を4.5にした独自のテーマを作ります。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});
```

:::warning
`contrastThreshold`のパラメーターは、逆効果になる結果を生むことがあります。[APCA](https://contrast.tools/?tab=apca)での色のコントラストが良くなっているかを確かめてください（WCAG 3はこの新しいアルゴリズムを[使う予定です](https://typefully.com/DanHollick/wcag-3-and-apca-sle13GMW2Brp)）。
:::

### Windowsのハイコントラストモード（Windows High Contrast mode）

Windowsのハイコントラストモード（[強制カラー](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)とも呼ばれます）でコンポーネントを見やすくするには、v9.1.0から使える`enhanceHighContrast`のテーマの拡張関数を使います。この関数は、作り終えたテーマを受け取り、影響を受けるコンポーネントに`@media (forced-colors: active)`の上書きを当てたテーマを返します。

```js
import { createTheme, enhanceHighContrast } from '@mui/material/styles';

const theme = enhanceHighContrast(createTheme());
```

既定では、[CSSのシステムカラーのキーワード](https://www.w3.org/TR/css-color-4/#css-system-colors)（`Highlight`、`HighlightText`、`ButtonBorder`など）を使います。ブランドやデザインの要件に合わせて、個々のトークンをほかの[システムカラー](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/system-color)で上書きできます。対になるトークンを上書きするときは、互いの対比がブラウザーで保証されている値を選んでください。たとえば、`SelectedItem`は必ず`SelectedItemText`と、`Highlight`は`HighlightText`と対になります。

```js
import { createTheme, enhanceHighContrast } from '@mui/material/styles';

const theme = enhanceHighContrast(createTheme(), {
  // Use the system's selection colors for active or toggled controls.
  activeBackground: 'SelectedItem',
  activeText: 'SelectedItemText',
});
```

使えるトークンは次のとおりです。いまの環境で、ブラウザーがそれぞれのシステムカラーのキーワードをどの色にしているかも示しています。

{{"demo": "HighContrastTokens.js", "bg": "inline", "hideToolbar": true}}

## 色を選ぶ（Picking colors）

参考になるものを探していますか。Material Designのチームは、そのための[パレットを設定するツール](/material-ui/customization/color/#picking-colors)を作っています。

## 配色（Color schemes）

テーマを分けて作らずに、組み込みのライトとダークの両方の配色を足すには、`colorSchemes: { light: true, dark: true }`を使います。これで、両方の配色の既定のトークンが作られます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  colorSchemes: {
    light: true,
    dark: true,
  },
});
```

それぞれの配色の既定のトークンを上書きするには、次のように、同じ[パレットのオブジェクト](#customization)を使います。

```js
const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#FF5733',
        },
        // ...other tokens
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#E0C2FF',
        },
        // ...other tokens
      },
    },
  },
});
```

:::warning
`colorSchemes`のAPIは`palette`のAPIを拡張したもので、Material UI v6からはこの目的に推奨されるAPIです。`colorSchemes`と`palette`の両方を渡すと、後者が前者で決めたスタイルを上書きします。

```js
const theme = createTheme({
  palette: {
    primary: {
      main: '...',
    },
  },
  colorSchemes: {
    light: {
      // This will be replaced by the palette defined above
      palette: {
        primary: {
          main: '...',
        },
      },
    },
    dark: { ... },
  },
});
```

:::

## ダークモード（Dark mode）

テーマにダークモードを用意する方法の詳細は、[ダークモードのガイド](/material-ui/customization/dark-mode/)を参照してください。

---
title: "Color（色）"
original: "Color"
---

# 色（Color）

<p class="description">色で意味を伝えます。追加の設定なしで、Material Designのガイドラインにあるすべての色を使えます。</p>

Material Designの[カラーシステム](https://m2.material.io/design/color/)を使うと、ブランドやスタイルに合った色のテーマを作れます。

:::annot
このページの要点
- 公式の色のツールや、このページのPlaygroundで選んだ色を、`createTheme()`の`palette`にそのまま渡せます
- `main`だけを渡せば、`light`・`dark`・`contrastText`は`createTheme()`が計算します
- 2014年のMaterial Designの色は、`@mui/material/colors`から`red[500]`や`purple.A200`のように読み込めます
- Material UIが確保するコントラスト比は3:1で、WCAG 2.2のAAに合わせるには最小のコントラスト比を上げる設定が要ります
:::

## 色を選ぶ（Picking colors）

### 公式の色のツール（Official color tool）

Material Designのチームは、パレットを設定するための優れたツールも作っています。[material.io/resources/color/](https://m2.material.io/inline-tools/color/)。UIのカラーパレットを作れるほか、任意の色の組み合わせのアクセシビリティの水準を測れます。

<a href="https://m2.material.io/inline-tools/color/" target="_blank" rel="noopener nofollow" class="remove-link-arrow">
  <img src="/static/images/color/colorTool.png" alt="Official color tool" style="width: 574px" width="1148" height="610" />
</a>
<br />
<br />

ツールの出力は、`createTheme()`関数に渡せます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      light: '#757ce8',
      main: '#3f50b5',
      dark: '#002884',
      contrastText: '#fff',
    },
    secondary: {
      light: '#ff7961',
      main: '#f44336',
      dark: '#ba000d',
      contrastText: '#000',
    },
  },
});
```

### Playground

[material.io/design/color](https://m2.material.io/design/color/)の配色をMaterial UIのドキュメントの上で試すには、下のパレットとスライダーで色を選びます。PrimaryとSecondaryのテキストフィールドに16進数の値を入力することもできます。

{{"demo": "ColorTool.js", "hideToolbar": true, "bg": true}}

色の見本に表示される出力は、そのまま[`createTheme()`](/material-ui/customization/theming/#createtheme-options-args-theme)関数に貼り付けられます（[`ThemeProvider`](/material-ui/customization/theming/#theme-provider)と一緒に使います）：

```jsx
import { createTheme } from '@mui/material/styles';
import { purple } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: purple[500],
    },
    secondary: {
      main: '#f44336',
    },
  },
});
```

渡す必要があるのは`main`の色だけです（`light`、`dark`、`contrastText`もカスタマイズしたい場合を除きます）。ほかの色は、[テーマのカスタマイズ](/material-ui/customization/palette/)の節で説明しているとおり、`createTheme()`が計算します。

既定のprimaryやsecondaryの色合いを使う場合は、色のオブジェクトを渡すと、`createTheme()`がmain、light、darkにMaterialの色の中から適した色合いを使います。

### コミュニティのツール（Tools by the community）

- [mui-theme-creator](https://zenoo.github.io/mui-theme-creator/)：Material UIのコンポーネントライブラリのテーマを設計し、カスタマイズするためのツールです。基本的なサイトのテンプレートが入っていて、さまざまなコンポーネントと、それらがテーマからどう影響を受けるかを確かめられます
- [MUI Theme Builder](https://petertyliu.github.io/mui-theme-builder/)：Material UIのテーマを生成し、プレビューし、編集するツールです
- [Material palette generator](https://m2.material.io/inline-tools/color/)：入力した任意の色から、パレットを生成できます。
- [MUI Theme Customizer](https://mansourcodes.github.io/mui-theme-customizer/)：Material UIのテーマを試したり生成したりしやすくするツールです。

## 2014年のMaterial Designのカラーパレット（2014 Material Design color palettes）

これらのカラーパレットは、2014年にMaterial Designが作ったもので、互いに調和するように設計された色でできています。ブランドのパレットを作るのに使えます。調和のとれたパレットを自分で生成するには、パレットの生成ツールを使います。

### 重要な用語（Important Terms）

- 「パレット」：パレットは色の集まりで、色相とその濃淡からなります。Material UIは、Material Designのガイドラインにあるすべての色を提供しています。[このカラーパレット](#color-palette)は、互いに調和する色で設計されています。
- 「色相と濃淡（Hue & Shade）」：パレットの中の1つの色は、「red」のような色相と、「500」のような濃淡からなります。「red 50」はredの中で最も明るい濃淡（ピンクです）で、「red 900」は最も暗い濃淡です。また、ほとんどの色相には、`A`で始まる「アクセント」の濃淡があります。

### カラーパレット（Color palette）

色相（red、pinkなど）と濃淡（500、600など）を指定して、次のように色を読み込めます。

```jsx
import { red } from '@mui/material/colors';

const color = red[500];
```

{{"demo": "Color.js", "hideToolbar": true, "bg": "inline"}}

### 例（Examples）

たとえば、補色の関係にあるprimaryとaccentの色、「red 500」と「purple A200」は、次のように参照できます。

```js
import { purple, red } from '@mui/material/colors';

const primary = red[500]; // #f44336
const accent = purple['A200']; // #e040fb
const accent = purple.A200; // #e040fb (alternative method)
```

### アクセシビリティ（Accessibility）

[WCAG 2.2の達成基準1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)は、テキストと画像化されたテキストの視覚的な表示に、少なくとも4.5:1のコントラスト比を確保するよう勧めています。Material UIがいま確保しているのは3:1のコントラスト比だけです。WCAG 2.2のレベルAAに準拠したい場合は、[テーマのカスタマイズ](/material-ui/customization/palette/#accessibility)の節で説明しているとおり、最小のコントラスト比を上げられます。

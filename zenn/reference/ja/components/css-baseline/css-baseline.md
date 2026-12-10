---
title: "CssBaseline（CSSの基準）"
original: "CSS Baseline"
---

# CSSの基準（CSS Baseline）

<p class="description">CssBaselineコンポーネントは、整った、一貫した、簡素な土台のスタイルを最初に用意し、その上に作り始められるようにします。</p>

:::annot
このページの要点
- CssBaselineは、ページ全体のCSSを整えるコンポーネントで、アプリの最上位に1つ置きます
- 一部の範囲だけに当てたいときは`ScopedCssBaseline`を使います
- 余白の除去、背景色、`box-sizing`、本文のタイポグラフィを設定します
- `enableColorScheme`を付けると、テーマの`palette.mode`に合わせて`color-scheme`を設定します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 全体のリセット（Global reset）

HTMLの要素と属性のスタイルをそろえる設定を集めた[normalize.css](https://github.com/necolas/normalize.css)を知っている人もいるでしょう。

```jsx
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';

export default function MyApp() {
  return (
    <React.Fragment>
      <CssBaseline />
      {/* The rest of your application */}
    </React.Fragment>
  );
}
```

## 子要素の範囲に限る（Scoping on children）

ただし、Webサイトを少しずつMaterial UIへ移行している場合は、全体のリセットを使えないことがあります。`ScopedCssBaseline`コンポーネントを使うと、基準のスタイルを子要素だけに当てられます。

```jsx
import * as React from 'react';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import MyApp from './MyApp';

export default function MyApp() {
  return (
    <ScopedCssBaseline>
      {/* The rest of your application */}
      <MyApp />
    </ScopedCssBaseline>
  );
}
```

注意：box-sizingの衝突を避けるため、上の例のように`ScopedCssBaseline`を最初にインポートしてください。

## 方針（Approach）

### ページ（Page）

ページ全体の既定のスタイルを良くするため、`<html>`要素と`<body>`要素を変えます。具体的には次のとおりです。

- すべてのブラウザーで、外側の余白（margin）を取り除きます。
- Material Designの既定の背景色を当てます。通常の機器では[`theme.palette.background.default`](/material-ui/customization/default-theme/?expand-path=$.palette.background)を使い、印刷では白の背景を使います。
- `CssBaseline`に`enableColorScheme`を渡すと、`<html>`に[`color-scheme`](https://web.dev/articles/color-scheme)を当てて、ネイティブのコンポーネントの色を設定します。使う値は、テーマのプロパティ`theme.palette.mode`から取ります。

### レイアウト（Layout）

- `<html>`要素で、`box-sizing`を全体に`border-box`に設定します。`*::before`と`*::after`を含むすべての要素がこのプロパティを継承するように宣言します。これにより、内側の余白（padding）や枠線のために、要素の宣言した幅を超えることがなくなります。

### スクロールバー（Scrollbars）

:::error
このAPIは非推奨です。代わりに[color-scheme](#color-scheme)を使うことを検討してください。
:::

スクロールバーの色をカスタマイズして、コントラストを上げられます（特にWindowsで）。テーマに次のコードを足します（ダークモードの場合）。

```jsx
import darkScrollbar from '@mui/material/darkScrollbar';

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => ({
        body: themeParam.palette.mode === 'dark' ? darkScrollbar() : null,
      }),
    },
  },
});
```

ただし、この補助の関数を使う（そして`-webkit-scrollbar`をカスタマイズする）と、macOSで常にスクロールバーが表示されるようになることに注意してください。

### 配色の方式（Color scheme）

このAPIは、@mui/material（バージョン5.1.0）で入りました。CSSの`color-scheme`プロパティを使って、スクロールバーなどのネイティブのコンポーネントを`"light"`と`"dark"`のモードで切り替えます。有効にするには、次のように`enableColorScheme=true`を設定します。

```jsx
<CssBaseline enableColorScheme />

// or

<ScopedCssBaseline enableColorScheme >
  {/* The rest of your application using color-scheme*/}
</ScopedCssBaseline>
```

:::annot
補足：テーマに`colorSchemes`があるとき、`enableColorScheme`はテーマの配色ごとのセレクターに、それぞれの`palette.mode`の`color-scheme`を当てます（根拠：MUI v9.6.0のCssBaselineの実装）。
:::

### タイポグラフィ（Typography）

- `<html>`に基準のfont-sizeは宣言しませんが、16px（ブラウザーの既定）を前提にします。`<html>`の既定のフォントの大きさを変えたときの影響については、[テーマのドキュメント](/material-ui/customization/typography/#html-font-size)のページで詳しく説明しています。
- `<body>`要素に、`theme.typography.body1`のスタイルを設定します。
- `<b>`要素と`<strong>`要素のfont-weightを、`theme.typography.fontWeightBold`に設定します。
- Robotoのフォントがきれいに表示されるよう、独自のフォントのスムージングを有効にします。

## カスタマイズ（Customization）

これらのコンポーネントの出力を変えるには、ドキュメントの[全体のカスタマイズ](/material-ui/customization/how-to-customize/#4-global-css-override)の節を見てください。

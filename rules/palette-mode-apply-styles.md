---
id: palette-mode-apply-styles
title: ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く
summary: CSS変数のテーマではpalette.modeの分岐がダークで効かないので、theme.applyStyles('dark')に直します。
visible: 変換前は、ダークに切り替えても明るい側の色のまま描かれ、背景と文字の色が合わずに読めなくなります。変換後は、ダークでは暗い色になります。
refs:
  - CSS theme variables: Applying dark styles | https://mui.com/material-ui/customization/css-theme-variables/usage/#applying-dark-styles
  - Dark mode: Styling in dark mode | https://mui.com/material-ui/customization/dark-mode/#styling-in-dark-mode
---

## 何が問題か

`bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff')`のように、テーマの`palette.mode`で色を分ける書き方は、CSS変数を使うテーマ（`cssVariables: true`）では正しく動きません。CSS変数のテーマでは、ライトとダークの切り替えをCSSが行い、JavaScriptから見えるテーマはライトのままだからです。MUIの公式ドキュメントにも"Do not use theme.palette.mode to switch between light and dark styles"とあります。

mui-migrateの見本では、変換前の`StatusPanel`がダークで白いパネルのままになり、文字も白くなって読めませんでした。

## どう直すか

明るいときの値を普通に書き、ダークのときの値を`theme.applyStyles('dark', { ... })`に分けます。sxでは配列の形で書きます。sxは`[{ ... }, (theme) => ({ ... })]`のように配列も受け取り、前から順に重ねて当てます。テーマを使う部分だけを関数にして、配列の2つ目に置きます。

自分のプロジェクトがCSS変数のテーマかどうかは、テーマを作るコード（`createTheme`）に`cssVariables: true`があるかで分かります。ブラウザの開発者ツールで`<html>`の要素に`--mui-palette-`で始まる変数が並んでいれば、CSS変数のテーマです。

`theme.applyStyles`で当てた見た目は、外で書いた見た目より強く当たります（公式ドキュメントに記載）。あとから上書きしたいときは、上書きする側も`theme.applyStyles`で書いてください。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
<Paper sx={{ p: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }} />
```

## 正解例

```tsx
<Paper
  sx={[
    // 明るいときの見た目
    { p: 2, bgcolor: 'common.white' },
    // ダークのときだけ上書きする見た目
    (theme) => theme.applyStyles('dark', { bgcolor: '#1c2320' }),
  ]}
/>
```

styledで書くときは、明るいときの見た目のあとに`...theme.applyStyles('dark', { ... })`を広げて置きます。

```tsx
const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.vars.palette.common.white,
  ...theme.applyStyles('dark', { backgroundColor: '#1c2320' }),
}));
```

ダークの`#1c2320`は直書きの色のままです。どのテーマの色に当てるかは人が決めます（「直書きの色はテーマの色にする」を参照）。

## 確かめ方

`npm run compare`（手順は[はじめに](start.md)の「見た目が変わっていないか確かめる」）では、この直しをした手順のダークだけに差が出ます。これは直したことによる「意図した差」で、画面でも分けて表示します。ダークで文字が読めるようになったことを画面で確かめてください。

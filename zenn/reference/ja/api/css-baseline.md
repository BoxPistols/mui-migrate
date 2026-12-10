---
title: "CssBaseline API"
original: "CssBaseline API"
---

# CssBaseline API

ReactのCssBaselineコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [CSS Baseline](/material-ui/react-css-baseline/)

## インポート（Import）
```jsx
import CssBaseline from '@mui/material/CssBaseline';
// or
import { CssBaseline } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


その上に組み立てていくための、整っていて一貫した簡潔な土台を手早く用意します。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ノードを囲むことができます。 |
| enableColorScheme | bool | false | theme.palette.modeを使うために、CSSのcolor-schemeプロパティを有効にします。詳細は<https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme>を、ブラウザーの対応状況は<https://caniuse.com/?search=color-scheme>を参照してください。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CssBaseline/CssBaseline.js)を見ることを検討してください。

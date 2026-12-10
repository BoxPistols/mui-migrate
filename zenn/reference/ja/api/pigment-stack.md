---
title: "PigmentStack API"
original: "PigmentStack API"
---

# PigmentStack API

ReactのPigmentStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](/material-ui/react-stack/)

## インポート（Import）
```jsx
import PigmentStack from '@mui/material/PigmentStack';
// or
import { PigmentStack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| { lg?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', md?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', sm?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xl?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xs?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row' } | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| { lg?: number\| string, md?: number\| string, sm?: number\| string, xl?: number\| string, xs?: number\| string }\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentStack/PigmentStack.tsx)を見ることを検討してください。

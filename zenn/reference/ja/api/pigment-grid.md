---
title: "PigmentGrid API"
original: "PigmentGrid API"
---

# PigmentGrid API

ReactのPigmentGridコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Grid](/material-ui/react-grid/)

## インポート（Import）
```jsx
import PigmentGrid from '@mui/material/PigmentGrid';
// or
import { PigmentGrid } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| columns | Array<number>\| number\| object | 12 | 列の数です。 |
| columnSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の水平方向の間隔を定めます。spacing propの値を上書きします。 |
| container | bool | false | trueの場合、コンポーネントはflexの「container」として振る舞います。「item」は「container」で囲んでください。 |
| direction | 'row'\| 'row-reverse'\| Array<'row'\| 'row-reverse'>\| object | 'row' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| offset | Array<number>\| number\| object | \- | グリッドのオフセットを定めます。 |
| rowSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の垂直方向の間隔を定めます。spacing propの値を上書きします。 |
| size | Array<number>\| number\| object | \- | グリッドの列の数を定めます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | itemタイプのコンポーネントの間の間隔を定めます。containerタイプのコンポーネントでのみ使えます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| wrap | 'nowrap'\| 'wrap-reverse'\| 'wrap' | 'wrap' | flex-wrapのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentGrid/PigmentGrid.tsx)を見ることを検討してください。

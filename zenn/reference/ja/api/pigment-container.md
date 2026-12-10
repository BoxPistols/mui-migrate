---
title: "PigmentContainer API"
original: "PigmentContainer API"
---

# PigmentContainer API

ReactのPigmentContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Container](/material-ui/react-container/)

## インポート（Import）
```jsx
import PigmentContainer from '@mui/material/PigmentContainer';
// or
import { PigmentContainer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| fixed | bool | false | 最大幅を、現在のブレークポイントの最小幅に合わせます。完全に流動的なビューポートに合わせるのではなく、決まったサイズの組み合わせに向けてデザインしたい場合に役立ちます。既定では流動的です。 |
| maxWidth | 'lg'\| 'md'\| 'sm'\| 'xl'\| 'xs'\| false | 'lg' | コンテナの最大幅（max-width）を決めます。コンテナの幅は画面のサイズに応じて広がります。maxWidthを無効にするにはfalseにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentContainer/PigmentContainer.tsx)を見ることを検討してください。

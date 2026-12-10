---
title: "Skeleton API"
original: "Skeleton API"
---

# Skeleton API

ReactのSkeletonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Skeleton](/material-ui/react-skeleton/)

## インポート（Import）
```jsx
import Skeleton from '@mui/material/Skeleton';
// or
import { Skeleton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| animation | 'pulse'\| 'wave'\| false | 'pulse' | アニメーションです。falseの場合、アニメーションの効果は無効になります。 |
| children | node | \- | 幅と高さを決める元にする、任意の子要素です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| height | number\| string | \- | スケルトンの高さです。スケルトンを文字の要素ではなく、たとえばカードに合わせたいときに役立ちます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rectangular'\| 'rounded'\| 'text'\| string | 'text' | 描画する内容の種類です。 |
| width | number\| string | \- | スケルトンの幅です。スケルトンが、自身の幅を持たないインライン要素の中にあるときに役に立ちます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiSkeleton`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSkeleton-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-fitContent | fitContent | コンポーネントにchildrenが渡され、widthが無いときに適用されるスタイルです。 |
| .MuiSkeleton-heightAuto | heightAuto | コンポーネントにchildrenが渡され、heightが無いときに適用されるスタイルです。 |
| .MuiSkeleton-pulse | pulse | animation="pulse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-rectangular | rectangular | variant="rectangular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-wave | wave | animation="wave"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-withChildren | withChildren | コンポーネントにchildrenが渡されたときに適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Skeleton/Skeleton.js)を見ることを検討してください。

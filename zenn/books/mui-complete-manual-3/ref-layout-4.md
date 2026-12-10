---
title: "部品：Box・Container・Grid・Stack（4/4）PigmentGrid API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [PigmentGrid API](https://mui.com/material-ui/api/pigment-grid/)
- [PigmentStack API](https://mui.com/material-ui/api/pigment-stack/)
- [Stack API](https://mui.com/material-ui/api/stack/)
:::

## PigmentGrid API

ReactのPigmentGridコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Grid](https://mui.com/material-ui/react-grid/)

### インポート（Import）
```jsx
import PigmentGrid from '@mui/material/PigmentGrid';
// or
import { PigmentGrid } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| wrap | 'nowrap'\| 'wrap-reverse'\| 'wrap' | 'wrap' | flex-wrapのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentGrid/PigmentGrid.tsx)を見ることを検討してください。

## PigmentStack API

ReactのPigmentStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](https://mui.com/material-ui/react-stack/)

### インポート（Import）
```jsx
import PigmentStack from '@mui/material/PigmentStack';
// or
import { PigmentStack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| { lg?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', md?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', sm?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xl?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xs?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row' } | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| { lg?: number\| string, md?: number\| string, sm?: number\| string, xl?: number\| string, xs?: number\| string }\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentStack/PigmentStack.tsx)を見ることを検討してください。

## Stack API

ReactのStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](https://mui.com/material-ui/react-stack/)

### インポート（Import）
```jsx
import Stack from '@mui/material/Stack';
// or
import { Stack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| object | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| useFlexGap | bool | false | trueの場合、子要素にmarginを当てる代わりに、CSSのflexboxのgapを使います。CSSのgapを使うと既知の制限は無くなりますが、一部のブラウザでは完全には対応していません。このフラグを使う前に<https://caniuse.com/?search=flex%20gap>を確かめることをおすすめします。このフラグをアプリ全体で有効にするには、テーマの既定のpropsの設定に従ってください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStack`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stack/Stack.js)を見ることを検討してください。

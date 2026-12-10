---
title: "部品：Card・Paper（3/3）CardMedia API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CardMedia API](https://mui.com/material-ui/api/card-media/)
- [Paper API](https://mui.com/material-ui/api/paper/)
:::

## CardMedia API

ReactのCardMediaコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)

### インポート（Import）
```jsx
import CardMedia from '@mui/material/CardMedia';
// or
import { CardMedia } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| image | string | 背景の画像として表示する画像です。imageとsrcのどちらかのpropを指定する必要があります。呼び出し側でheightを指定しないと画像が見えない点に注意してください。 |
| src | string | imageプロパティの別名です。メディアのコンポーネントでだけ使えます。メディアのコンポーネントはvideo、audio、picture、iframe、imgです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardMedia`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCardMedia-img | img | component="picture or img"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCardMedia-media | media | component="video, audio, picture, iframe, or img"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCardMedia-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardMedia/CardMedia.js)を見ることを検討してください。

## Paper API

ReactのPaperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Paper](https://mui.com/material-ui/react-paper/)

### インポート（Import）
```jsx
import Paper from '@mui/material/Paper';
// or
import { Paper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| elevation | integer | 1 | 影の深さで、仕様のdpに対応します。0から24までの値を受け付けます。 |
| square | bool | false | trueの場合、角丸を無効にします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'elevation'\| 'outlined'\| string | 'elevation' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiPaper`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiPaper-elevation | elevation | variant="elevation"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation0 | elevation0 | elevation={0}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation1 | elevation1 | elevation={1}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation10 | elevation10 | elevation={10}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation11 | elevation11 | elevation={11}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation12 | elevation12 | elevation={12}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation13 | elevation13 | elevation={13}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation14 | elevation14 | elevation={14}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation15 | elevation15 | elevation={15}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation16 | elevation16 | elevation={16}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation17 | elevation17 | elevation={17}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation18 | elevation18 | elevation={18}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation19 | elevation19 | elevation={19}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation2 | elevation2 | elevation={2}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation20 | elevation20 | elevation={20}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation21 | elevation21 | elevation={21}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation22 | elevation22 | elevation={22}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation23 | elevation23 | elevation={23}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation24 | elevation24 | elevation={24}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation3 | elevation3 | elevation={3}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation4 | elevation4 | elevation={4}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation5 | elevation5 | elevation={5}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation6 | elevation6 | elevation={6}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation7 | elevation7 | elevation={7}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation8 | elevation8 | elevation={8}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-elevation9 | elevation9 | elevation={9}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaper-root | root | ルート要素に適用されるスタイルです。 |
| .MuiPaper-rounded | rounded | square={true}でない場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Paper/Paper.js)を見ることを検討してください。

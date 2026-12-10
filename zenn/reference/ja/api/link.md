---
title: "Link API"
original: "Link API"
---

# Link API

ReactのLinkコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](/material-ui/react-breadcrumbs/)
- [Links](/material-ui/react-link/)

## インポート（Import）
```jsx
import Link from '@mui/material/Link';
// or
import { Link } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Typography](/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| 'textPrimary'\| 'textSecondary'\| 'textDisabled'\| string | 'primary' | リンクの色です。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| TypographyClasses | object | \- | [Typography](https://mui.com/material-ui/api/typography/)要素に適用するclasses propです。 |
| underline | 'always'\| 'hover'\| 'none' | 'always' | リンクにいつ下線を付けるかを決めます。 |
| variant | 'body1'\| 'body2'\| 'button'\| 'caption'\| 'h1'\| 'h2'\| 'h3'\| 'h4'\| 'h5'\| 'h6'\| 'inherit'\| 'overline'\| 'subtitle1'\| 'subtitle2'\| string | 'inherit' | テーマのタイポグラフィのスタイルを適用します。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Linkでも[Typography](/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiLink`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-focusVisible |  | リンクがキーボードでフォーカスされているときに、ルート要素に適用される状態のクラスです。 |
| .MuiLink-button | button | component="button"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLink-root | root | ルート要素に適用されるスタイルです。 |
| .MuiLink-underlineAlways | underlineAlways | underline="always"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLink-underlineHover | underlineHover | underline="hover"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLink-underlineNone | underlineNone | underline="none"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Link/Link.js)を見ることを検討してください。

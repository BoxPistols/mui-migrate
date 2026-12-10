---
title: "部品：IconsとMaterial Icons（2/2）APIリファレンス"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Icon API](https://mui.com/material-ui/api/icon/)
- [SvgIcon API](https://mui.com/material-ui/api/svg-icon/)
:::

# APIリファレンス

## Icon API

ReactのIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](https://mui.com/material-ui/icons/)
- [Material Icons](https://mui.com/material-ui/material-icons/)

### インポート（Import）
```jsx
import Icon from '@mui/material/Icon';
// or
import { Icon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| baseClassName | string | 'material-icons' | アイコンに適用する基本のクラスです。既定は'material-icons'ですが、使っているアイコンフォントに合うほかの基本のクラス（たとえばmaterial-icons-rounded、fasなど）に変えられます。 |
| children | node | \- | アイコンフォントの合字の名前です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Icon/Icon.js)を見ることを検討してください。

## SvgIcon API

ReactのSvgIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](https://mui.com/material-ui/icons/)
- [Material Icons](https://mui.com/material-ui/material-icons/)

### インポート（Import）
```jsx
import SvgIcon from '@mui/material/SvgIcon';
// or
import { SvgIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | SVG要素に渡すノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。SVG要素にcolor属性を付けるにはhtmlColor propを使えます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| htmlColor | string | \- | SVG要素にcolor属性を当てます。 |
| inheritViewBox | bool | false | trueの場合、ルートのノードが独自のコンポーネントのviewBoxを引き継ぎ、viewBox propは無視されます。独自のコンポーネントを参照し、そのコンポーネントのviewBoxをSvgIconからルートのノードに渡したいときに役立ちます。 |
| shapeRendering | string | \- | shape-rendering属性です。各値の動作は[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering)で説明されています。アイコンがぼやける問題があるときは、このpropを調べてください。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| titleAccess | string | \- | それを含む要素に、人が読める題を付けます。<https://www.w3.org/TR/SVG-access/#Equivalent> |
| viewBox | string | '0 0 24 24' | SVG要素の中で、単位の無い座標が何を意味するかを定め直せます。たとえばSVG要素の幅が500、高さが200のときにviewBox="0 0 50 20"を渡すと、SVGの中の座標は左上（0,0）から右下（50,20）までになり、1単位が10pxに相当します。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSvgIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSvgIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeMedium | fontSizeMedium | fontSize="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SvgIcon/SvgIcon.js)を見ることを検討してください。

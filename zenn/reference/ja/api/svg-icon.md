---
title: "SvgIcon API"
original: "SvgIcon API"
---

# SvgIcon API

ReactのSvgIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](/material-ui/icons/)
- [Material Icons](/material-ui/material-icons/)

## インポート（Import）
```jsx
import SvgIcon from '@mui/material/SvgIcon';
// or
import { SvgIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | SVG要素に渡すノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。SVG要素にcolor属性を付けるにはhtmlColor propを使えます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| htmlColor | string | \- | SVG要素にcolor属性を当てます。 |
| inheritViewBox | bool | false | trueの場合、ルートのノードが独自のコンポーネントのviewBoxを引き継ぎ、viewBox propは無視されます。独自のコンポーネントを参照し、そのコンポーネントのviewBoxをSvgIconからルートのノードに渡したいときに役立ちます。 |
| shapeRendering | string | \- | shape-rendering属性です。各値の動作は[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering)で説明されています。アイコンがぼやける問題があるときは、このpropを調べてください。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| titleAccess | string | \- | それを含む要素に、人が読める題を付けます。<https://www.w3.org/TR/SVG-access/#Equivalent> |
| viewBox | string | '0 0 24 24' | SVG要素の中で、単位の無い座標が何を意味するかを定め直せます。たとえばSVG要素の幅が500、高さが200のときにviewBox="0 0 50 20"を渡すと、SVGの中の座標は左上（0,0）から右下（50,20）までになり、1単位が10pxに相当します。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiSvgIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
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

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SvgIcon/SvgIcon.js)を見ることを検討してください。

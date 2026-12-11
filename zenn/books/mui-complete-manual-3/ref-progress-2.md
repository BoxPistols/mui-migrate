---
title: "部品：Progress・Skeleton（2/2）色（Color）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Skeleton](https://mui.com/material-ui/react-skeleton/)
- [CircularProgress API](https://mui.com/material-ui/api/circular-progress/)
- [LinearProgress API](https://mui.com/material-ui/api/linear-progress/)
- [Skeleton API](https://mui.com/material-ui/api/skeleton/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 色（Color）

このコンポーネントの色は、CSSのプロパティ`background-color`を変えてカスタマイズできます。これは特に黒い背景の上で役立ちます（そうしないとスケルトンが見えなくなるためです）。

デモ「SkeletonColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#color)）

![デモ「SkeletonColor」の画面](/images/mui-complete-manual/components/skeleton/SkeletonColor.png =700x)

```tsx
<Skeleton
  sx={{ bgcolor: 'grey.900' }}
  variant="rectangular"
  width={210}
  height={118}
/>
```

:::details SkeletonColor.tsx（コードの全体、23行）
```tsx:SkeletonColor.tsx
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

export default function SkeletonColor() {
  return (
    <Box
      sx={{
        bgcolor: '#121212',
        p: 8,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Skeleton
        sx={{ bgcolor: 'grey.900' }}
        variant="rectangular"
        width={210}
        height={118}
      />
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

スケルトンの画面は、従来のスピナーの方法の代わりになります。抽象的な部品を見せるのではなく、スケルトンの画面はこれから表示されるものを予期させ、認知の負荷を減らします。

スケルトンの背景の色は、良い条件（十分な周りの明るさ、良い画面、視覚の障害が無い）で見える最小の輝度を使っています。

### ARIA

ありません。

### キーボード（Keyboard）

スケルトンには、フォーカスが移りません。

# APIリファレンス

## CircularProgress API

ReactのCircularProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](https://mui.com/material-ui/react-progress/)

### インポート（Import）
```jsx
import CircularProgress from '@mui/material/CircularProgress';
// or
import { CircularProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disableShrink | bool | false | trueの場合、縮むアニメーションを無効にします。variantがindeterminateのときだけ効きます。 |
| enableTrackSlot | bool | false | trueの場合、進捗の控えめな背景を表示するために、トラックの円のスロットをマウントします。sizeとthicknessはトラックのスロットにも適用され、進捗の円とそろいます。 |
| max | number | 100 | determinateのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateのバリアントで、進捗のインジケーターの最小値です。 |
| size | number\| string | 40 | コンポーネントのサイズです。数値の場合は、単位はピクセルとみなされます。文字列の場合は、'3rem'のようにCSSの単位を付ける必要があります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| thickness | number | 3.6 | 円の太さです。 |
| value | number | props.min ?? 0 | determinateのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| variant | 'determinate'\| 'indeterminate' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateを使います。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCircularProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCircularProgress-circle | circle | 円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-circleDisableShrink | circleDisableShrink | disableShrink={true}の場合に、円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-root | root | ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-svg | svg | svg要素に適用されるスタイルです。 |
| .MuiCircularProgress-track | track | enableTrackSlot={true}の場合に、trackスロットに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CircularProgress/CircularProgress.js)を見ることを検討してください。

## LinearProgress API

ReactのLinearProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](https://mui.com/material-ui/react-progress/)

### インポート（Import）
```jsx
import LinearProgress from '@mui/material/LinearProgress';
// or
import { LinearProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| max | number | 100 | determinateとbufferのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateとbufferのバリアントで、進捗のインジケーターの最小値です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | determinateとbufferのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| valueBuffer | number | \- | bufferのバリアントの値です。minとmaxの間の値です。 |
| variant | 'buffer'\| 'determinate'\| 'indeterminate'\| 'query' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateかqueryを使います。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiLinearProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiLinearProgress-bar | bar | 重ねて表示するbar1とbar2の要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar1 | bar1 | bar1要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar2 | bar2 | bar2要素に適用されるスタイルです。 |
| .MuiLinearProgress-buffer | buffer | variant="buffer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-colorPrimary | colorPrimary | color="primary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-colorSecondary | colorSecondary | color="secondary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-dashed | dashed | variant="buffer"の場合に、追加のバーの要素に適用されるスタイルです。 |
| .MuiLinearProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-query | query | variant="query"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/LinearProgress/LinearProgress.js)を見ることを検討してください。

## Skeleton API

ReactのSkeletonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Skeleton](https://mui.com/material-ui/react-skeleton/)

### インポート（Import）
```jsx
import Skeleton from '@mui/material/Skeleton';
// or
import { Skeleton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| animation | 'pulse'\| 'wave'\| false | 'pulse' | アニメーションです。falseの場合、アニメーションの効果は無効になります。 |
| children | node | \- | 幅と高さを決める元にする、任意の子要素です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| height | number\| string | \- | スケルトンの高さです。スケルトンを文字の要素ではなく、たとえばカードに合わせたいときに役立ちます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rectangular'\| 'rounded'\| 'text'\| string | 'text' | 描画する内容の種類です。 |
| width | number\| string | \- | スケルトンの幅です。スケルトンが、自身の幅を持たないインライン要素の中にあるときに役に立ちます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSkeleton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Skeleton/Skeleton.js)を見ることを検討してください。

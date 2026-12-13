---
title: "部品：Card・Paper（2/2）カスタマイズ（Customization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Paper](https://mui.com/material-ui/react-paper/)
- [Card API](https://mui.com/material-ui/api/card/)
- [CardActionArea API](https://mui.com/material-ui/api/card-action-area/)
- [CardActions API](https://mui.com/material-ui/api/card-actions/)
- [CardContent API](https://mui.com/material-ui/api/card-content/)
- [CardHeader API](https://mui.com/material-ui/api/card-header/)
- [CardMedia API](https://mui.com/material-ui/api/card-media/)
- [Paper API](https://mui.com/material-ui/api/paper/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## カスタマイズ（Customization）

### エレベーション（Elevation）

影を使って階層を表すには、`elevation` propを使います。Paperコンポーネントのエレベーションの既定の段階は`1`です。このpropは`0`から`24`までの値を受け取ります。数が大きいほど、Paperは背景から遠く離れて見えます。

ダークモードでは、エレベーションを上げると背景の色も明るくなります。これは、CSSのプロパティ`background-image`で半透明のグラデーションを当てることで行っています。

:::message alert
上で述べたダークモードの動作は、Paperコンポーネントを上書きするときに混乱を招くことがあります。`background-color`のプロパティを変えても、明るくする陰影には効かないためです。上書きするには、新しい背景の値を使うか、`background-color`と`background-image`の両方の値をカスタマイズする必要があります。
:::

デモ「Elevation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#elevation)）

![デモ「Elevation」の画面](/images/mui-complete-manual/components/paper/Elevation.png =700x)

```tsx:Elevation.tsx
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center',
  color: theme.palette.text.secondary,
  height: 60,
  lineHeight: '60px',
}));

const darkTheme = createTheme({ palette: { mode: 'dark' } });
const lightTheme = createTheme({ palette: { mode: 'light' } });

export default function Elevation() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        {[lightTheme, darkTheme].map((theme, index) => (
          <Grid key={index} size={6}>
            <ThemeProvider theme={theme}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: 'background.default',
                  display: 'grid',
                  gridTemplateColumns: { md: '1fr 1fr' },
                  gap: 2,
                }}
              >
                {[0, 1, 2, 3, 4, 6, 8, 12, 16, 24].map((elevation) => (
                  <Item key={elevation} elevation={elevation}>
                    {`elevation=${elevation}`}
                  </Item>
                ))}
              </Box>
            </ThemeProvider>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
```

### バリアント（Variants）

影の無い平らな枠付きのPaperにするには、`variant` propを`"outlined"`にします。

デモ「Variants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#variants)）

![デモ「Variants」の画面](/images/mui-complete-manual/components/paper/Variants.png =700x)

```tsx
<DemoPaper variant="elevation">default variant</DemoPaper>
<DemoPaper variant="outlined">outlined variant</DemoPaper>
```

:::details Variants.tsx（コードの全体、20行）
```tsx:Variants.tsx
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const DemoPaper = styled(Paper)(({ theme }) => ({
  width: 120,
  height: 120,
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: 'center',
}));

export default function Variants() {
  return (
    <Stack direction="row" spacing={2}>
      <DemoPaper variant="elevation">default variant</DemoPaper>
      <DemoPaper variant="outlined">outlined variant</DemoPaper>
    </Stack>
  );
}
```
:::

### 角（Corners）

Paperコンポーネントは、既定で角が丸くなっています。角を四角にするには、`square` propを足します。

デモ「SquareCorners」（[公式サイトで動きを見る](https://mui.com/material-ui/react-paper/#corners)）

![デモ「SquareCorners」の画面](/images/mui-complete-manual/components/paper/SquareCorners.png =700x)

```tsx
<DemoPaper square={false}>rounded corners</DemoPaper>
<DemoPaper square>square corners</DemoPaper>
```

:::details SquareCorners.tsx（コードの全体、20行）
```tsx:SquareCorners.tsx
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const DemoPaper = styled(Paper)(({ theme }) => ({
  width: 120,
  height: 120,
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: 'center',
}));

export default function SquareCorners() {
  return (
    <Stack direction="row" spacing={2}>
      <DemoPaper square={false}>rounded corners</DemoPaper>
      <DemoPaper square>square corners</DemoPaper>
    </Stack>
  );
}
```
:::

## 構造（Anatomy）

Paperコンポーネントは、内容を包む1つのルートの`<div>`でできています。

```html
<div class="MuiPaper-root">
  <!-- Paper contents -->
</div>
```

# APIリファレンス

## Card API

ReactのCardコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)

### インポート（Import）
```jsx
import Card from '@mui/material/Card';
// or
import { Card } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Paper](#paper-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| raised | bool | false | trueの場合、カードに浮き上がったスタイルを当てます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Cardでも[Paper](#paper-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCard`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCard-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Card/Card.js)を見ることを検討してください。

## CardActionArea API

ReactのCardActionAreaコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)

### インポート（Import）
```jsx
import CardActionArea from '@mui/material/CardActionArea';
// or
import { CardActionArea } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| slotProps | { focusHighlight?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { focusHighlight?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、CardActionAreaでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCardActionArea`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCardActionArea-root | ButtonBase | ルートをレンダーするコンポーネントです。 |
| focusHighlight | .MuiCardActionArea-focusHighlight | span | focusHighlightを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-focusVisible |  | 操作の領域がキーボードでフォーカスされているときに、ButtonBaseのルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardActionArea/CardActionArea.js)を見ることを検討してください。

## CardActions API

ReactのCardActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)

### インポート（Import）
```jsx
import CardActions from '@mui/material/CardActions';
// or
import { CardActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| disableSpacing | bool | false | trueの場合、アクションに追加のマージンが付きません。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardActions`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCardActions-root | root | ルート要素に適用されるスタイルです。 |
| .MuiCardActions-spacing | spacing | disableSpacing={true}でない場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardActions/CardActions.js)を見ることを検討してください。

## CardContent API

ReactのCardContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)

### インポート（Import）
```jsx
import CardContent from '@mui/material/CardContent';
// or
import { CardContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCardContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardContent/CardContent.js)を見ることを検討してください。

## CardHeader API

ReactのCardHeaderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)

### インポート（Import）
```jsx
import CardHeader from '@mui/material/CardHeader';
// or
import { CardHeader } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | カードのヘッダーに表示するアクションです。 |
| avatar | node | \- | 表示するAvatar要素です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#cardheader-api)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableTypography | bool | false | trueの場合、subheaderとtitleをTypographyコンポーネントで包みません。titleのテキストと、任意のsubheaderのテキストを自分でTypographyコンポーネントで包んで、別のTypographyのバリアントでレンダーしたいときに役立ちます。 |
| slotProps | { action?: func\| object, avatar?: func\| object, content?: func\| object, root?: func\| object, subheader?: func\| object, title?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { action?: elementType, avatar?: elementType, content?: elementType, root?: elementType, subheader?: elementType, title?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| subheader | node | \- | コンポーネントの中身です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | コンポーネントの中身です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCardHeader`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCardHeader-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| avatar | .MuiCardHeader-avatar | 'div' | avatarスロットを描画するコンポーネントです。 |
| action | .MuiCardHeader-action | 'div' | actionスロットをレンダーするコンポーネントです。 |
| content | .MuiCardHeader-content | 'div' | contentスロットをレンダーするコンポーネントです。 |
| title | .MuiCardHeader-title | Typography | titleスロットを描画するコンポーネントです（disableTypographyがtrueでない場合）。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/typography/#props)を参照してください。 |
| subheader | .MuiCardHeader-subheader | Typography | subheaderスロットを描画するコンポーネントです（disableTypographyがtrueでない場合）。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/typography/#props)を参照してください。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CardHeader/CardHeader.js)を見ることを検討してください。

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
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| image | string | 背景の画像として表示する画像です。imageとsrcのどちらかのpropを指定する必要があります。呼び出し側でheightを指定しないと画像が見えない点に注意してください。 |
| src | string | imageプロパティの別名です。メディアのコンポーネントでだけ使えます。メディアのコンポーネントはvideo、audio、picture、iframe、imgです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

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
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| elevation | integer | 1 | 影の深さで、仕様のdpに対応します。0から24までの値を受け付けます。 |
| square | bool | false | trueの場合、角丸を無効にします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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

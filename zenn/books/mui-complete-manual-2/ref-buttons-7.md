---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（7/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは7章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Toggle Button](https://mui.com/material-ui/react-toggle-button/)
- [Button API](https://mui.com/material-ui/api/button/)
- [ButtonBase API](https://mui.com/material-ui/api/button-base/)
- [ButtonGroup API](https://mui.com/material-ui/api/button-group/)
- [Fab API](https://mui.com/material-ui/api/fab/)
- [IconButton API](https://mui.com/material-ui/api/icon-button/)
- [ToggleButton API](https://mui.com/material-ui/api/toggle-button/)
- [ToggleButtonGroup API](https://mui.com/material-ui/api/toggle-button-group/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

#### 縦の間隔（Vertical Spacing）

デモ「VerticalSpacingToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#vertical-spacing)）

```html-embed
<div class="mui-demo"><div role="group" class="x0" aria-label="text alignment"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x1" aria-pressed="true" aria-label="left aligned" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="centered" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="right aligned" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x1" aria-pressed="false" aria-label="justified" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{border-radius:var(--mui-shape-borderRadius);flex-direction:column;gap:2rem}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-top:0;margin-top:0}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-bottom-left-radius:0;border-bottom-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{margin-top:-1px;border-top:1px solid transparent;border-top-left-radius:0;border-top-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x0 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-top:1px solid transparent}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-bottom-right-radius:var(--mui-shape-borderRadius);border-bottom-left-radius:var(--mui-shape-borderRadius)}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-right-radius:var(--mui-shape-borderRadius);border-top-left-radius:var(--mui-shape-borderRadius);border-top:1px solid var(--mui-palette-divider)}.x0 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x0 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-top:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);border:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

:::details VerticalSpacingToggleButton.tsx（コード、63行）
```tsx:VerticalSpacingToggleButton.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: '2rem',
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
      borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderTop: `1px solid ${(theme.vars || theme).palette.divider}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderTop: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
    },
}));

export default function VerticalSpacingToggleButton() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <StyledToggleButtonGroup
      value={alignment}
      exclusive
      onChange={handleAlignment}
      aria-label="text alignment"
      orientation="vertical"
    >
      <ToggleButton value="left" aria-label="left aligned">
        <FormatAlignLeftIcon />
      </ToggleButton>
      <ToggleButton value="center" aria-label="centered">
        <FormatAlignCenterIcon />
      </ToggleButton>
      <ToggleButton value="right" aria-label="right aligned">
        <FormatAlignRightIcon />
      </ToggleButton>
      <ToggleButton value="justify" aria-label="justified" disabled>
        <FormatAlignJustifyIcon />
      </ToggleButton>
    </StyledToggleButtonGroup>
  );
}
```
:::

## アクセシビリティ（Accessibility）

### ARIA

- ToggleButtonGroupには`role="group"`が付きます。`aria-label="label"`、`aria-labelledby="id"`、または`<label>`で、アクセシブルなラベルを付けてください。
- ToggleButtonは、ボタンの状態に応じて`aria-pressed="<bool>"`を設定します。各ボタンには`aria-label`でラベルを付けてください。

### キーボード（Keyboard）

グループのタブの停止位置は1つです。横向きのグループでは左右の矢印キーで、縦向きのグループでは上下の矢印キーで、フォーカスを動かします。`Home`キーと`End`キーは、有効なボタンの最初と最後にフォーカスを動かします。フォーカスは端まで行くと反対の端に戻り、無効なボタンを飛ばし、選択されている値は変えません。`Space`キーか`Enter`キーを押すと、フォーカスのあるボタンの選択を切り替えます。

# APIリファレンス

## Button API

ReactのButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button Group](https://mui.com/material-ui/react-button-group/)
- [Button](https://mui.com/material-ui/react-button/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import Button from '@mui/material/Button';
// or
import { Button } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableElevation | bool | false | trueの場合、エレベーションを使いません。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| endIcon | node | \- | 子要素の後ろに置く要素です。 |
| fullWidth | bool | false | trueの場合、ボタンはコンテナの幅いっぱいに広がります。 |
| href | string | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| loading | bool | null | trueの場合、読み込み中の表示が見え、ボタンは無効になります。true \| falseの場合、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中のラッパーを常に子の前にレンダーします。 |
| loadingIndicator | node | <CircularProgress color="inherit" size={16} /> | ボタンが読み込み中の状態のときに、子の前に置く要素です。このノードには、role="progressbar"を持ち、アクセシブルな名前の付いた要素を含めてください。既定では、ボタン自体によってラベル付けされたCircularProgressをレンダーします。 |
| loadingPosition | 'center'\| 'end'\| 'start' | 'center' | 読み込み中のインジケーターは、ボタンの先頭、末尾、中央のいずれかに配置できます。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| startIcon | node | \- | 子要素の前に置く要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'contained'\| 'outlined'\| 'text'\| string | 'text' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Buttonでも[ButtonBase](#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | ボタンがキーボードでフォーカスされたときに、ButtonBaseのルート要素に適用される状態のクラスです。 |
| .MuiButton-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorInherit | colorInherit | color="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-contained | contained | variant="contained"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-disableElevation | disableElevation | disableElevation={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-endIcon | endIcon | endIconが渡された場合に、endIcon要素に適用されるスタイルです。 |
| .MuiButton-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-icon | icon | アイコンが渡された場合に、アイコンの要素に適用されるスタイルです。 |
| .MuiButton-loading | loading | loading={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingIconPlaceholder | loadingIconPlaceholder | loadingIconPlaceholder要素に適用されるスタイルです。 |
| .MuiButton-loadingIndicator | loadingIndicator | loadingIndicator要素に適用されるスタイルです。 |
| .MuiButton-loadingPositionCenter | loadingPositionCenter | loadingPosition="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingPositionEnd | loadingPositionEnd | loadingPosition="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingPositionStart | loadingPositionStart | loadingPosition="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingWrapper | loadingWrapper | loadingWrapper要素に適用されるスタイルです。 |
| .MuiButton-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiButton-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-startIcon | startIcon | startIconが渡された場合に、startIcon要素に適用されるスタイルです。 |
| .MuiButton-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Button/Button.js)を見ることを検討してください。

## ButtonBase API

ReactのButtonBaseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button](https://mui.com/material-ui/react-button/)

### インポート（Import）
```jsx
import ButtonBase from '@mui/material/ButtonBase';
// or
import { ButtonBase } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`ButtonBase`に含まれるスタイルはできるだけ少なくしてあります。ボタンを作るための単純な部品として使うことを目的にしています。多くのスタイルのリセットと、フォーカスとリップルの処理を含みます。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | ref | \- | 命令的な操作のためのrefです。今はfocusVisible()の操作にだけ対応しています。 |
| centerRipple | bool | false | trueの場合、リップルを中央から広げます。カーソルで操作した位置からは始まりません。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| disableTouchRipple | bool | false | trueの場合、タッチのリップルの効果を無効にします。 |
| focusRipple | bool | false | trueの場合、土台のボタンにキーボードでフォーカスしたときのリップルを付けます。 |
| focusVisibleClassName | string | \- | このpropは、キーボードのフォーカスがどの要素にあるかを見分けやすくします。要素がキーボードの操作でフォーカスを得たときに、このクラス名が適用されます。[CSSの:focus-visibleセレクター](https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo)のポリフィルです。この機能を使う理由は[こちらで説明しています](https://github.com/WICG/focus-visible/blob/HEAD/explainer.md)。必要なら、[ポリフィルを使って](https://github.com/WICG/focus-visible)ほかのコンポーネントにfocus-visibleクラスを適用できます。 |
| href | any | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| LinkComponent | elementType | 'a' | href propが渡されたときに、リンクを描画するのに使うコンポーネントです。 |
| nativeButton | bool | \- | componentまたはslots propにReactコンポーネントを渡すときに、その独自のコンポーネントがネイティブの<button>要素を描画することが想定されるかどうかです。 |
| onFocusVisible | func | \- | コンポーネントがキーボードでフォーカスされたときに呼ばれるコールバックです。onFocusのコールバックも呼ばれます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | 0 | ルート要素のtabIndexです。 |
| TouchRippleProps | object | \- | TouchRipple要素に適用されるpropsです。 |
| touchRippleRef | func\| { current?: { pulsate: func, start: func, stop: func } } | \- | TouchRipple要素を指すrefです。 |
| type | string | 'button' | button要素とa要素に適用するHTMLの[type](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#type)属性です。ネイティブでないボタンを描画するときは無視されます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiButtonBase`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .MuiButtonBase-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ButtonBase/ButtonBase.js)を見ることを検討してください。

## ButtonGroup API

ReactのButtonGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button Group](https://mui.com/material-ui/react-button-group/)

### インポート（Import）
```jsx
import ButtonGroup from '@mui/material/ButtonGroup';
// or
import { ButtonGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableElevation | bool | false | trueの場合、エレベーションを使いません。 |
| disableFocusRipple | bool | false | trueの場合、ボタンにキーボードでフォーカスしたときのリップルを無効にします。 |
| disableRipple | bool | false | trueの場合、ボタンのリップルの効果を無効にします。 |
| fullWidth | bool | false | trueの場合、ボタンがコンテナの幅いっぱいに広がります。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'contained'\| 'outlined'\| 'text'\| string | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiButtonGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、子要素に適用される状態のクラスです。 |
| .MuiButtonGroup-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです |
| .MuiButtonGroup-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです |
| .MuiButtonGroup-contained | contained | variant="contained"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-disableElevation | disableElevation | disableElevation={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-firstButton | firstButton | ボタングループの最初のボタンに適用されるスタイルです。 |
| .MuiButtonGroup-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-grouped | grouped | 子に適用されるスタイルです。 |
| .MuiButtonGroup-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-lastButton | lastButton | ボタングループの最後のボタンに適用されるスタイルです。 |
| .MuiButtonGroup-middleButton | middleButton | ボタングループの中ほどにあるボタンに適用されるスタイルです。 |
| .MuiButtonGroup-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ButtonGroup/ButtonGroup.js)を見ることを検討してください。

## Fab API

ReactのFabコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Floating Action Button](https://mui.com/material-ui/react-floating-action-button/)

### インポート（Import）
```jsx
import Fab from '@mui/material/Fab';
// or
import { Fab } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| color | 'default'\| 'error'\| 'info'\| 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | \- | trueの場合、リップルの効果が無効になります。 |
| href | string | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'large' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'extended'\| string | 'circular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Fabでも[ButtonBase](#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiFab`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | ボタンがキーボードでフォーカスされたときに、ButtonBaseのルート要素に適用される状態のクラスです。 |
| .MuiFab-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-colorInherit | colorInherit | color="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-extended | extended | variant="extended"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-primary | primary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFab-secondary | secondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-sizeMedium | sizeMedium | size="medium"\`の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-sizeSmall | sizeSmall | size="small"\`の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fab/Fab.js)を見ることを検討してください。

## IconButton API

ReactのIconButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button](https://mui.com/material-ui/react-button/)
- [Number Field](https://mui.com/material-ui/react-number-field/)

### インポート（Import）
```jsx
import IconButton from '@mui/material/IconButton';
// or
import { IconButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

使えるアイコンの選択肢については、ドキュメントの[Icons](https://mui.com/material-ui/icons/)の節を見てください。

### Props
[ButtonBase](#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| color | 'inherit'\| 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| edge | 'end'\| 'start'\| false | false | 指定すると、負のマージンで片側のパディングを打ち消します（境界線のサイズと形を崩さずに、アイコンの左端や右端を上下のコンテンツとそろえるときによく役立ちます）。 |
| loading | bool | null | trueの場合、読み込み中の表示が見え、ボタンは無効になります。true \| falseの場合、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中のラッパーを常に子の前にレンダーします。 |
| loadingIndicator | node | <CircularProgress color="inherit" size={16} /> | ボタンが読み込み中の状態のときに、子の前に置く要素です。このノードには、role="progressbar"を持ち、アクセシブルな名前の付いた要素を含めてください。既定では、ボタン自体によってラベル付けされたCircularProgressをレンダーします。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、IconButtonでも[ButtonBase](#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiIconButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiIconButton-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-colorInherit | colorInherit | color="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-edgeEnd | edgeEnd | edge="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-edgeStart | edgeStart | edge="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-loading | loading | loading={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-loadingIndicator | loadingIndicator | loadingIndicator要素に適用されるスタイルです。 |
| .MuiIconButton-loadingWrapper | loadingWrapper | loadingWrapper要素に適用されるスタイルです。 |
| .MuiIconButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiIconButton-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIconButton-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/IconButton/IconButton.js)を見ることを検討してください。

## ToggleButton API

ReactのToggleButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Toggle Button](https://mui.com/material-ui/react-toggle-button/)

### インポート（Import）
```jsx
import ToggleButton from '@mui/material/ToggleButton';
// or
import { ToggleButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| value\* | any | \- | ToggleButtonGroupの中で選択されたときに、ボタンに結び付ける値です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| color | 'standard'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'standard' | アクティブな状態のときのボタンの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| fullWidth | bool | false | trueの場合、ボタンはコンテナの幅いっぱいに広がります。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLElement>, value: any) => voidevent: コールバックの元になったイベントです。value: 選ばれたボタンの値です。 |
| onClick | func | \- | ボタンがクリックされたときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLElement>, value: any) => voidevent: コールバックの元になったイベントです。value: 選ばれたボタンの値です。 |
| selected | bool | \- | trueの場合、ボタンをアクティブの状態でレンダーします。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。既定では、親のToggleButtonGroupコンポーネントから受け継いだ値になります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、ToggleButtonでも[ButtonBase](#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiToggleButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButton-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-primary | primary | color="primary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-secondary | secondary | color="secondary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButton-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-standard | standard | color="standard"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButton/ToggleButton.js)を見ることを検討してください。

## ToggleButtonGroup API

ReactのToggleButtonGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Toggle Button](https://mui.com/material-ui/react-toggle-button/)

### インポート（Import）
```jsx
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
// or
import { ToggleButtonGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| color | 'standard'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'standard' | 選択されたときのボタンの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| disabled | bool | false | trueの場合、コンポーネントを無効にします。子のToggleButtonもすべて無効になります。 |
| exclusive | bool | false | trueの場合、子のToggleButtonの値を1つだけ選べるようにします。 |
| fullWidth | bool | false | trueの場合、ボタングループがコンテナの幅いっぱいに広がります。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLElement>, value: any) => voidevent: コールバックの元になったイベントです。value: 選ばれたボタンの値です。exclusiveがtrueのときは単一の値、falseのときは選ばれた値の配列です。何も選ばれていないときは、exclusiveがtrueならnull、falseなら空の配列です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | グループの中で現在選択されている値です。exclusiveがfalseの場合は、選択された値の配列です。選択されるには、値が選択肢と参照として等しい必要があります。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiToggleButtonGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButtonGroup-firstButton | firstButton | トグルボタングループの最初のボタンに適用されるスタイルです。 |
| .MuiToggleButtonGroup-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButtonGroup-grouped | grouped | 子に適用されるスタイルです。 |
| .MuiToggleButtonGroup-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButtonGroup-lastButton | lastButton | トグルボタングループの最後のボタンに適用されるスタイルです。 |
| .MuiToggleButtonGroup-middleButton | middleButton | トグルボタングループの中ほどにあるボタンに適用されるスタイルです。 |
| .MuiToggleButtonGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiToggleButtonGroup-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButtonGroup/ToggleButtonGroup.js)を見ることを検討してください。

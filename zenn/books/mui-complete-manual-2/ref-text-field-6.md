---
title: "部品：Text Field・Textarea Autosize（6/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### テーマのスタイルの上書きのAPIを使う（Using the theme style overrides API）

`styleOverrides`のキーを使うと、Material UIがDOMに入れるどのスタイルでも変えられます。詳しくは[テーマのスタイルの上書き](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)のドキュメントを見てください。

デモ「CustomizedInputsStyleOverrides」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-theme-style-overrides-api)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x0"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="false" for="_r_2_" id="_r_2_-label">Outlined</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_2_" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Outlined</span></legend></fieldset></div></div><div class="x0"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="false" for="_r_3_" id="_r_3_-label">Filled</label><div class="MuiInputBase-formControl x8"><span aria-invalid="false" id="_r_3_" class="x9" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="x0"><label class="MuiInputLabel-root MuiInputLabel-root xa" data-shrink="false" for="_r_4_" id="_r_4_-label">Standard</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_4_" class="xc" style="overflow: hidden; white-space: nowrap;"></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.x0{--TextField-brandBorderColor:#E0E3E7;display:inline-flex;flex-direction:column;position:relative;min-width:0px;padding:0px;margin:0px;border:0px;vertical-align:top}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:grid;gap:calc(2 * var(--mui-spacing))}.xa,.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x7{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px)}.xb,.x3,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.x8{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xc,.x4,.x9{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x4{padding:16.5px 14px}.x9{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23);border-color:var(--TextField-brandBorderColor)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}:where([data-theme="dark"]) .x0{--TextField-brandBorderColor:#6F7E8C}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x1{grid-template-columns:1fr 1fr 1fr}}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x8::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x8::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x8::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x8::before,.x8::after{border-bottom:2px solid var(--TextField-brandBorderColor)}.x9::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x9:invalid{box-shadow:none}.x9::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x9::-webkit-input-placeholder{opacity:0!important}.x9:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x9:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x9:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}label+.xb,.MuiInputLabel-root+.xb{margin-top:16px}.xb::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xb::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xb::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xb::before{border-bottom:2px solid var(--TextField-brandBorderColor)}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx
<ThemeProvider theme={customTheme(outerTheme)}>
  <TextField label="Outlined" />
  <TextField label="Filled" variant="filled" />
  <TextField label="Standard" variant="standard" />
</ThemeProvider>
```

:::details CustomizedInputsStyleOverrides.tsx（コードの全体、90行）
```tsx:CustomizedInputsStyleOverrides.tsx
import TextField from '@mui/material/TextField';
import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import Box from '@mui/material/Box';
import type { Theme } from '@mui/material/styles';
import { ThemeProvider, useTheme } from '@mui/material/styles';

const customTheme = (outerTheme: Theme): Theme => ({
  ...outerTheme,
  components: {
    ...outerTheme.components,
    MuiTextField: {
      styleOverrides: {
        root: ({ theme }) => ({
          '--TextField-brandBorderColor': '#E0E3E7',
          '--TextField-brandBorderHoverColor': '#B2BAC2',
          '--TextField-brandBorderFocusedColor': '#6F7E8C',
          ...theme.applyStyles('dark', {
            '--TextField-brandBorderColor': '#6F7E8C',
            '--TextField-brandBorderHoverColor': '#B2BAC2',
            '--TextField-brandBorderFocusedColor': '#E0E3E7',
          }),
          '& label.Mui-focused': {
            color: 'var(--TextField-brandBorderFocusedColor)',
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: 'var(--TextField-brandBorderColor)',
        },
        root: {
          [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: 'var(--TextField-brandBorderHoverColor)',
          },
          [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: 'var(--TextField-brandBorderFocusedColor)',
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          '&::before, &::after': {
            borderBottom: '2px solid var(--TextField-brandBorderColor)',
          },
          '&:hover:not(.Mui-disabled, .Mui-error):before': {
            borderBottom: '2px solid var(--TextField-brandBorderHoverColor)',
          },
          '&.Mui-focused:after': {
            borderBottom: '2px solid var(--TextField-brandBorderFocusedColor)',
          },
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        root: {
          '&::before': {
            borderBottom: '2px solid var(--TextField-brandBorderColor)',
          },
          '&:hover:not(.Mui-disabled, .Mui-error):before': {
            borderBottom: '2px solid var(--TextField-brandBorderHoverColor)',
          },
          '&.Mui-focused:after': {
            borderBottom: '2px solid var(--TextField-brandBorderFocusedColor)',
          },
        },
      },
    },
  },
});

export default function CustomizedInputsStyleOverrides() {
  const outerTheme = useTheme();

  return (
    <Box
      sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr 1fr 1fr' }, gap: 2 }}
    >
      <ThemeProvider theme={customTheme(outerTheme)}>
        <TextField label="Outlined" />
        <TextField label="Filled" variant="filled" />
        <TextField label="Standard" variant="standard" />
      </ThemeProvider>
    </Box>
  );
}
```
:::

カスタマイズはCSSだけにとどまりません。コンポーネントを組み合わせて独自のコンポーネントを作り、アプリに独自の印象を持たせられます。次の例は、Googleマップを参考にして[`InputBase`](https://mui.com/material-ui/api/input-base/)コンポーネントで作ったものです。

デモ「CustomizedInputBase」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-theme-style-overrides-api)）

```html-embed
<div class="mui-demo"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><span class="x0" aria-label="menu" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></span><div class="x4"><span aria-label="search google maps" class="x5" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Search Google Maps</span></span></div><span class="x0" aria-label="search" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"></path></svg></span><div class="x6" role="separator" aria-orientation="vertical"></div><span class="x1" aria-label="directions" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="m21.41 10.59-7.99-8c-.78-.78-2.05-.78-2.83 0l-8.01 8c-.78.78-.78 2.05 0 2.83l8.01 8c.78.78 2.05.78 2.83 0l7.99-8c.79-.79.79-2.05 0-2.83M13.5 14.5V12H10v3H8v-4c0-.55.45-1 1-1h4.5V7.5L17 11z"></path></svg></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0,.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%}.x0{color:var(--mui-palette-action-active);padding:10px}.x1{color:var(--mui-palette-primary-main);padding:10px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:2px 4px;display:flex;align-items:center;width:400px}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;margin-left:var(--mui-spacing);flex:1}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x6{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;height:100%;border-bottom-width:0;border-right-width:thin;height:28px;margin:calc(0.5 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx:CustomizedInputBase.tsx
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';

export default function CustomizedInputBase() {
  return (
    <Paper
      component="form"
      sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
    >
      <IconButton sx={{ p: '10px' }} aria-label="menu">
        <MenuIcon />
      </IconButton>
      <InputBase
        sx={{ ml: 1, flex: 1 }}
        placeholder="Search Google Maps"
        inputProps={{ 'aria-label': 'search google maps' }}
      />
      <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
        <SearchIcon />
      </IconButton>
      <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
      <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions">
        <DirectionsIcon />
      </IconButton>
    </Paper>
  );
}
```

### 自動入力のスタイル（Autofill styles）

ブラウザーが入力欄を自動入力すると、ブラウザーは入力欄に独自の背景色を塗ります。outlinedとfilledのバリアントでは、内側の`box-shadow`でこの背景色を覆えます。この`box-shadow`は、配色ごとにテーマのトークン`palette.Input.autofillWebkitBoxShadow`で設定します。既定では、ライトの配色では`none`（ブラウザーの色がそのまま見える）、ダークの配色では`0 0 0 100px #266798 inset`です。

このトークンは、[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)を有効にしたときだけ適用されます。

```js
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        Input: { autofillWebkitBoxShadow: '0 0 0 100px #e8f0fe inset' },
      },
    },
    dark: {
      palette: {
        Input: { autofillWebkitBoxShadow: '0 0 0 100px #1e3a5f inset' },
      },
    },
  },
});
```

このトークンは文字の色には影響しません。ダークの配色では、自動入力された文字とキャレットは白のままです。

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/text-field)を見てください。

## `useFormControl`

高度なカスタマイズのために、`useFormControl()`フックが公開されています。このフックは、親の`FormControl`コンポーネントのコンテキストの値を返します。

API

```jsx
import { useFormControl } from '@mui/material/FormControl';
```

戻り値

`value`（object）

- `value.adornedStart`（bool）：子の`Input`または`Select`コンポーネントに、先頭の装飾があるかどうかを示します。
- `value.setAdornedStart`（func）：状態の値`adornedStart`を設定する関数です。
- `value.color`（string）：使われているテーマの色です。`FormControl`の`color` propから引き継ぎます。
- `value.disabled`（bool）：コンポーネントが無効の状態で表示されているかどうかを示します。`FormControl`の`disabled` propから引き継ぎます。
- `value.error`（bool）：コンポーネントがエラーの状態で表示されているかどうかを示します。`FormControl`の`error` propから引き継ぎます。
- `value.filled`（bool）：入力欄に値が入っているかどうかを示します。
- `value.focused`（bool）：コンポーネントとその子がフォーカスされた状態で表示されているかどうかを示します。
- `value.fullWidth`（bool）：コンポーネントがコンテナの幅いっぱいに広がっているかどうかを示します。`FormControl`の`fullWidth` propから引き継ぎます。
- `value.hiddenLabel`（bool）：ラベルが隠されているかどうかを示します。`FormControl`の`hiddenLabel` propから引き継ぎます。
- `value.required`（bool）：ラベルが、入力が必須であることを示しているかどうかを示します。`FormControl`の`required` propから引き継ぎます。
- `value.size`（string）：コンポーネントの大きさです。`FormControl`の`size` propから引き継ぎます。
- `value.variant`（string）：`FormControl`コンポーネントとその子で使われているバリアントです。`FormControl`の`variant` propから引き継ぎます。
- `value.onBlur`（func）：入力欄からフォーカスが外れたときに呼びます。
- `value.onFocus`（func）：入力欄にフォーカスが当たったときに呼びます。
- `value.onEmpty`（func）：入力欄が空になったときに呼びます。
- `value.onFilled`（func）：入力欄に値が入ったときに呼びます。

例

デモ「UseFormControl」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#useformcontrol)）

```html-embed
<div class="mui-demo"><div novalidate=""><div class="x0"><div class="MuiInputBase-formControl x1"><span aria-invalid="false" class="x2" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Please enter text</span></span><fieldset aria-hidden="true" class="x3"><legend class="x4"><span aria-hidden="true">​</span></legend></fieldset></div><p class="x5">Helper text</p></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:25ch}.x1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x2{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x4{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.x5{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x2:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

```tsx
<form noValidate autoComplete="off">
  <FormControl sx={{ width: '25ch' }}>
    <OutlinedInput placeholder="Please enter text" />
    <MyFormHelperText />
  </FormControl>
</form>
```

:::details UseFormControl.tsx（コードの全体、29行）
```tsx:UseFormControl.tsx
import * as React from 'react';
import FormControl, { useFormControl } from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormHelperText from '@mui/material/FormHelperText';

function MyFormHelperText() {
  const { focused } = useFormControl() || {};

  const helperText = React.useMemo(() => {
    if (focused) {
      return 'This field is being focused';
    }

    return 'Helper text';
  }, [focused]);

  return <FormHelperText>{helperText}</FormHelperText>;
}

export default function UseFormControl() {
  return (
    <form noValidate autoComplete="off">
      <FormControl sx={{ width: '25ch' }}>
        <OutlinedInput placeholder="Please enter text" />
        <MyFormHelperText />
      </FormControl>
    </form>
  );
}
```
:::

## 制限（Limitations）

### 縮小（Shrink）

入力欄のラベルの「縮小」の状態は、常に正しいとは限りません。入力欄のラベルは、入力欄に何かが表示されたらすぐに縮むはずです。しかし、状況によっては「縮小」の状態を判断できません（日時の入力欄、Stripeの入力欄）。ラベルと内容が重なることがあります。

![shrink](https://mui.com/static/images/text-fields/shrink.png)

この問題を回避するには、ラベルの「縮小」の状態を強制します。

```jsx
<TextField slotProps={{ inputLabel: { shrink: true } }} />
```

または

```jsx
<InputLabel shrink>Count</InputLabel>
```

### 浮かぶラベル（Floating label）

浮かぶラベルは絶対位置で配置されます。ページのレイアウトには影響しません。正しく表示されるよう、入力欄をラベルより大きくしてください。

### type="number"

:::message alert
使い勝手の問題が起こりうるため、テキストフィールドで`type="number"`を使うことはおすすめしません。

- 一部の数字ではない文字（'e'、'+'、'-'、'.'）を受け付け、それ以外の文字は知らせずに捨てます
- スクロールで数を増減させる機能のせいで、意図しない、気づきにくい変更が起こることがあります
- ほかにもあります。`<input type="number">`の制限について詳しくは、[Why the GOV.UK Design System team changed the input type for numbers](https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/)を見てください

  :::

数の検証をするテキストフィールドが必要なときは、代わりに[Number Field](https://mui.com/material-ui/react-number-field/)を使えます。

### 補助テキスト（Helper text）

補助テキストのpropは、テキストフィールドの高さに影響します。補助テキストのあるテキストフィールドと無いテキストフィールドを横に並べると、高さがそろいません。例を示します。

デモ「HelperTextMisaligned」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#helper-text)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="x2" data-shrink="false" for="demo-helper-text-misaligned" id="demo-helper-text-misaligned-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="demo-helper-text-misaligned-helper-text" id="demo-helper-text-misaligned" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Name</span></legend></fieldset></div><p class="x7" id="demo-helper-text-misaligned-helper-text">Please enter your name</p></div><div class="x1"><label class="x2" data-shrink="false" for="demo-helper-text-misaligned-no-helper" id="demo-helper-text-misaligned-no-helper-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="demo-helper-text-misaligned-no-helper" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Name</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;align-items:center}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<TextField
  helperText="Please enter your name"
  id="demo-helper-text-misaligned"
  label="Name"
/>
<TextField id="demo-helper-text-misaligned-no-helper" label="Name" />
```

:::details HelperTextMisaligned.tsx（コードの全体、15行）
```tsx:HelperTextMisaligned.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function HelperTextMisaligned() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
      <TextField
        helperText="Please enter your name"
        id="demo-helper-text-misaligned"
        label="Name"
      />
      <TextField id="demo-helper-text-misaligned-no-helper" label="Name" />
    </Box>
  );
}
```
:::

これは、`helperText` propに空白の文字を1つ渡すと直せます。

デモ「HelperTextAligned」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#helper-text)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="x2" data-shrink="false" for="demo-helper-text-aligned" id="demo-helper-text-aligned-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="demo-helper-text-aligned-helper-text" id="demo-helper-text-aligned" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Name</span></legend></fieldset></div><p class="x7" id="demo-helper-text-aligned-helper-text">Please enter your name</p></div><div class="x1"><label class="x2" data-shrink="false" for="demo-helper-text-aligned-no-helper" id="demo-helper-text-aligned-no-helper-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="demo-helper-text-aligned-no-helper-helper-text" id="demo-helper-text-aligned-no-helper" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Name</span></legend></fieldset></div><p class="x7" id="demo-helper-text-aligned-no-helper-helper-text"><span aria-hidden="true">​</span></p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;align-items:center}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<TextField
  helperText="Please enter your name"
  id="demo-helper-text-aligned"
  label="Name"
/>
<TextField
  helperText=" "
  id="demo-helper-text-aligned-no-helper"
  label="Name"
/>
```

:::details HelperTextAligned.tsx（コードの全体、19行）
```tsx:HelperTextAligned.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function HelperTextAligned() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
      <TextField
        helperText="Please enter your name"
        id="demo-helper-text-aligned"
        label="Name"
      />
      <TextField
        helperText=" "
        id="demo-helper-text-aligned-no-helper"
        label="Name"
      />
    </Box>
  );
}
```
:::

## 他社の入力のライブラリーとの統合（Integration with 3rd party input libraries）

他社のライブラリーを使って、入力欄の書式を整えられます。`inputComponent`プロパティーで、`<input>`要素の独自の実装を渡す必要があります。

次のデモでは、[react-imask](https://github.com/uNmAnNeR/imaskjs)と[react-number-format](https://github.com/s-yadav/react-number-format)のライブラリーを使っています。同じ考え方は、たとえば[react-stripe-element](https://github.com/mui/material-ui/issues/16037)にも使えます。

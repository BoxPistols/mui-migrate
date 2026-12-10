---
title: "部品：Select・Number Field（1/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Select](https://mui.com/material-ui/react-select/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# セレクト（Select）

Selectコンポーネントは、選択肢の一覧から利用者が入力した情報を集めるのに使います。

:::message
【この本の注釈】このページの要点
- Selectはネイティブの`<select>`と置き換えて使えるように作られ、選んだバリアントに応じてOutlinedInput・Input・FilledInputを土台にします
- `placeholder` propは使えず、枠付きのバリアントではInputLabelとSelectの`label`の両方にラベルを渡します
- `multiple`で複数を選べ、`onChange`で受け取る値は常に配列です
- 開いた状態は`open`で制御でき、`defaultOpen`で非制御の初期の状態を決められます
- ラベルは、`InputLabel`の`id`とSelectの`labelId`を合わせて結び付けます
:::

:::message
【この本の注釈】補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

## 基本のセレクト（Basic select）

メニューは、ビューポートの下端に近い場合を除き、開いた元の要素の下に配置されます。

デモ「BasicSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#basic-select)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><label class="x3" data-shrink="false" id="demo-simple-select-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl x4"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-label" id="demo-simple-select" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x6"><legend class="x7"><span>Age</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{min-width:120px}.x2{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x3{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.x6{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x7{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x7>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<FormControl fullWidth>
  <InputLabel id="demo-simple-select-label">Age</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={age}
    label="Age"
    onChange={handleChange}
  >
    <MenuItem value={10}>Ten</MenuItem>
    <MenuItem value={20}>Twenty</MenuItem>
    <MenuItem value={30}>Thirty</MenuItem>
  </Select>
</FormControl>
```

:::details BasicSelect.tsx（コードの全体、34行）
```tsx:BasicSelect.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function BasicSelect() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value as string);
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
```
:::

## 高度な機能（Advanced features）

Selectコンポーネントは、ネイティブの`<select>`要素と置き換えて使えるように作られています。

コンボボックス、複数選択、オートコンプリート、非同期、新しい項目の作成への対応のような、より高度な機能を探しているなら、[`Autocomplete`コンポーネント](https://mui.com/material-ui/react-autocomplete/)を見てください。Autocompleteは、"react-select"と"downshift"のパッケージを改良したものとして作られています。

## Props

Selectコンポーネントは、[InputBase](https://mui.com/material-ui/api/input-base/)の独自の`<input>`要素として実装されています。選んだバリアントに応じて、[テキストフィールドのコンポーネント](https://mui.com/material-ui/react-text-field/)の部品である[OutlinedInput](https://mui.com/material-ui/api/outlined-input/)、[Input](https://mui.com/material-ui/api/input/)、[FilledInput](https://mui.com/material-ui/api/filled-input/)のいずれかを拡張します。同じスタイルと、多くの同じpropsを共有します。詳しくは、それぞれのコンポーネントのAPIのページを見てください。

:::message alert
入力のコンポーネントと違い、Selectでは`placeholder` propを使えません。プレースホルダーを足すには、下の[プレースホルダー](https://mui.com/material-ui/react-select/#placeholder)の節を見てください。
:::

### バリアント（Variants）

デモ「SelectVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#variants)）

```html-embed
<div class="mui-demo"><div><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" id="demo-simple-select-outlined-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl x5"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-outlined-label" id="demo-simple-select-outlined" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x7"><legend class="x8"><span>Age</span></legend></fieldset></div></div><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="false" id="demo-simple-select-standard-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl xa"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-standard-label" id="demo-simple-select-standard" class="MuiSelect-select x1"><span aria-hidden="true">​</span></div><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root xc" data-shrink="false" id="demo-simple-select-filled-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl xd"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-filled-label" id="demo-simple-select-filled" class="MuiSelect-select x2"><span aria-hidden="true">​</span></div><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x1){--_endAdornment:0px}.MuiInputBase-root:has(> .x1){--_caret:24px}.MuiInputBase-root:has(> .x1 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:32px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.x9,.x4,.xc{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x4{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xc{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px)}.xa,.x5,.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x5{border-radius:var(--mui-shape-borderRadius)}.xd{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x0,.x1,.x2{-moz-appearance:none;-webkit-appearance:none;border-radius:0}.x0{border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x1,.x2{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x2{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.xb,.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}.x6{right:7px}.x7{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x8{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x8>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}label+.xa,.MuiInputLabel-root+.xa{margin-top:16px}.xa::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xa::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xa::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x1[multiple]{height:auto}.x1:not([multiple]) option,.x1:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x1.x1.x1{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x1.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x1::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x1:invalid{box-shadow:none}.x1::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x1::-webkit-input-placeholder{opacity:0!important}.x1:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xd::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xd::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x2.x2.x2{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x2:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

:::details SelectVariants.tsx（コード、68行）
```tsx:SelectVariants.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectVariants() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl variant="outlined" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-outlined-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-outlined-label"
          id="demo-simple-select-outlined"
          value={age}
          onChange={handleChange}
          label="Age"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-standard-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          value={age}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-filled-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-filled-label"
          id="demo-simple-select-filled"
          value={age}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

:::message alert
FormControlを枠付きのバリアントのSelectと一緒に使うときは、ラベルを2か所に渡す必要があることに注意してください。InputLabelコンポーネントと、Selectコンポーネントの`label` propです（上のデモを見てください）。これは、ラベルが浮き上がるアニメーションを正しく動かすために必要です。
:::

### ラベルと補助のテキスト（Labels and helper text）

Selectには、常にアクセシブルな名前が必要です。名前は、`labelId`で`Select`に結び付けた`InputLabel`のような、関連付けた目に見えるラベルから得られます。または、入力要素のprops（`inputProps`）に`aria-label` propを足しても得られます。さらに情報が必要なら、補助のテキストの要素を置き、`aria-describedby`で`Select`に結び付けます。

デモ「SelectLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#labels-and-helper-text)）

```html-embed
<div class="mui-demo"><div><div class="x1"><label class="x2" data-shrink="false" id="_r_1_-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl x3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_1_-label" aria-describedby="_r_1_-helper-text" id="_r_1_" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Age</span></legend></fieldset></div><p class="x7" id="_r_1_-helper-text">Visible label and helper text</p></div><div class="x1"><div class="MuiInputBase-root MuiInputBase-formControl x3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-label="Age" aria-describedby="_r_2_-helper-text" class="MuiSelect-select x0"><em>None</em></div><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x5"><legend class="x8"><span aria-hidden="true">​</span></legend></fieldset></div><p class="x7" id="_r_2_-helper-text">aria-label and helper text</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6,.x8{float:unset;width:auto;overflow:hidden}.x6{display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x8{padding:0;line-height:11px;max-width:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

:::details SelectLabels.tsx（コード、62行）
```tsx:SelectLabels.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectLabels() {
  const id = React.useId();
  const noLabelId = React.useId();
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Age</InputLabel>
        <Select
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText id={`${id}-helper-text`}>
          Visible label and helper text
        </FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <Select
          aria-describedby={`${noLabelId}-helper-text`}
          value={age}
          onChange={handleChange}
          displayEmpty
          inputProps={{ 'aria-label': 'Age' }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText id={`${noLabelId}-helper-text`}>
          aria-label and helper text
        </FormHelperText>
      </FormControl>
    </div>
  );
}
```
:::

### 幅の自動調整（Auto width）

デモ「SelectAutoWidth」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#auto-width)）

```html-embed
<div class="mui-demo"><div><div class="x1"><label class="x2" data-shrink="false" id="demo-simple-select-autowidth-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl x3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-autowidth-label" id="demo-simple-select-autowidth" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Age</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:80px}.x2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:SelectAutoWidth.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectAutoWidth() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 80 }}>
        <InputLabel id="demo-simple-select-autowidth-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-autowidth-label"
          id="demo-simple-select-autowidth"
          value={age}
          onChange={handleChange}
          autoWidth
          label="Age"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={21}>Twenty one</MenuItem>
          <MenuItem value={22}>Twenty one and a half</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```

### 小さいサイズ（Small Size）

デモ「SelectSmall」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#small-size)）

```html-embed
<div class="mui-demo"><div class="x1"><label class="x2" data-shrink="false" id="demo-select-small-label">Age</label><div class="MuiInputBase-root MuiInputBase-formControl x3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-select-small-label" id="demo-select-small" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Age</span></legend></fieldset></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.x2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:SelectSmall.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectSmall() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
      <InputLabel id="demo-select-small-label">Age</InputLabel>
      <Select
        labelId="demo-select-small-label"
        id="demo-select-small"
        value={age}
        label="Age"
        onChange={handleChange}
      >
        <MenuItem value="">
          <em>None</em>
        </MenuItem>
        <MenuItem value={10}>Ten</MenuItem>
        <MenuItem value={20}>Twenty</MenuItem>
        <MenuItem value={30}>Thirty</MenuItem>
      </Select>
    </FormControl>
  );
}
```

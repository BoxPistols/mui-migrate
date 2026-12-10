---
title: "部品：Autocomplete（4/8）無限の読み込み（Infinite loading）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### 無限の読み込み（Infinite loading）

このデモでは、`@tanstack/react-query`を使い、いまのリストの最後に達したときに新しいデータを取得して、既存の`options`に足していきます。リストは`@tanstack/react-virtual`で仮想化しています。

デモ「InfiniteLoading」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#infinite-loading)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="x4" data-shrink="false" for="_r_1_" id="_r_1_-label">Movie</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_1_" class="MuiAutocomplete-input x5" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment x6"><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="x8"><legend class="x9"><span>Movie</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x3{display:inline-flex}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:320px}.x4{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.x6{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x9{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiAutocomplete-hasPopupIcon.x2 .MuiAutocomplete-inputRoot{padding-right:30px}.x2 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x2 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x2 .MuiOutlinedInput-root{padding-right:39px}.x2 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x2 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x2 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x2 .MuiAutocomplete-input{opacity:1}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x5:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<QueryClientProvider client={queryClient}>
  <InfiniteQueryAutocomplete />
</QueryClientProvider>
```

コードは356行あるので載せていません。[InfiniteLoading.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/InfiniteLoading.tsx)

## 1つの値のレンダー（Single value rendering）

既定では（`multiple={false}`のとき）、選んだ選択肢は入力欄の中に普通の文字として表示されます。`renderValue` propを使うと、選んだ値のレンダーのしかたをカスタマイズできます。独自のスタイルを足す、追加の情報を表示する、値の書式を変える、といった場面で役に立ちます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などのpropsを返します。正しいアクセシビリティのために、これらのpropsをレンダーするコンポーネントに展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

デモ「CustomSingleValueRendering」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#single-value-rendering)）

```html-embed
<div class="mui-demo"><div class="x2"><div class="MuiAutocomplete-hasPopupIcon x3"><div class="x4"><label class="x5" data-shrink="false" for="_r_1_" id="_r_1_-label">Movie</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_1_" class="MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment x7"><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Movie</span></legend></fieldset></div></div></div><div class="x3"><div class="x4"><label class="x5" data-shrink="false" for="_r_4_" id="_r_4_-label">freeSolo</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot xb"><span aria-invalid="false" id="_r_4_" class="MuiAutocomplete-input xc" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>freeSolo</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x4{display:inline-flex}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px}.x4{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;width:500px}.x5{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xc,.x6{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x6{padding-right:0}.x7{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x9{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xa{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.MuiAutocomplete-hasPopupIcon.x3 .MuiAutocomplete-inputRoot{padding-right:30px}.x3 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x3 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x3 .MuiOutlinedInput-root{padding-right:39px}.x3 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x3 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x3 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x3 .MuiAutocomplete-input{opacity:1}.x6::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x6:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x6:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xa>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xc:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

```tsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(option) => option.title}
  renderValue={(value, getItemProps) => (
    <Chip label={value.title} {...getItemProps()} />
  )}
  renderInput={(params) => <TextField {...params} label="Movie" />}
/>
<Autocomplete
  options={top100Films.map((option) => option.title)}
  freeSolo
  renderValue={(value, getItemProps) => (
    <Chip label={value} {...getItemProps()} />
  )}
  renderInput={(params) => <TextField {...params} label="freeSolo" />}
/>
```

:::details CustomSingleValueRendering.tsx（コードの全体、35行）
```tsx:CustomSingleValueRendering.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function CustomSingleValueRendering() {
  return (
    <Stack spacing={3} sx={{ width: 500 }}>
      <Autocomplete
        options={top100Films}
        getOptionLabel={(option) => option.title}
        renderValue={(value, getItemProps) => (
          <Chip label={value.title} {...getItemProps()} />
        )}
        renderInput={(params) => <TextField {...params} label="Movie" />}
      />
      <Autocomplete
        options={top100Films.map((option) => option.title)}
        freeSolo
        renderValue={(value, getItemProps) => (
          <Chip label={value} {...getItemProps()} />
        )}
        renderInput={(params) => <TextField {...params} label="freeSolo" />}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

## 複数の値（Multiple values）

`multiple={true}`のとき、利用者は複数の値を選べます。選んだ値は「アイテム」と呼び、`renderValue` propでカスタマイズできます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などの欠かせないpropsを渡します。レンダーするそれぞれのアイテムに、必ず展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

デモ「Tags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#multiple-values)）

```html-embed
<div class="mui-demo"><div class="x4"><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon x5"><div class="x6"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="true" for="tags-standard" id="tags-standard-label">Multiple values</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x8"><div class="MuiAutocomplete-tag x9" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="xa">Inception</span><svg class="MuiChip-deleteIcon xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="tags-standard" class="MuiInput-input MuiAutocomplete-input xc" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xd"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon x5"><div class="x6"><label class="MuiInputLabel-root MuiInputLabel-root xf" data-shrink="true" for="tags-outlined" id="tags-outlined-label">filterSelectedOptions</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x2"><div class="MuiAutocomplete-tag x9" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="xa">Inception</span><svg class="MuiChip-deleteIcon xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="tags-outlined" class="MuiAutocomplete-input xg" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xd"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="xh"><legend class="xi"><span>filterSelectedOptions</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-hasClearIcon x5"><div class="x6"><label class="MuiInputLabel-root MuiInputLabel-root xj" data-shrink="true" for="tags-filled" id="tags-filled-label">freeSolo</label><div class="MuiFilledInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x3"><div class="MuiAutocomplete-tag xk" tabindex="-1" role="button" aria-description="Press Backspace or Delete to remove" data-item-index="0"><span class="xl">Inception</span><svg class="MuiChip-deleteIcon xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="tags-filled" class="MuiFilledInput-input MuiAutocomplete-input xm" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xd"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x5"><div class="x6"><label class="MuiInputLabel-root MuiInputLabel-root xf" data-shrink="true" for="tags-readOnly" id="tags-readOnly-label">readOnly</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x2"><div tabindex="-1" data-item-index="0" class="MuiAutocomplete-tag xn"><span class="xa">Forrest Gump</span></div><div tabindex="-1" data-item-index="1" class="MuiAutocomplete-tag xn"><span class="xa">Inception</span></div><span aria-invalid="false" id="tags-readOnly" class="MuiAutocomplete-input xg" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="2 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xd"><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="xh"><legend class="xi"><span>readOnly</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.x0,.x1,.x9,.xk,.x6{display:inline-flex}.x0,.x1,.x9,.xk{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x0,.x1{border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active)}.x0{padding:4px;visibility:hidden}.x1{padding:2px}.x9,.xk{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xk{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x6{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x2{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-left:14px;padding-right:var(--_trailingPad)}.x3{--_trailingPad:12px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);padding-left:12px;padding-right:var(--_trailingPad)}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{display:flex;flex-direction:column;width:500px}.x7,.xf,.xj{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.xf{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xj{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative}.xa,.xl{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xl{padding-left:11px;padding-right:11px}.xb,.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xb{font-size:1.5rem}.xe{font-size:1.25rem}.xc,.xg,.xm{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xg{padding:16.5px 14px;padding-left:0;padding-right:0}.xm{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-left:0;padding-right:0}.xd{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.xh{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xi{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xn{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4>:not(style):not(style){margin:0}.x4>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.x5 .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.x5 .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.x5 .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x5 .MuiAutocomplete-inputRoot{padding-right:56px}.x5 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x5 .MuiInput-root{padding-bottom:1px}.x5 .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.x5 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x5 .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.x5 .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x5 .MuiOutlinedInput-root{padding-right:65px}.x5 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x5 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x5 .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.x5 .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.x5 .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x5 .MuiFilledInput-root{padding-right:65px}.x5 .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.x5 .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.x5 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x5 .MuiAutocomplete-input{opacity:1}.x5 .MuiAutocomplete-inputRoot{flex-wrap:wrap}label+.x8,.MuiInputLabel-root+.x8{margin-top:16px}.x8::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x8::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x8::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x9 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xg::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xg:invalid{box-shadow:none}.xg::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xg::-webkit-input-placeholder{opacity:0!important}.xg:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xg:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xg:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xi>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x3::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x3::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x3::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xk .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.xk .MuiChip-deleteIcon{margin-right:5px}.xm::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xm:invalid{box-shadow:none}.xm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xm::-webkit-input-placeholder{opacity:0!important}.xm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xm:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xm:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xn .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}</style>
```

:::details Tags.tsx（コード、158行）
```tsx:Tags.tsx
import * as React from 'react';
import Chip from '@mui/material/Chip';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

const removeDescription = 'Press Backspace or Delete to remove';

function getInputDescription(valueLength: number) {
  return valueLength > 0
    ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
    : undefined;
}

export default function Tags() {
  const [standardValue, setStandardValue] = React.useState([top100Films[13]]);
  const [outlinedValue, setOutlinedValue] = React.useState([top100Films[13]]);
  const [filledValue, setFilledValue] = React.useState<string[]>([
    top100Films[13].title,
  ]);
  const [readOnlyValue] = React.useState([
    top100Films[12].title,
    top100Films[13].title,
  ]);

  return (
    <Stack spacing={3} sx={{ width: 500 }}>
      <Autocomplete
        multiple
        id="tags-standard"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={standardValue}
        onChange={(event, newValue) => {
          setStandardValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Multiple values"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(standardValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-outlined"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={outlinedValue}
        onChange={(event, newValue) => {
          setOutlinedValue(newValue);
        }}
        filterSelectedOptions
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="filterSelectedOptions"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(outlinedValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-filled"
        options={top100Films.map((option) => option.title)}
        value={filledValue}
        onChange={(event, newValue) => {
          setFilledValue(newValue);
        }}
        freeSolo
        renderValue={(value: readonly string[], getItemProps) =>
          value.map((option: string, index: number) => {
            const { key, ...itemProps } = getItemProps({ index });
            return (
              <Chip
                variant="outlined"
                label={option}
                key={key}
                aria-description={removeDescription}
                {...itemProps}
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="freeSolo"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(filledValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-readOnly"
        options={top100Films.map((option) => option.title)}
        defaultValue={readOnlyValue}
        readOnly
        renderInput={(params) => (
          <TextField
            {...params}
            label="readOnly"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(readOnlyValue.length),
              },
            }}
          />
        )}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

スクリーンリーダーの利用者が、選んだアイテムへのたどり着き方と消し方を見つけられるように、デモのように入力欄と、消せるそれぞれの`<Chip>`に`aria-description`を足します。この説明はアプリの文なので、インターフェースのほかの部分と一緒に翻訳してください。

### 固定の選択肢（Fixed options）

特定のタグを消せないように固定する必要があるときは、チップを無効にできます。

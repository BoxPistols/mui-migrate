---
title: "MUIリセット：入力欄のラベルを動かさない（1/2）"
---

この章では、TextFieldのラベルが枠の中から浮き上がる動きを止め、ラベルをいつも同じ場所に置く方法を説明します。読み終えると、浮き上がるラベルの仕組み（InputLabelの`shrink`とOutlinedInputの`notched`）、ラベルを枠の線の上に固定する書き方とその制約、ラベルを枠の外（上）に置く書き方を、テーマの設定で書けるようになります。値はMaterial UI v9.6.0のものです。

この章の「ラベルを枠の外に置く」設定は、道具`mui-migrate modernize`の`label`のレシピと同じ値です。

## 浮き上がるラベルの仕組み

### 3つの状態

`variant="outlined"`（TextFieldの既定）のTextFieldは、`FormControl`、`InputLabel`、`OutlinedInput`、`FormHelperText`を組み合わせた部品です。ラベルの位置は、InputLabelの`shrink`で決まります。

| 状態 | `shrink` | ラベルの位置（`transform`） | 枠の線 |
| --- | --- | --- | --- |
| 空で、フォーカスが無い | `false` | `translate(14px, 16px) scale(1)`。枠の中 | 切れ目なし |
| フォーカスしている | `true` | `translate(14px, -9px) scale(0.75)`。枠の線の上 | ラベルの幅の切れ目が開く |
| 値が入っている | `true` | 同上 | 同上 |

`size="small"`のときは、`shrink`が`false`の位置が`translate(14px, 9px) scale(1)`になります。`shrink`が変わると、`transform`と色が`transitions.duration.shorter`（200ms）で動きます。

`shrink`を渡さないと、InputLabelはFormControlの状態から決めます。値が入っている（`filled`）、フォーカスしている（`focused`）、先頭に装飾がある（`adornedStart`）のどれかなら`true`です。枠の切れ目（OutlinedInputの`notched`）も、渡さなければ同じ条件で決まります。

空でフォーカスが無いとき、入力欄の`placeholder`は見えません。ラベルと重ならないように、InputBaseが`placeholder`を透明にしているためです。

次の見本は、既定のテーマの3つの状態と、`placeholder`を書いたTextFieldです。フォーカスした状態は、`focused`のpropで最初から描いています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">Empty: shrink=false</code><div class="x3"><label class="x4" data-shrink="false" for="_r_2_" id="_r_2_-label">Assignee</label><div class="MuiInputBase-formControl x5"><span aria-invalid="false" id="_r_2_" class="x6" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x7"><legend class="x8"><span>Assignee</span></legend></fieldset></div></div></div><div class="x1"><code class="x2">Focused: shrink=true, notched</code><div class="x3"><label class="Mui-focused x9" data-shrink="true" for="_r_3_" id="_r_3_-label">Assignee</label><div class="Mui-focused MuiInputBase-formControl x5"><span aria-invalid="false" id="_r_3_" class="x6" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x7"><legend class="xa"><span>Assignee</span></legend></fieldset></div></div></div><div class="x1"><code class="x2">Filled: shrink=true, notched</code><div class="x3"><label class="x9" data-shrink="true" for="_r_4_" id="_r_4_-label">Assignee</label><div class="MuiInputBase-formControl x5"><span aria-invalid="false" id="_r_4_" class="x6" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x7"><legend class="xa"><span>Assignee</span></legend></fieldset></div></div></div><div class="x1"><code class="x2">Placeholder is hidden while empty</code><div class="x3"><label class="x4" data-shrink="false" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-formControl x5"><span aria-invalid="false" id="_r_5_" class="x6" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x7"><legend class="x8"><span>Assignee</span></legend></fieldset></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x1{min-width:0}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:12px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x3{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x4,.x9{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x4{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x9{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:4px}.x6{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x7{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x8,.xa{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xa{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-focused{color:#1976d2}.x5.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.x5.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.x6::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x6:-webkit-autofill{border-radius:inherit}.x8>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x9.Mui-focused{color:#1976d2}.xa>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:FloatingLabel.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマのTextField。空でフォーカスが無いときだけ、ラベルが枠の中にある
const theme = createTheme();

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

export default function FloatingLabel() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 3,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        <State label="Empty: shrink=false">
          <TextField label="Assignee" fullWidth />
        </State>
        {/* focused を渡して、フォーカスした状態を最初から描く */}
        <State label="Focused: shrink=true, notched">
          <TextField label="Assignee" focused fullWidth />
        </State>
        <State label="Filled: shrink=true, notched">
          <TextField label="Assignee" defaultValue="Alex" fullWidth />
        </State>
        <State label="Placeholder is hidden while empty">
          <TextField label="Assignee" placeholder="Type a name" fullWidth />
        </State>
      </Box>
    </ThemeProvider>
  );
}
```

### 業務の画面で困ること

- 空の欄と値の入った欄で、ラベルの場所と大きさが違う。並んだ欄を見比べにくい
- 空の欄では`placeholder`が見えないので、入力の例を見せられない
- ラベルの文字は`scale(0.75)`で縮むので、16pxの文字が12pxに見える
- 日付の入力欄や、ほかのライブラリーの入力欄では、MUIが値の有無を判断できず、ラベルと中身が重なることがある。公式の「Text Field」のページの「Limitations」の節（https://mui.com/material-ui/react-text-field/#limitations ）が、この問題と、`shrink`を固定する回避の方法を挙げている

## ラベルを枠の線の上に固定する

### TextFieldのslotPropsで渡す

公式のページの回避の方法は、TextFieldの`slotProps.inputLabel`に`shrink: true`を渡すものです。これを`defaultProps`に書くと、すべてのTextFieldのラベルが最初から枠の線の上に来ます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiTextField: {
      defaultProps: {
        slotProps: { inputLabel: { shrink: true } },
      },
    },
  },
});
```

TextFieldは、`slotProps.inputLabel.shrink`が渡されると、同じ値をOutlinedInputの`notched`に渡します。そのため、ラベルと枠の切れ目がそろいます。画面のコードで`slotProps={{ inputLabel: { htmlFor: … } }}`のように別の値を渡しても、`defaultProps`の`slotProps`とスロットごとに合わさるので、`shrink`は残ります。Autocompleteの`renderInput`で`<TextField {...params} />`と書いた入力欄にも効きます。

制約は、TextFieldを使わずに`FormControl`、`InputLabel`、`Select`で組んだ入力欄に届かないことです。そのような欄では、ラベルが枠の中に残ります。

### InputLabelとOutlinedInputに渡す

FormControlで組んだ入力欄にも届かせるときは、InputLabelの`shrink`とOutlinedInputの`notched`の両方を既定にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiInputLabel: { defaultProps: { shrink: true } },
    MuiOutlinedInput: { defaultProps: { notched: true } },
  },
});
```

InputLabelだけに渡すと、ラベルは枠の線の上に動きますが、空の欄では枠の切れ目が開かず、線がラベルの文字を横切ります。`notched`は、TextFieldが`shrink`を受け取っていないときだけOutlinedInputの既定値で決まるので、TextFieldの`slotProps`には`shrink`を書かないでください。ラベルの無い入力欄でも`notched`は`true`になりますが、切れ目の幅はラベルの幅なので、切れ目は開きません。

次の見本は、既定（A）、TextFieldの`slotProps`で渡したもの（B）、InputLabelだけに渡したもの（C）、ラベルを枠の外に置く`label`のレシピ（D）です。真ん中の列は、FormControlとSelectで組んだ入力欄です。BではSelectのラベルが枠の中に残り、Cでは線がラベルを横切ります。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><code class="x3">A. Default</code><div class="x4"><div class="x5"><label class="x6" data-shrink="false" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_2_" class="x8" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Title</span></legend></fieldset></div></div><div class="xb"><label class="x6" data-shrink="false" id="status-0">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="status-0" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Status</span></legend></fieldset></div></div><div class="x5"><label class="xe" data-shrink="true" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_5_" class="x8" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Assignee</span></legend></fieldset></div></div></div></div><div class="x2"><code class="x3">B. MuiTextField slotProps.inputLabel.shrink</code><div class="x4"><div class="x5"><label class="xe" data-shrink="true" for="_r_7_" id="_r_7_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_7_" class="x8" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xb"><label class="x6" data-shrink="false" id="status-1">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="status-1" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Status</span></legend></fieldset></div></div><div class="x5"><label class="xe" data-shrink="true" for="_r_a_" id="_r_a_-label">Assignee</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_a_" class="x8" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Assignee</span></legend></fieldset></div></div></div></div><div class="x2"><code class="x3">C. MuiInputLabel shrink only</code><div class="x4"><div class="x5"><label class="xe" data-shrink="true" for="_r_c_" id="_r_c_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_c_" class="x8" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Title</span></legend></fieldset></div></div><div class="xb"><label class="xe" data-shrink="true" id="status-2">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="status-2" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Status</span></legend></fieldset></div></div><div class="x5"><label class="xe" data-shrink="true" for="_r_f_" id="_r_f_-label">Assignee</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_f_" class="x8" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Assignee</span></legend></fieldset></div></div></div></div><div class="x2"><code class="x3">D. label recipe</code><div class="x4"><div class="x5"><label class="xg" data-shrink="true" for="_r_h_" id="_r_h_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_h_" class="x8" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Title</span></legend></fieldset></div></div><div class="xb"><label class="xg" data-shrink="true" id="status-3">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="status-3" class="MuiSelect-select x0"><span aria-hidden="true">​</span></div><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Status</span></legend></fieldset></div></div><div class="x5"><label class="xg" data-shrink="true" for="_r_k_" id="_r_k_-label">Assignee</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_k_" class="x8" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Assignee</span></legend></fieldset></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-direction:column;width:100%}.x2{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;background-color:#fff;color:rgba(0,0,0,0.87)}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:12px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x4{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:end}.x5,.xb{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x6,.xe,.xg{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1)}.x6{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xe,.xg{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xg{position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.x7,.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x8{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.x9{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xa,.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xf{max-width:100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xd{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x8::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit}.xa>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:ShrinkOptions.tsx
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const ROWS: { label: string; theme: Theme }[] = [
  { label: 'A. Default', theme: createTheme() },
  {
    // TextField の既定値で shrink を渡す。FormControl と Select で組んだ欄には届かない
    label: 'B. MuiTextField slotProps.inputLabel.shrink',
    theme: createTheme({ components: { MuiTextField: { defaultProps: { slotProps: { inputLabel: { shrink: true } } } } } }),
  },
  {
    // InputLabel だけに shrink を渡す。枠の切れ目が開かず、線がラベルを横切る
    label: 'C. MuiInputLabel shrink only',
    theme: createTheme({ components: { MuiInputLabel: { defaultProps: { shrink: true } } } }),
  },
  {
    // label レシピ。ラベルを枠の上に出し、枠の切れ目を作らない
    label: 'D. label recipe',
    theme: createTheme({
      components: {
        MuiInputLabel: {
          defaultProps: { shrink: true },
          styleOverrides: {
            root: ({ theme }) => ({
              position: 'relative',
              transform: 'none',
              maxWidth: '100%',
              marginBottom: 4,
              pointerEvents: 'auto',
              fontSize: theme.typography.pxToRem(14),
              lineHeight: 1.5,
            }),
          },
        },
        MuiOutlinedInput: { defaultProps: { notched: false } },
        MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
      },
    }),
  },
];

export default function ShrinkOptions() {
  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      {ROWS.map(({ label, theme }, index) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ px: 2, py: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1.5, alignItems: 'end' }}>
              <TextField size="small" label="Title" />
              <FormControl size="small">
                <InputLabel id={`status-${index}`}>Status</InputLabel>
                <Select labelId={`status-${index}`} label="Status" defaultValue="">
                  <MenuItem value="open">Open</MenuItem>
                </Select>
              </FormControl>
              <TextField size="small" label="Assignee" defaultValue="Alex" />
            </Box>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

## ラベルを入力欄の外（上）に置く

### 画面のコードで組む形

ラベルを枠の外に置く形は、MUIの部品を組み合わせて作れます。公式の「Text Field」のページの「Customization」の節（https://mui.com/material-ui/react-text-field/#customization ）の`CustomizedInputsStyled`のデモは、`FormControl`の中に`<InputLabel shrink>`と、`'label + &': { marginTop: theme.spacing(3) }`で上に余白を取った`InputBase`を並べています。

ラベルの文字の場所を自分で決めたいときは、`FormLabel`と、`label`を渡さない`OutlinedInput`を並べる形もあります。FormLabelはFormControlの中に置くと、`required`、`error`、`focused`、`disabled`の状態を読んで、必須の印（` *`）と色を変えます。

```tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

export function TitleField() {
  return (
    <FormControl required size="small">
      <FormLabel htmlFor="task-title">Title</FormLabel>
      <OutlinedInput id="task-title" aria-describedby="task-title-help" />
      <FormHelperText id="task-title-help">Up to 80 characters</FormHelperText>
    </FormControl>
  );
}
```

この形は、すべての入力欄の画面のコードを書き換える必要があります。

### テーマだけで組む形（labelのレシピ）

画面のコードを書き換えずに同じ見た目にするには、InputLabelのスタイルを上書きして、枠の外の上に置きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
    MuiFormHelperText: {
      styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } },
    },
  },
});
```

それぞれの値の役目は次のとおりです。

| 設定 | 役目 |
| --- | --- |
| `shrink: true` | ラベルの状態を、値の有無に関係なく`shrink`にする。`placeholder`が空の欄でも見えるようになる |
| `position: 'relative'`、`transform: 'none'` | InputLabelは、FormControlの中では`position: absolute`で枠に重なる。これを普通の流れに戻し、移動と縮小を消す。FormControlは縦に並べる箱なので、ラベルが入力欄の上に来る |
| `maxWidth: '100%'` | `outlined`のラベルの`maxWidth: calc(133% - 32px)`（縮小を見込んだ幅）を戻す |
| `marginBottom: 4` | ラベルと枠の間を4px空ける |
| `pointerEvents: 'auto'` | `outlined`のラベルは`pointerEvents: none`。ラベルを押して入力欄にフォーカスできるようにする |
| `fontSize`、`lineHeight` | 縮小を消すと16pxになるので、14pxにする |
| `notched: false` | 枠に切れ目を作らない |
| `contained`の`marginLeft`、`marginRight` | `outlined`のhelperTextの左右の余白（14px）を消して、ラベルと左をそろえる |

InputLabelのスタイルの上書き（`styleOverrides`）は、InputLabelの`variants`のスタイルより後に入るので、`variant`や`size`ごとの`transform`より優先されます。

`MuiTextField`の`slotProps`に`shrink`を書かないのは、TextFieldがその値を`notched`に渡して、枠の切れ目が開くためです。画面のコードで1つのTextFieldに`slotProps={{ inputLabel: { shrink: true } }}`を書いたところも、同じ理由で枠に切れ目が開きます。テーマを入れたら、画面のコードから`shrink`を消してください。

### helperText、必須の印、エラー

`label`のレシピを入れたとき、ほかの表示は次のようになります。どれも既定の部品の動きのままです。

- 必須（`required`）の欄では、ラベルの後ろに` *`が付く。FormLabelの`asterisk`のスロットで、色は`error`のとき`palette.error.main`
- エラー（`error`）の欄では、ラベル、枠、helperTextが`palette.error.main`の色になる
- フォーカスした欄では、ラベルが`palette.primary.main`の色になる。止めたいときは`MuiInputLabel`の`styleOverrides`に`'&.Mui-focused': { color: … }`を書く
- 無効（`disabled`）の欄では、ラベルが`palette.text.disabled`の色になる

### SelectとAutocomplete

- `<TextField select>`：TextFieldと同じに見える
- `FormControl`と`InputLabel`と`Select`で組んだ欄：InputLabelとOutlinedInputの既定値が効くので、同じに見える。`Select`に`label`を渡していても、`notched: false`で切れ目は開かない
- Autocomplete：`renderInput`でTextFieldを描くので、同じに見える
- `Select`に`displayEmpty`を付けた欄と、`native`で`multiple`の欄は、Selectが`notched: true`を渡すので、枠に切れ目が開く

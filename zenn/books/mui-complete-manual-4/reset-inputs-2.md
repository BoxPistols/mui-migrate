---
title: "MUIリセット：入力欄のラベルを枠の外に置く（2/2）"
---

次の見本は、既定のテーマのまま、この形で組んだ3つの欄です。`placeholder`も空の欄で見えています。

```html-embed
<div class="mui-demo"><div class="x1"><code class="x2">Default theme + FormLabel and OutlinedInput in JSX</code><div class="x3"><div class="x4"><label class="x5" for="composed-title">Title<span aria-hidden="true" class="x6"> *</span></label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="composed-title" class="x8" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">What needs doing</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x9"><legend class="xa"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="x4"><label class="x5" id="composed-status-label">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xb"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="composed-status-label" class="MuiSelect-select x0">Open</div><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x9"><legend class="xa"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="x4"><label class="Mui-error x5" for="composed-due">Due</label><div class="MuiInputBase-root Mui-error MuiInputBase-formControl x7"><span aria-invalid="true" aria-describedby="composed-due-help" id="composed-due" class="x8" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x9"><legend class="xa"><span aria-hidden="true">​</span></legend></fieldset></div><p class="Mui-error xd" id="composed-due-help">Enter a date</p></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-direction:column;width:100%;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x2{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:16px}.x4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x5,.xd{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:4px}.xd{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-top:4px;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.x7,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x8{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.x9{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xa{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xc{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:12px}.x5.Mui-error{color:#d32f2f}.x6.Mui-error{color:#d32f2f}.x7.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.x8::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit}.xb.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit}.xd.Mui-error{color:#d32f2f}</style>
```

:::details ComposedLabel.tsx（コード、76行）
```tsx:ComposedLabel.tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 既定のテーマのまま、画面のコードでラベルを入力欄の上に置く。
// InputLabelを使わないので、テーマにlabelのレシピが無くてもラベルは動かない
const theme = createTheme();

// 既定のテーマで描く面
const Surface = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄を3列に並べる
const FieldRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'start',
  gap: theme.spacing(2),
}));

// 入力欄の上に置くラベル。FormLabelの文字は既定で16pxなので14px（body2）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 入力欄の下の説明。outlinedのhelperTextの左右の余白（14px）を消して、ラベルと左をそろえる
const FieldHelp = styled(FormHelperText)({
  marginLeft: 0,
  marginRight: 0,
});

export default function ComposedLabel() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={1.5}>
        <ThemeName>Default theme + FormLabel and OutlinedInput in JSX</ThemeName>
        <FieldRow>
          <FormControl required size="small">
            <FieldLabel htmlFor="composed-title">Title</FieldLabel>
            <OutlinedInput id="composed-title" placeholder="What needs doing" />
          </FormControl>
          {/* Selectにはlabelを渡さない。FieldLabelのidをlabelIdで結ぶ */}
          <FormControl size="small">
            <FieldLabel id="composed-status-label">Status</FieldLabel>
            <Select labelId="composed-status-label" defaultValue="open">
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </Select>
          </FormControl>
          <FormControl error size="small">
            <FieldLabel htmlFor="composed-due">Due</FieldLabel>
            <OutlinedInput id="composed-due" aria-describedby="composed-due-help" />
            <FieldHelp id="composed-due-help">Enter a date</FieldHelp>
          </FormControl>
        </FieldRow>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

この形は、すべての入力欄の画面のコードを書き換える必要があります。テーマを変えられるなら、`label`のレシピのほうが手間がかかりません。

この本の見本は、とくに断りが無ければ、`label`のレシピを入れたテーマで描いています。見本が自分のテーマを作って入れ子にしているところには、その設定が届きません。そこでは、見本のテーマに同じ設定を入れるか、この形で書くか、ラベルを付けずに`aria-label`で名前を付けています。

公式の「Text Field」のページの「Customization」の節（https://mui.com/material-ui/react-text-field/#customization ）にも、`CustomizedInputsStyled`のデモに、ラベルを入力欄の上に置いた例があります。

## ほかの表示と部品での見え方

### helperText、必須の印、エラー

`label`のレシピを入れたとき、ほかの表示は次のようになります。どれも既定の部品の動きのままです。

- 必須（`required`）の欄では、ラベルの後ろに` *`が付く。エラーのときは`palette.error.main`の色になる
- エラー（`error`）の欄では、ラベル、枠、helperTextが`palette.error.main`の色になる
- フォーカスした欄では、ラベルが`palette.primary.main`の色になる。止めたいときは`MuiInputLabel`の`styleOverrides`に`'&.Mui-focused': { color: … }`を書く
- 無効（`disabled`）の欄では、ラベルが`palette.text.disabled`の色になる

### SelectとAutocomplete

- `<TextField select>`は、TextFieldと同じに見える
- `FormControl`と`InputLabel`と`Select`で組んだ欄も、InputLabelとOutlinedInputの既定値が効くので、同じに見える。`Select`に`label`を渡していても、`notched: false`で切れ目は開かない
- Autocompleteは、`renderInput`でTextFieldを描くので、同じに見える
- `Select`に`displayEmpty`を付けた欄と、`native`で`multiple`の欄は、Selectが`notched: true`を渡すので、枠に切れ目が開く。その欄には`notched={false}`を書く

```tsx
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

export function AssigneeFilter() {
  return (
    <FormControl size="small">
      <InputLabel id="assignee-filter-label">Assignee</InputLabel>
      {/* displayEmptyを付けたSelectは切れ目を開くので、この欄だけnotchedを渡す */}
      <Select labelId="assignee-filter-label" label="Assignee" displayEmpty notched={false} defaultValue="">
        <MenuItem value="">Anyone</MenuItem>
        <MenuItem value="alex">Alex</MenuItem>
      </Select>
    </FormControl>
  );
}
```

### variantをそろえる

`label`のレシピは、`variant="outlined"`を前提にしています。`filled`のFilledInputは、ラベルのぶんの余白（上のpadding 25px）を入力欄の中に持ち、`standard`のInputはラベルの後ろで上に16pxの余白を取ります。ラベルを外に出すと、この余白が残ります。

```html-embed
<div class="mui-demo"><div class="x0"><h6 class="x1">label recipe on each variant</h6><div class="x2"><code class="x3">variant="outlined"</code><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root x5" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-formControl x6"><span aria-invalid="false" id="_r_2_" class="x7" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="x8"><legend class="x9"><span>Title</span></legend></fieldset></div></div></div><div class="x2"><code class="x3">variant="filled"</code><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xa" data-shrink="true" for="_r_3_" id="_r_3_-label">Title</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_3_" class="xc" style="overflow: hidden; white-space: nowrap;">Write report</span></div></div></div><div class="x2"><code class="x3">variant="standard"</code><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xd" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-formControl xe"><span aria-invalid="false" id="_r_4_" class="xf" style="overflow: hidden; white-space: nowrap;">Write report</span></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:16px;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;grid-column:1/-1}.x2{min-width:0}.x3{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:12px;color:rgba(0,0,0,0.6)}.x4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x5,.xa,.xd{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x5{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xa{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xd{position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xe,.x6,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative}.x6{border-radius:4px}.xb{background-color:rgba(0,0,0,0.06);border-top-left-radius:4px;border-top-right-radius:4px}.xf,.x7,.xc{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x7{padding:16.5px 14px}.xc{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x9{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xb::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xb::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xb::after{border-bottom:2px solid #1976d2}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit}label+.xe,.MuiInputLabel-root+.xe{margin-top:16px}.xe::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xe::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xe::after{border-bottom:2px solid #1976d2}.xf::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xf:invalid{box-shadow:none}.xf::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xf::-webkit-input-placeholder{opacity:0!important}.xf:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

:::details Variants.tsx（コード、72行）
```tsx:Variants.tsx
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// label レシピを、3つの variant に当てる。filled と standard は入力欄の側にもラベルのぶんの余白があるので、
// ラベルを枠の外に出すと余白が残る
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
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
});

const VARIANTS = ['outlined', 'filled', 'standard'] as const;

// labelのレシピのテーマで描く面。variantを3列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'start',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つのvariantを置く場所
const VariantCell = styled('div')({
  minWidth: 0,
});

// variantの名前
const VariantName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function Variants() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          label recipe on each variant
        </Typography>
        {VARIANTS.map((variant) => (
          <VariantCell key={variant}>
            <VariantName>variant="{variant}"</VariantName>
            <TextField variant={variant} label="Title" defaultValue="Write report" fullWidth />
          </VariantCell>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::

画面のコードで`variant="filled"`や`variant="standard"`を書いているところは、`outlined`に直します。`outlined`はTextFieldとSelectの`variant`の既定値なので、`variant`を書かないのがいちばん簡単です。テーマで`MuiTextField`の`defaultProps`に`variant: 'outlined'`を書いても、画面のコードに書いた`variant`は変わりません。

## 採らなかった形：ラベルを枠の線の上に固定する

浮き上がる動きだけを止める方法として、ラベルをいつも枠の線の上に固定する形があります。公式のページの「Limitations」の節が、重なりの回避として挙げている`shrink`の固定を、テーマですべての欄に当てるものです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiInputLabel: { defaultProps: { shrink: true } },
    MuiOutlinedInput: { defaultProps: { notched: true } },
  },
});
```

この本はこの形を採りません。理由は次の3つです。

- ラベルが12pxのままになる。`shrink`の状態のラベルは`scale(0.75)`で縮むので、16pxの文字が12pxで出る
- FormControlで組んだ欄とそろえにくい。TextFieldの`slotProps.inputLabel`に`shrink`を渡す書き方は、`FormControl`と`InputLabel`と`Select`で組んだ欄に届かず、その欄だけラベルが枠の中に残る
- 枠の切れ目を合わせ続ける必要がある。InputLabelの`shrink`だけを既定にすると、空の欄では切れ目が開かず、線がラベルの文字を横切る。上のように`notched`も既定にしたうえで、FormControlで組んだSelectには、InputLabelと同じ文字を`label`に渡さないと切れ目が開かない

次の見本は、上がこの形、下が`label`のレシピです。画面のコードは上下で同じです。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><code class="x3">Not adopted: label pinned on the outline (shrink + notched)</code><div class="x4"><div class="x5"><label class="x6" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_2_" class="x8" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">What needs doing</span></span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Title</span></legend></fieldset></div></div><div class="xb"><label class="x6" data-shrink="true" id="status-pinned">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="status-pinned" class="MuiSelect-select x0">Open</div><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Status</span></legend></fieldset></div></div><div class="x5"><label class="x6" data-shrink="true" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_5_" class="x8" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Assignee</span></legend></fieldset></div></div></div></div><div class="x2"><code class="x3">Adopted: label above the field (label recipe)</code><div class="x4"><div class="x5"><label class="xe" data-shrink="true" for="_r_7_" id="_r_7_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_7_" class="x8" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">What needs doing</span></span><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xb"><label class="xe" data-shrink="true" id="status-above">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="status-above" class="MuiSelect-select x0">Open</div><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Status</span></legend></fieldset></div></div><div class="x5"><label class="xe" data-shrink="true" for="_r_a_" id="_r_a_-label">Assignee</label><div class="MuiInputBase-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_a_" class="x8" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="x9"><legend class="xf"><span>Assignee</span></legend></fieldset></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x2{display:flex;flex-direction:column}.x1{width:100%}.x2{padding:12px 16px;color:rgba(0,0,0,0.87);background-color:#fff}.x3{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x4{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:12px}.x5,.xb{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x6,.xe{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xe{position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.x7,.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x8{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.x9{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xf,.xa{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xa{max-width:100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xd{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:12px}.x8::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit}.xa>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

:::details ShrinkOptions.tsx（コード、95行）
```tsx:ShrinkOptions.tsx
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 上は、採らなかった形。ラベルを枠の線の上に固定する。ラベルはscale(0.75)で縮んだまま（12px）
// 下は、この本が採る形（labelのレシピ）。ラベルを枠の外の上に置く。画面のコードは上下で同じ
const ROWS: { id: string; label: string; theme: Theme }[] = [
  {
    id: 'pinned',
    label: 'Not adopted: label pinned on the outline (shrink + notched)',
    theme: createTheme({
      components: {
        MuiInputLabel: { defaultProps: { shrink: true } },
        MuiOutlinedInput: { defaultProps: { notched: true } },
      },
    }),
  },
  {
    id: 'above',
    label: 'Adopted: label above the field (label recipe)',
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

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1.5, 2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄を3列に並べ、枠の下をそろえる
const FieldRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'end',
  gap: theme.spacing(1.5),
}));

export default function ShrinkOptions() {
  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      {ROWS.map(({ id, label, theme }) => (
        <ThemeProvider key={id} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <FieldRow>
              <TextField size="small" label="Title" placeholder="What needs doing" />
              {/* TextFieldを使わずにFormControlで組んだ欄 */}
              <FormControl size="small">
                <InputLabel id={`status-${id}`}>Status</InputLabel>
                <Select labelId={`status-${id}`} label="Status" defaultValue="open">
                  <MenuItem value="open">Open</MenuItem>
                  <MenuItem value="done">Done</MenuItem>
                </Select>
              </FormControl>
              <TextField size="small" label="Assignee" defaultValue="Alex" />
            </FieldRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## 確かめること

- 空の欄、値の入った欄、フォーカスした欄で、ラベルの場所が同じか
- FormControlとSelectで組んだ欄、Autocomplete、日付などのほかのライブラリーの入力欄で、ラベルが同じ場所に来るか
- ラベルのある欄と、ラベルの無い欄やボタンを横に並べたところで、枠の上がずれていないか
- 欄が25pxずつ高くなったぶん、ダイアログやパネルの中のフォームがはみ出していないか
- 欄の幅より長いラベルが、途中で切れていないか。InputLabelは文字を折り返さず、入りきらないぶんを「…」で省く。これは既定のままの動き
- 枠に切れ目が開いている欄が無いか。画面のコードの`shrink`と、`displayEmpty`を付けたSelectを探す
- 画面のコードに`variant="filled"`、`variant="standard"`が残っていないか

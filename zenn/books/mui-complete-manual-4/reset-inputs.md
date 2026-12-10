---
title: "MUIリセット：入力欄のラベルを枠の外に置く（1/2）"
---

この章では、TextFieldのラベルが枠の中から浮き上がる形をやめ、ラベルを入力欄の外の上に置く方法を説明します。読み終えると、テーマの設定だけですべての入力欄のラベルを枠の外の上に出せるようになり、テーマを変えられない画面では同じ形を画面のコードで組めるようになります。値はMaterial UI v9.6.0のものです。

この本は、浮き上がるラベルを使いません。ラベルは入力欄の外の上に置き、入力欄から独立した、一般的なフォームのラベルにします。ほかの章の見本とコードの例も、この形で書いています。浮き上がるラベルが出てくるのは、MUIの既定の見た目を説明する箇所だけです。

この章のテーマの設定は、道具`mui-migrate modernize`の`label`のレシピと同じ値です。

## 既定のラベルの仕組み

`variant="outlined"`（TextFieldの既定）のTextFieldは、`FormControl`、`InputLabel`、`OutlinedInput`、`FormHelperText`を組み合わせた部品です。ラベルはInputLabelが描き、位置はInputLabelの`shrink`で決まります。

| 状態 | `shrink` | ラベルの位置（`transform`） | 枠の線 |
| --- | --- | --- | --- |
| 空で、フォーカスが無い | `false` | `translate(14px, 16px) scale(1)`。枠の中 | 切れ目なし |
| フォーカスしている | `true` | `translate(14px, -9px) scale(0.75)`。枠の線の上 | ラベルの幅の切れ目が開く |
| 値が入っている | `true` | 同上 | 同上 |

`shrink`を渡さないと、InputLabelはFormControlの状態から決めます。値が入っている、フォーカスしている、先頭に装飾がある、のどれかなら`true`です。枠の切れ目（OutlinedInputの`notched`）も、渡さなければ同じ条件で決まります。`shrink`が変わると、ラベルは`transitions.duration.shorter`（200ms）で動きます。

InputLabelは`position: absolute`で枠に重ねて置かれるので、ラベルは欄の高さを増やしません。その代わり、空でフォーカスが無いとき、入力欄の`placeholder`は見えません。ラベルと重ならないように、InputBaseが`placeholder`を透明にしているためです。

次の見本は、既定のテーマの3つの状態と、`placeholder`を書いたTextFieldです。フォーカスした状態は、`focused`のpropで最初から描いています。

```html-embed
<div class="mui-demo"><div class="x0"><h6 class="x1">Default theme: the label floats</h6><div class="x2"><code class="x3">Empty: shrink=false</code><div class="x4"><label class="x5" data-shrink="false" for="_r_2_" id="_r_2_-label">Assignee</label><div class="MuiInputBase-formControl x6"><span aria-invalid="false" id="_r_2_" class="x7" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="x9"><span>Assignee</span></legend></fieldset></div></div></div><div class="x2"><code class="x3">Focused: shrink=true, notched</code><div class="x4"><label class="Mui-focused xa" data-shrink="true" for="_r_3_" id="_r_3_-label">Assignee</label><div class="Mui-focused MuiInputBase-formControl x6"><span aria-invalid="false" id="_r_3_" class="x7" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="xb"><span>Assignee</span></legend></fieldset></div></div></div><div class="x2"><code class="x3">Filled: shrink=true, notched</code><div class="x4"><label class="xa" data-shrink="true" for="_r_4_" id="_r_4_-label">Assignee</label><div class="MuiInputBase-formControl x6"><span aria-invalid="false" id="_r_4_" class="x7" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="xb"><span>Assignee</span></legend></fieldset></div></div></div><div class="x2"><code class="x3">Placeholder is hidden while empty</code><div class="x4"><label class="x5" data-shrink="false" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-formControl x6"><span aria-invalid="false" id="_r_5_" class="x7" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="x9"><span>Assignee</span></legend></fieldset></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;grid-column:1/-1}.x2{min-width:0}.x3{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:12px;color:rgba(0,0,0,0.6)}.x4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x5,.xa{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x5{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xa{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x6{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:4px}.x7{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x9,.xb{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xb{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-focused{color:#1976d2}.x6.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.x6.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.x7::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xa.Mui-focused{color:#1976d2}.xb>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

:::details FloatingLabel.tsx（コード、67行）
```tsx:FloatingLabel.tsx
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマのTextField。空でフォーカスが無いときだけ、ラベルが枠の中にある。
// この本が勧める形ではなく、MUIの既定の仕組みを説明するための見本
const theme = createTheme();

// 既定のテーマで描く面。状態を2列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つの状態を置く場所
const StateCell = styled('div')({
  minWidth: 0,
});

// 状態の名前
const StateName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <StateCell>
      <StateName>{label}</StateName>
      {children}
    </StateCell>
  );
}

export default function FloatingLabel() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          Default theme: the label floats
        </Typography>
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
      </Surface>
    </ThemeProvider>
  );
}
```
:::

## なぜやめるか

入力欄の多い業務の画面では、浮き上がるラベルは次のように働きます。

- 空の欄と値の入った欄で、ラベルの場所と大きさが違う。並んだ欄を見比べにくい
- 欄にフォーカスするたびに、ラベルが200msかけて動く
- 値が入るとラベルは`scale(0.75)`で縮み、16pxの文字が12pxになる
- 空の欄では`placeholder`が見えないので、入力の例を見せられない
- 日付の入力欄や、ほかのライブラリーの入力欄では、MUIが値の有無を判断できず、ラベルと中身が重なることがある。公式の「Text Field」のページの「Limitations」の節（https://mui.com/material-ui/react-text-field/#limitations ）が、この問題を挙げている
- MUIの部品でない入力欄（自分で書いた`<input>`や、ほかのライブラリーの部品）には、浮き上がるラベルがそのままでは付かない。InputLabelは、FormControlの中のMUIの入力欄から状態を受け取って動くためです。同じ画面に並べると、ラベルの形が2つになる

ラベルを入力欄の外の上に置けば、ラベルは入力欄の状態と関係なく同じ場所にあり、どの種類の入力欄にも同じ形で付けられます。

## 得るものと失うもの

ラベルを枠の外の上に置くと、次のものを得て、次のものを失います。入れる前に、失うものが自分の画面で受け入れられるかを確かめてください。

### 得るもの

- ラベルの場所と大きさが、空の欄、フォーカスした欄、値の入った欄で同じになる。フォーカスしてもラベルは動かない
- ラベルの文字が、どの状態でも14pxで出る
- `placeholder`が空の欄でも見える
- MUIが値の有無を判断できない入力欄でも、ラベルと中身が重ならない
- 枠の切れ目が無くなり、ラベルの有無で枠の形が変わらない
- MUIの部品でない入力欄にも、`<label>`を上に置くだけで同じ形のラベルを付けられる

### 失うもの

- 1欄あたりの高さが25px増える。14pxの文字の1行（21px）と、ラベルの下の余白（4px）のぶんです。既定の56pxの欄は81pxに、`size="small"`の40pxの欄は65pxになります。「MUIリセット：大きさを詰める」の設定で`small`にしても、既定の56pxより9px高くなります
- ラベルが枠の中にあって場所を取らない、という既定の形の利点が無くなる。縦に欄を並べたフォームは、欄の数に25pxを掛けたぶんだけ長くなります
- Material Designの見た目から外れる。公式の「Text Field」のページは、もとの仕様としてMaterial Design 2のテキストフィールド（https://m2.material.io/components/text-fields ）を挙げています。その仕様に沿うことが求められる画面には向きません
- `variant="filled"`と`variant="standard"`が使えなくなる。この2つは、ラベルのぶんの余白を入力欄の側にも持っているためです（下の「variantをそろえる」）
- ラベルのある欄と、ラベルの無い欄やボタンを横に並べたとき、枠の上がそろわなくなる。既定の形では枠の上がそろうので、横に並べている画面は配置の直しが要ります
- テーマの設定が、InputLabelが自分のスタイルに書いている`position`、`transform`、`maxWidth`、`pointerEvents`を打ち消している。部品の中のスタイルに合わせた上書きなので、MUIのバージョンを上げてInputLabelのスタイルが変わったときは、見直しが要ることがあります
- 画面のコードに`shrink`を書いた欄と、`displayEmpty`を付けたSelectは、そのままでは枠に切れ目が開く。画面のコードの直しが要ります（下の「テーマで直す」と「SelectとAutocomplete」）

## テーマで直す（labelのレシピ）

### 設定

画面のコードを書き換えずに、すべての入力欄のラベルを枠の外の上に出すには、InputLabelのスタイルをテーマで上書きします。この本が主に勧めるのは、このやり方です。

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

画面のコードは`<TextField label="Title" />`のままで、ラベルが枠の外の上に出ます。次の見本は、既定のテーマと、この設定に「MUIリセット：大きさを詰める」の`size="small"`を合わせたテーマで、同じフォームを描いたものです。左右で画面のコードは同じです。必須の欄、Select、エラーとhelperTextのある欄、Autocomplete、無効の欄を並べています。

```html-embed
<div class="mui-demo"><div class="x5"><div class="x6"><code class="x7">Default</code><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_2_" id="_r_2_-label">Title<span aria-hidden="true" class="xb"> *</span></label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_2_" class="xd" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title *</span></legend></fieldset></div></div><div class="xg"><div class="xl" data-shrink="true" id="_r_3_-label">Status</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiSelect-root xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_3_-label" id="_r_3_" class="MuiSelect-select x0">Open</div><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xq"><span>Status</span></legend></fieldset></div></div><div class="xg"><label class="Mui-error xa" data-shrink="false" for="_r_6_" id="_r_6_-label">Due</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-error MuiInputBase-formControl xc"><span aria-invalid="true" aria-describedby="_r_6_-helper-text" id="_r_6_" class="xd" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Due</span></legend></fieldset></div><p class="Mui-error xi" id="_r_6_-helper-text">Enter a date</p></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xj"><div class="xk"><label class="xl" data-shrink="true" for="_r_7_" id="_r_7_-label">Tag</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x1"><span aria-invalid="false" id="_r_7_" class="MuiAutocomplete-input xm" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Design</span><div class="MuiAutocomplete-endAdornment xn"><span class="x2" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x3" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xp" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xq"><span>Tag</span></legend></fieldset></div></div></div><div class="xg"><label class="Mui-disabled xl" data-shrink="true" for="_r_b_" id="_r_b_-label">Owner</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-disabled MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_b_" class="Mui-disabled xd" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xq"><span>Owner</span></legend></fieldset></div></div></div></div><div class="x6"><code class="x7">label + compact recipes</code><div class="x8"><div class="x9"><label class="xr" data-shrink="true" for="_r_d_" id="_r_d_-label">Title<span aria-hidden="true" class="xb"> *</span></label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall xc"><span aria-invalid="false" id="_r_d_" class="xs" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">What needs doing</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title *</span></legend></fieldset></div></div><div class="xg"><div class="xr" data-shrink="true" id="_r_e_-label">Status</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiSelect-root xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_e_-label" id="_r_e_" class="MuiSelect-select x4">Open</div><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Status</span></legend></fieldset></div></div><div class="xg"><label class="Mui-error xr" data-shrink="true" for="_r_h_" id="_r_h_-label">Due</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-error MuiInputBase-formControl MuiInputBase-sizeSmall xc"><span aria-invalid="true" aria-describedby="_r_h_-helper-text" id="_r_h_" class="xs" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Due</span></legend></fieldset></div><p class="Mui-error xt" id="_r_h_-helper-text">Enter a date</p></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xu"><div class="xk"><label class="xr" data-shrink="true" for="_r_i_" id="_r_i_-label">Tag</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot x1"><span aria-invalid="false" id="_r_i_" class="MuiAutocomplete-input xv" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Design</span><div class="MuiAutocomplete-endAdornment xn"><span class="x2" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x3" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xp" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Tag</span></legend></fieldset></div></div></div><div class="xg"><label class="Mui-disabled xr" data-shrink="true" for="_r_m_" id="_r_m_-label">Owner</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-disabled MuiInputBase-formControl MuiInputBase-sizeSmall xc"><span aria-invalid="false" id="_r_m_" class="Mui-disabled xs" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Owner</span></legend></fieldset></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:4px;padding-right:var(--_trailingPad)}.x2,.x3,.xg,.x9,.xk{display:inline-flex}.x2,.x3{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:rgba(0,0,0,0.54)}.x2{padding:4px;visibility:hidden}.x3{padding:2px}.xg,.x9,.xk{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x9{grid-column:1/-1}.xk{width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x5,.x6{display:flex}.x5{flex-direction:row;gap:calc(2 * var(--mui-spacing));width:100%}.x6{flex-direction:column;flex:1;min-width:0;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x7{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x8{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:16px}.xa,.xl,.xr,.xi,.xt{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xa,.xl,.xr{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xa{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xl{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xr{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xi,.xt{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xi{margin-left:14px;margin-right:14px}.xt{margin-top:4px;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xd,.xm,.xs,.xv{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xd,.xm{padding:16.5px 14px}.xm{padding-right:0}.xs,.xv{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xv{padding-right:0}.xe{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xf,.xq{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xq{max-width:100%}.x0,.x4{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x0{padding:16.5px 14px}.x4{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xp,.xh,.xo{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xp,.xh{font-size:1.5rem}.xh{position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}.xo{font-size:1.25rem}.xn{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x1.MuiSelect-root{--_trailingPad:0px}.MuiInputBase-root:has(> .x4){--_endAdornment:0px}.MuiInputBase-root:has(> .x4){--_caret:32px}.MuiInputBase-root:has(> .x4 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-top:12px}.xa.Mui-disabled{color:rgba(0,0,0,0.38)}.xa.Mui-error{color:#d32f2f}.xb.Mui-error{color:#d32f2f}.xc.Mui-disabled{color:rgba(0,0,0,0.38)}.xc.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.xc.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit}.xh.Mui-disabled{color:rgba(0,0,0,0.26)}.xi.Mui-disabled{color:rgba(0,0,0,0.38)}.xi.Mui-error{color:#d32f2f}.MuiAutocomplete-hasPopupIcon.xj .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.xj .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xj .MuiAutocomplete-inputRoot{padding-right:56px}.xj .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.xj .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.xj .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.xj .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xj .MuiOutlinedInput-root{padding-right:65px}.xj .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.xj .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.xj .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.xj .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.xj .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.xj .MuiAutocomplete-input{opacity:1}.xl.Mui-disabled{color:rgba(0,0,0,0.38)}.xl.Mui-error{color:#d32f2f}.x1.Mui-disabled{color:rgba(0,0,0,0.38)}.x1.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.x1.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xm::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xm:invalid{box-shadow:none}.xm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xm::-webkit-input-placeholder{opacity:0!important}.xm.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xm:-webkit-autofill{border-radius:inherit}.x2.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.x3.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xq>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xr.Mui-disabled{color:rgba(0,0,0,0.38)}.xr.Mui-error{color:#d32f2f}.xs::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xs:invalid{box-shadow:none}.xs::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xs::-webkit-input-placeholder{opacity:0!important}.xs.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xs:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xs:-webkit-autofill{border-radius:inherit}.x4[multiple]{height:auto}.x4:not([multiple]) option,.x4:not([multiple]) optgroup{background-color:#fff}.x4.x4.x4{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x4.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x4::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit}.xt.Mui-disabled{color:rgba(0,0,0,0.38)}.xt.Mui-error{color:#d32f2f}.MuiAutocomplete-hasPopupIcon.xu .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.xu .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xu .MuiAutocomplete-inputRoot{padding-right:56px}.xu .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.xu .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.xu .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.xu .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xu .MuiOutlinedInput-root{padding-right:65px}.xu .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.xu .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.xu .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.xu .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.xu .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.xu .MuiAutocomplete-input{opacity:1}.xv::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xv:invalid{box-shadow:none}.xv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xv::-webkit-input-placeholder{opacity:0!important}.xv.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xv:-webkit-autofill{border-radius:inherit}</style>
```

:::details LabelAboveForm.tsx（コード、97行）
```tsx:LabelAboveForm.tsx
import Autocomplete from '@mui/material/Autocomplete';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

// labelのレシピとcompactのレシピ（入力欄のぶん）を合わせたテーマ。画面のコードは左右で同じ
const reset = createTheme({
  components: {
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: SMALL,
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

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'label + compact recipes', theme: reset },
];

const TAGS = ['Design', 'Finance', 'Support'];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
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

// 入力欄を2列に並べるフォーム
const FormGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  alignItems: 'start',
  gap: theme.spacing(2),
}));

// フォームの幅いっぱいに置く入力欄
const WideField = styled(TextField)({
  gridColumn: '1 / -1',
});

export default function LabelAboveForm() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <FormGrid>
              <WideField label="Title" required placeholder="What needs doing" />
              <TextField select label="Status" defaultValue="open">
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </TextField>
              <TextField label="Due" error helperText="Enter a date" />
              <Autocomplete
                options={TAGS}
                defaultValue="Design"
                renderInput={(params) => <TextField {...params} label="Tag" />}
              />
              <TextField label="Owner" defaultValue="Alex" disabled />
            </FormGrid>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### それぞれの値の役目

| 設定 | 役目 |
| --- | --- |
| `shrink: true` | ラベルの状態を、値の有無に関係なく`shrink`にする。`placeholder`が空の欄でも見えるようになる |
| `position: 'relative'`、`transform: 'none'` | 枠に重ねて置かれているラベルを普通の流れに戻し、移動と縮小を消す。FormControlは縦に並べる箱なので、ラベルが入力欄の上に来る |
| `maxWidth: '100%'` | 縮小を見込んだ幅（`calc(133% - 32px)`）を戻す |
| `marginBottom: 4` | ラベルと枠の間を4px空ける |
| `pointerEvents: 'auto'` | `outlined`のラベルは、`shrink`でないとき`pointerEvents: none`。画面のコードで`shrink={false}`を渡した欄でも、ラベルを押して入力欄にフォーカスできるようにする |
| `fontSize`、`lineHeight` | 縮小を消すと16pxになるので、14pxにする |
| `notched: false` | 枠に切れ目を作らない |
| `contained`の余白 | helperTextの左右の余白（14px）を消して、ラベルと左をそろえる |

InputLabelのスタイルの上書き（`styleOverrides`）は、InputLabelが`variant`や`size`ごとに持つスタイルより後に入るので、`size="small"`のときの`transform`より優先されます。「MUIリセット：大きさを詰める」の`unstable_enhanceDensity`で包んだテーマでも、ラベルにはこの設定の値が当たります。

### 画面のコードからshrinkを消す

`MuiTextField`の`slotProps`ではなく`MuiInputLabel`の`defaultProps`に`shrink`を書くのは、TextFieldが`slotProps.inputLabel.shrink`の値をOutlinedInputの`notched`に渡すためです。TextFieldに`shrink: true`を渡すと、`notched`も`true`になり、枠に切れ目が開きます。

画面のコードで1つのTextFieldに`slotProps={{ inputLabel: { shrink: true } }}`を書いたところも、同じ理由で枠に切れ目が開きます。重なりを避けるために書いた`shrink`は、テーマを入れたら要らなくなるので、画面のコードから消してください。

## 画面のコードで組む形（テーマを入れられないとき）

共通のテーマを変えられないときや、1つの画面だけ先に直したいときは、同じ形を画面のコードで組みます。InputLabelの代わりに`FormLabel`を使い、`label`を渡さない`OutlinedInput`と並べます。FormLabelは枠に重ならない普通のラベルなので、テーマに関係なく、ラベルは入力欄の上に出て動きません。

```tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import { styled } from '@mui/material/styles';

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

export function TitleField() {
  return (
    <FormControl required size="small">
      <FieldLabel htmlFor="task-title">Title</FieldLabel>
      <OutlinedInput id="task-title" placeholder="What needs doing" aria-describedby="task-title-help" />
      <FieldHelp id="task-title-help">Up to 80 characters</FieldHelp>
    </FormControl>
  );
}

export function StatusField() {
  return (
    <FormControl size="small">
      <FieldLabel id="task-status-label">Status</FieldLabel>
      <Select labelId="task-status-label" defaultValue="open">
        <MenuItem value="open">Open</MenuItem>
        <MenuItem value="done">Done</MenuItem>
      </Select>
    </FormControl>
  );
}
```

書くときに気を付けることは次のとおりです。

- ラベルと説明の見た目は、どの欄でも同じなので、`styled()`で役目の名前を付けた部品（`FieldLabel`、`FieldHelp`）にする。欄ごとに`sx`を書かない
- FormLabelと入力欄は、`htmlFor`と`id`で結ぶ。TextFieldが自動で付けていた結び付けを、自分で書く
- Selectには`label`を渡さず、FormLabelの`id`を`labelId`に渡す。`label`を渡さなければ、枠に切れ目は作られない
- FormLabelはFormControlの`required`、`error`、`disabled`、フォーカスの状態を読むので、必須の印（` *`）と色はTextFieldと同じように変わる
- `outlined`のhelperTextには左右に14pxの余白があるので、`FieldHelp`で消してラベルと左をそろえる
- 入力欄は`OutlinedInput`にする。`Input`（`standard`の入力欄）は、ラベルの後ろに置くと上に16pxの余白を取る

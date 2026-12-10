---
title: "テーマのキー：palette.text"
---

`palette.text`は文字の色を決める3つの値です。本文、補足の文字、無効になった部品の文字を、濃さの違う3段で描き分けます。この章では、`palette.text`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.text.primary` | `rgba(0, 0, 0, 0.87)` | `#fff` | `--mui-palette-text-primary` |
| `palette.text.secondary` | `rgba(0, 0, 0, 0.6)` | `rgba(255, 255, 255, 0.7)` | `--mui-palette-text-secondary` |
| `palette.text.disabled` | `rgba(0, 0, 0, 0.38)` | `rgba(255, 255, 255, 0.5)` | `--mui-palette-text-disabled` |
| `palette.text.primaryChannel` | `0 0 0` | `255 255 255` | `--mui-palette-text-primaryChannel` |
| `palette.text.secondaryChannel` | `0 0 0` | `255 255 255` | `--mui-palette-text-secondaryChannel` |

`primaryChannel`と`secondaryChannel`の2つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。`disabled`の`Channel`のキーは作られません。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.text.primary</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div><div class="cell d"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div></div><div class="row"><code class="name">palette.text.secondary</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.6)"></span><span class="val">rgba(0, 0, 0, 0.6)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.7)"></span><span class="val">rgba(255, 255, 255, 0.7)</span></div></div><div class="row"><code class="name">palette.text.disabled</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.38)"></span><span class="val">rgba(0, 0, 0, 0.38)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.5)"></span><span class="val">rgba(255, 255, 255, 0.5)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

ライトの3つの値は、どれも黒（`rgba(0, 0, 0, …)`）の濃さを変えた色です。ダークの値は白の濃さを変えた色で、`primary`だけは半透明でない`#fff`です。半透明の色なので、置いた地の色が透けて見えます。

## どこに出る色か

次の見本は、3つの値を文字に使っている部品です。上から順に`primary`、`secondary`、`disabled`が使われます。

この章の見本は、入力欄のラベルを枠の外の上に置くテーマで描いています（設定は「MUIリセット：入力欄のラベルを枠の外に置く」）。そのため、`<TextField label="…" />`と書いたラベルが、入力欄の上に出ます。ラベルの色は、置く場所を変えても`palette.text.secondary`のままです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">Write the release notes</p><p class="x3">Due Friday, assigned to the docs team</p><p class="x4">Archived task</p></div><div class="x5"><div class="x6" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="x7"><span class="Mui-selected x8" role="tab" aria-selected="true">All</span><span class="x8" role="tab" aria-selected="false">Mine</span><span class="Mui-disabled Mui-disabled x8" role="tab" aria-selected="false">Done</span></div><span class="x9" style="left: 0px; width: 90px;"></span></div></div><div class="xa"><div class="xb"><label class="xc" data-shrink="true" for="_r_1_" id="_r_1_-label">Title</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" aria-describedby="_r_1_-helper-text" id="_r_1_" class="xe" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Review the plan</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xf"><legend class="xg"><span>Title</span></legend></fieldset></div><p class="xh" id="_r_1_-helper-text">Shown in the list</p></div><div class="xb"><label class="Mui-disabled xc" data-shrink="true" for="_r_2_" id="_r_2_-label">Owner</label><div class="Mui-disabled MuiInputBase-formControl xd"><span aria-invalid="false" aria-describedby="_r_2_-helper-text" id="_r_2_" class="Mui-disabled xe" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Unassigned</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xf"><legend class="xg"><span>Owner</span></legend></fieldset></div><p class="Mui-disabled xh" id="_r_2_-helper-text">Locked</p></div></div><div class="xa"><label class="xi"><span class="xj"><input data-indeterminate="false" class="xk" type="checkbox" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><span class="MuiFormControlLabel-label xm">Notify me</span></label><label class="Mui-disabled xi"><span class="Mui-disabled xj"><input disabled="" data-indeterminate="false" class="xk" type="checkbox" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><span class="MuiFormControlLabel-label Mui-disabled xm">Repeat weekly</span></label></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x7,.x1,.x0,.xa{display:flex}.x1,.x0{flex-direction:column}.x0{width:100%;max-width:520px}.xa{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.xm,.x2,.x3,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xm,.x2{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2{color:var(--mui-palette-text-primary)}.x3,.x4{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x3{color:var(--mui-palette-text-secondary)}.x4{color:var(--mui-palette-text-disabled)}.x5{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x6{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x8,.xj,.xi,.xb{display:inline-flex}.x8,.xj,.xi{align-items:center}.x8,.xj{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.xj{padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.xi{vertical-align:middle;margin-left:-11px;margin-right:16px}.xb{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x9,.xk{position:absolute}.x9{height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.xk{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xc,.xh{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xc{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xh{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.xe{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xf{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xg{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xl{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}.x8.Mui-selected{color:var(--mui-palette-primary-main)}.x8.Mui-disabled{color:var(--mui-palette-text-disabled)}.xc.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.xe::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xe:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xg>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xh.Mui-disabled{color:var(--mui-palette-text-disabled)}.xi .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.xj.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

:::details WhereItShows.tsx（コード、43行）
```tsx:WhereItShows.tsx
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 入力の部品を横に並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
});

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* Typographyのcolorにtext.*を指定する */}
      <Stack spacing={0.5}>
        <Typography color="textPrimary">Write the release notes</Typography>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Typography variant="body2" color="textDisabled">
          Archived task
        </Typography>
      </Stack>
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" disabled />
      </Tabs>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
        <TextField label="Owner" defaultValue="Unassigned" helperText="Locked" disabled />
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
        <FormControlLabel control={<Checkbox />} label="Repeat weekly" disabled />
      </ControlRow>
    </Stack>
  );
}
```
:::

Typographyの`color`には、`textPrimary`、`textSecondary`、`textDisabled`を渡せます。Typographyは`palette.text`の下の文字の値を順に読み、`text`に名前の頭を大文字にして付けた値を作ります。`styled()`の中では`theme.vars.palette.text.secondary`と読み、`sx`では`color: 'text.secondary'`のように、キーをそのまま書けます。

## `palette.text.primary`

本文の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.87)`、ダークが`#fff`です。

v9.6.0の部品では、次のところに使われます。

- CssBaselineを置いたときの`body`の文字
- Paperの文字。Paperを土台にするCard、Dialog、Menu、Popoverの中の文字も、この色を受け継ぎます
- InputBaseの入力した文字（TextField、Select、Autocompleteの入力欄）
- TableCellの`head`と`body`の文字、TablePaginationの文字、並べ替えた列のTableSortLabelの文字
- Chipの`color="default"`の文字。Chipの削除のアイコンは、この色を`0.26`の濃さにした色で、ポインターを乗せると`0.4`になります
- 選択中の`color="standard"`のToggleButtonの文字。地は、この色に`palette.action.selectedOpacity`の濃さを掛けた色です
- StepLabelの現在の手順と完了した手順の文字、PaginationItemの文字、Sliderの範囲に入った目盛りのラベル
- ポインターを乗せたときの、OutlinedInputの枠の色とInputとFilledInputの下線の色
- `color="inherit"`のButtonの`text`と`outlined`に、ポインターを乗せたときの地。この色に`palette.action.hoverOpacity`の濃さを掛けた色です
- `color="default"`のAppBarの文字（CSSテーマ変数を使うとき）
- Skeletonの地。この色を、ライトでは`0.11`、ダークでは`0.13`の濃さにした色です

## `palette.text.secondary`

補足の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.6)`、ダークが`rgba(255, 255, 255, 0.7)`です。

v9.6.0の部品では、次のところに使われます。

- FormLabelとFormHelperTextの文字（TextFieldのラベルと補足の文字）
- 選択していないCheckboxとRadioの枠の色
- 選択していないTabの文字（`textColor`が`primary`か`secondary`のとき。既定は`primary`）
- 選択していないBottomNavigationActionの文字
- ListSubheaderの文字、Tableの`caption`の文字、TableCellの`footer`の文字
- TableSortLabelにポインターを乗せたときとフォーカスしたときの文字、並べ替えた列の矢印のアイコン
- Autocompleteの読み込み中（`loading`）と候補が無いときの文字
- Sliderの目盛りのラベル、StepLabelのラベルを囲む部分、SpeedDialActionのアイコンとラベル
- `underline="always"`と`color="textSecondary"`を指定したLinkの下線。この色を`0.4`の濃さにした色です

## `palette.text.disabled`

無効になった部品の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.38)`、ダークが`rgba(255, 255, 255, 0.5)`です。

v9.6.0の部品では、次のところに使われます。

- `disabled`のInputBaseの文字（Safariのために`-webkit-text-fill-color`にも同じ色を入れます）
- `disabled`のFormLabel、FormHelperText、FormControlLabelのラベルの文字
- `disabled`のTabの文字（`textColor`が`primary`か`secondary`のとき）
- まだ進んでいない手順のStepIconの丸
- `underline="always"`と`color="textDisabled"`を指定したLinkの下線

無効のときの見た目には、ほかに`palette.action.disabled`（アイコンや枠）と`palette.action.disabledOpacity`（部品の全体を薄くする）が使われます。部品によって、どれを使うかが違います。

## 変え方

`createTheme()`の`palette.text`に、変えたいキーだけを渡します。渡さなかったキーは既定値のままです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});
```

次の見本は、上のテーマで同じ部品を描いたものです。本文、ラベル、選択していないCheckbox、無効の入力欄の文字が、それぞれ変わります。テーマを入れ子にした見本には、ラベルを枠の外の上に置く設定が届かないので、入力欄はFormControlの中にFormLabelとOutlinedInputを並べて、画面のコードで組んでいます。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2">text.primary: #1c2430</div><div class="x3">text.secondary: #4a5565</div><div class="x4">text.disabled: rgba(28, 36, 48, 0.45)</div></div><p class="x5">Due Friday, assigned to the docs team</p><div class="x6"><div class="x7"><label class="x8" for="custom-text-title">Title</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" aria-describedby="custom-text-title-help" id="custom-text-title" class="xa" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Review the plan</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xb"><legend class="xc"><span aria-hidden="true">​</span></legend></fieldset></div><p class="xd" id="custom-text-title-help">Shown in the list</p></div><div class="x7"><label class="Mui-disabled x8" for="custom-text-owner">Owner</label><div class="Mui-disabled MuiInputBase-formControl x9"><span aria-invalid="false" id="custom-text-owner" class="Mui-disabled xa" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Unassigned</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xb"><legend class="xc"><span aria-hidden="true">​</span></legend></fieldset></div></div></div><label class="xe"><span class="xf"><input data-indeterminate="false" class="xg" type="checkbox" style=""><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><span class="MuiFormControlLabel-label xi">Notify me</span></label></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x0,.x6{display:flex}.x1,.x0{flex-direction:column}.x0{padding:16px;border-radius:4px;background-color:#fff;color:#1c2430}.x6{flex-direction:row;gap:16px;flex-wrap:wrap}.x2{color:#1c2430}.x3,.x8,.xd{color:#4a5565}.x8,.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x8{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;margin-bottom:4px;font-size:0.875rem}.xd{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px;margin-left:0px;margin-right:0px}.x4{color:rgba(28,36,48,0.45)}.x5,.xi{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:#4a5565}.xi{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7,.xe,.xf{display:inline-flex}.x7{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xe,.xf{align-items:center}.xe{vertical-align:middle;margin-left:-11px;margin-right:16px}.xf{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:#4a5565}.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:#1c2430;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xa{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xb{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xc{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.xg{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xh{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:16px}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:4px}.x8.Mui-disabled{color:rgba(28,36,48,0.45)}.x9.Mui-disabled{color:rgba(28,36,48,0.45)}.x9.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xa::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xa:invalid{box-shadow:none}.xa::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xa::-webkit-input-placeholder{opacity:0!important}.xa.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(28,36,48,0.45)}.xa:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa:-webkit-autofill{border-radius:inherit}.xd.Mui-disabled{color:rgba(28,36,48,0.45)}.xe .MuiFormControlLabel-label.Mui-disabled{color:rgba(28,36,48,0.45)}.xf.Mui-disabled{color:rgba(0,0,0,0.26)}</style>
```

:::details CustomText.tsx（コード、80行）
```tsx:CustomText.tsx
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 文字の3つの値だけを変える。ほかのキーは既定値のまま
const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});

const KEYS = ['primary', 'secondary', 'disabled'] as const;

type TextKey = (typeof KEYS)[number];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 行ごとに違うのは文字の色だけなので、キーをpropsで受け取り、variantsで色を切り替える
const TextSample = styled('div', { shouldForwardProp: (prop) => prop !== 'textKey' })<{ textKey: TextKey }>(({ theme }) => ({
  variants: KEYS.map((key) => ({
    props: { textKey: key },
    style: { color: (theme.vars ?? theme).palette.text[key] },
  })),
}));

// 入力欄の上に置くラベル。文字を14pxにし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

export default function CustomText() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <Stack spacing={0.5}>
          {KEYS.map((key) => (
            <TextSample key={key} textKey={key}>
              text.{key}: {theme.palette.text[key]}
            </TextSample>
          ))}
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
          <FormControl>
            <FieldLabel htmlFor="custom-text-title">Title</FieldLabel>
            <OutlinedInput id="custom-text-title" defaultValue="Review the plan" aria-describedby="custom-text-title-help" />
            <FormHelperText id="custom-text-title-help" sx={{ mx: 0 }}>
              Shown in the list
            </FormHelperText>
          </FormControl>
          <FormControl disabled>
            <FieldLabel htmlFor="custom-text-owner">Owner</FieldLabel>
            <OutlinedInput id="custom-text-owner" defaultValue="Unassigned" />
          </FormControl>
        </Stack>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
      </Surface>
    </ThemeProvider>
  );
}
```
:::

`palette.text`は`palette.mode`で既定値が切り替わる値です。ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。片方だけ書くと、もう片方は既定値のままです。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { text: { primary: '#1c2430', secondary: '#4a5565' } } },
    dark: { palette: { text: { primary: '#e8ebf0', secondary: '#b4bcc8' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、`primary`と`secondary`について、赤・緑・青の数値を空白で区切った文字が作られます。

### `palette.text.primaryChannel`

`text.primary`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。元の色の透明度は含みません。

CSSテーマ変数を使うとき、`theme.alpha(theme.vars.palette.text.primary, 0.26)`のように変数の色に濃さを掛けると、`rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.26)`という値になります。Chipの削除のアイコン、ToggleButtonの地、`color="inherit"`のButtonにポインターを乗せたときの地、`underline="always"`と`color="textPrimary"`を指定したLinkの下線は、このキーを通して描かれます。Skeletonの地（`palette.Skeleton.bg`）も、このキーから作られます。

### `palette.text.secondaryChannel`

`text.secondary`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`underline="always"`と`color="textSecondary"`を指定したLinkの下線が、このキーを通して描かれます。

`text.primary`を`#nnnnnn`、`rgb()`、`hsl()`などで渡せば、`Channel`のキーは自動で作り直されます。CSSの`var()`のように数値に分けられない値を渡したときは、警告が出ます。そのときは`primaryChannel`も自分で渡します。`cssVariables: { nativeColor: true }`を指定したときは、`Channel`のキーは作られません。

## 型

`palette.text`の型は`TypeText`です。`createTheme()`に渡すときは`Partial<TypeText>`で、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteTextChannel`）にあります。

```ts
interface TypeText {
  primary: string;
  secondary: string;
  disabled: string;
}

interface PaletteTextChannel {
  primaryChannel: string;
  secondaryChannel: string;
}
```

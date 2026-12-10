---
title: "テーマのキー：palette.error"
---

`palette.error`は、入力の誤りや失敗した操作を示す色です。ほかの色と違い、`color`のpropを指定しなくても、入力欄に`error`を付けると、その枠やラベルや補足の文字がこの色になります。この章では、`palette.error`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.error.main` | `#d32f2f` | `#f44336` | `--mui-palette-error-main` |
| `palette.error.light` | `#ef5350` | `#e57373` | `--mui-palette-error-light` |
| `palette.error.dark` | `#c62828` | `#d32f2f` | `--mui-palette-error-dark` |
| `palette.error.contrastText` | `#fff` | ライトと同じ | `--mui-palette-error-contrastText` |
| `palette.error.mainChannel` | `211 47 47` | `244 67 54` | `--mui-palette-error-mainChannel` |
| `palette.error.lightChannel` | `239 83 80` | `229 115 115` | `--mui-palette-error-lightChannel` |
| `palette.error.darkChannel` | `198 40 40` | `211 47 47` | `--mui-palette-error-darkChannel` |
| `palette.error.contrastTextChannel` | `255 255 255` | ライトと同じ | `--mui-palette-error-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.error.main</code><div class="cell l"><span class="chip" style="background:#d32f2f"></span><span class="val">#d32f2f</span></div><div class="cell d"><span class="chip" style="background:#f44336"></span><span class="val">#f44336</span></div></div><div class="row"><code class="name">palette.error.light</code><div class="cell l"><span class="chip" style="background:#ef5350"></span><span class="val">#ef5350</span></div><div class="cell d"><span class="chip" style="background:#e57373"></span><span class="val">#e57373</span></div></div><div class="row"><code class="name">palette.error.dark</code><div class="cell l"><span class="chip" style="background:#c62828"></span><span class="val">#c62828</span></div><div class="cell d"><span class="chip" style="background:#d32f2f"></span><span class="val">#d32f2f</span></div></div><div class="row"><code class="name">palette.error.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

### `error`のpropで出るところ

次の見本は、どの部品にも`color`を指定していません。TextFieldの`error`、FormControlの`error`、StepLabelの`error`だけで、赤い部分が`palette.error.main`になります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root x3" data-shrink="false" for="_r_1_" id="_r_1_-label">Task title<span aria-hidden="true" class="Mui-error x4"> *</span></label><div class="Mui-error MuiInputBase-formControl x5"><span aria-invalid="true" aria-describedby="_r_1_-helper-text" id="_r_1_" class="x6" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x7"><legend class="x8"><span>Task title *</span></legend></fieldset></div><p class="Mui-error x9" id="_r_1_-helper-text">Enter a title.</p></div><div class="x2"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root xa" data-shrink="true" for="_r_2_" id="_r_2_-label">Due date</label><div class="Mui-error MuiInputBase-formControl xb"><span aria-invalid="true" aria-describedby="_r_2_-helper-text" id="_r_2_" class="xc" style="overflow: hidden; white-space: nowrap;">2026-13-01</span></div><p class="Mui-error x9" id="_r_2_-helper-text">Use a valid date.</p></div><div class="x2"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root xd" data-shrink="true" for="_r_3_" id="_r_3_-label">Estimate</label><div class="Mui-error MuiInputBase-formControl xe"><span aria-invalid="true" aria-describedby="_r_3_-helper-text" id="_r_3_" class="xf" style="overflow: hidden; white-space: nowrap;">-2</span></div><p class="Mui-error xg" id="_r_3_-helper-text">Must be 0 or more.</p></div></div><div class="xh"><label class="Mui-error xi"><span class="xj"><input required="" data-indeterminate="false" class="xk" type="checkbox" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><div><span class="MuiFormControlLabel-label xm">I have reviewed the task</span><span aria-hidden="true" class="Mui-error x4"> *</span></div></label><p class="Mui-error x9">Check this box to continue.</p></div><ol class="xn"><li class="Mui-completed xo"><span class="xp"><span class="Mui-completed xq"><svg class="Mui-completed xr" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="xs"><span class="Mui-completed xt">Draft</span></span></span></li><li class="xu"><div class="Mui-active xv"><span class="xw"></span></div><span class="Mui-error xp"><span class="Mui-active Mui-error xq"><svg class="Mui-active Mui-error xr" aria-hidden="true" viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg></span><span class="xs"><span class="Mui-active Mui-error xt">Review</span></span></span></li><li class="xx"><div class="Mui-disabled xv"><span class="xw"></span></div><span class="Mui-disabled xp"><span class="Mui-disabled xq"><svg class="xr" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xy" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="xs"><span class="Mui-disabled xt">Done</span></span></span></li></ol></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-FilledInput-disabledBg:rgba(0,0,0,0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-FilledInput-disabledBg:rgba(255,255,255,0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1,.xn,.xp{display:flex}.x0{flex-direction:column;width:100%;max-width:520px}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.xn{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.xp{align-items:center}.xh,.x2,.xi,.xj{display:inline-flex}.xh,.x2{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2{width:220px}.xi,.xj{align-items:center}.xi{vertical-align:middle;margin-left:-11px;margin-right:16px}.xj{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x3,.xd,.xa,.xg,.x9{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x3,.xd,.xa{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x3{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xd,.xa{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.xa{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xg,.x9{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.x9{margin-left:14px;margin-right:14px}.xe,.x5,.xb,.xt{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xe,.x5,.xb{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x5{border-radius:var(--mui-shape-borderRadius)}.xb{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xt{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.xf,.x6,.xc{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x6{padding:16.5px 14px}.xc{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x7{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x8{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xk{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xl,.xr{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xr{display:block;color:var(--mui-palette-text-disabled)}.xm{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xo{padding-left:8px}.xq{flex-shrink:0;display:flex;padding-right:8px}.xs{width:100%;color:var(--mui-palette-text-secondary)}.xv,.xu{flex:1 1 auto}.xu{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xw{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.xx{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xy{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.x3.Mui-disabled{color:var(--mui-palette-text-disabled)}.x3.Mui-error{color:var(--mui-palette-error-main)}.x4.Mui-error{color:var(--mui-palette-error-main)}.x5.Mui-disabled{color:var(--mui-palette-text-disabled)}.x5.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x5.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.x6::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x6:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x6:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x8>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x9.Mui-disabled{color:var(--mui-palette-text-disabled)}.x9.Mui-error{color:var(--mui-palette-error-main)}.xa.Mui-disabled{color:var(--mui-palette-text-disabled)}.xa.Mui-error{color:var(--mui-palette-error-main)}.xb.Mui-disabled{color:var(--mui-palette-text-disabled)}.xb.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.xb::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xb.Mui-error::before,.xb.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.xb::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xb.Mui-disabled:before{border-bottom-style:dotted}.xb::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xc:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xd.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd.Mui-error{color:var(--mui-palette-error-main)}.xe.Mui-disabled{color:var(--mui-palette-text-disabled)}label+.xe,.MuiInputLabel-root+.xe{margin-top:16px}.xe::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xe.Mui-error::before,.xe.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.xe::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xe.Mui-disabled:before{border-bottom-style:dotted}.xe::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xf::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xf:invalid{box-shadow:none}.xf::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xf::-webkit-input-placeholder{opacity:0!important}.xf.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xf:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xg.Mui-disabled{color:var(--mui-palette-text-disabled)}.xg.Mui-error{color:var(--mui-palette-error-main)}.xi .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.xj.Mui-disabled{color:var(--mui-palette-action-disabled)}.xr.Mui-completed,.xr.Mui-active{color:var(--mui-palette-primary-main)}.xr.Mui-error{color:var(--mui-palette-error-main)}.xt.Mui-active,.xt.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.xt.Mui-error{color:var(--mui-palette-error-main)}</style>
```

```tsx:ErrorFields.tsx
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import TextField from '@mui/material/TextField';

// どの部品にもcolorを指定していない。errorのpropだけでpalette.error.mainになる
export default function ErrorFields() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <TextField
          error
          required
          label="Task title"
          defaultValue=""
          helperText="Enter a title."
          sx={{ width: 220 }}
        />
        <TextField
          error
          variant="filled"
          label="Due date"
          defaultValue="2026-13-01"
          helperText="Use a valid date."
          sx={{ width: 220 }}
        />
        <TextField
          error
          variant="standard"
          label="Estimate"
          defaultValue="-2"
          helperText="Must be 0 or more."
          sx={{ width: 220 }}
        />
      </Stack>
      <FormControl error>
        <FormControlLabel required control={<Checkbox />} label="I have reviewed the task" />
        <FormHelperText>Check this box to continue.</FormHelperText>
      </FormControl>
      <Stepper activeStep={1}>
        <Step completed>
          <StepLabel>Draft</StepLabel>
        </Step>
        <Step>
          <StepLabel error>Review</StepLabel>
        </Step>
        <Step>
          <StepLabel>Done</StepLabel>
        </Step>
      </Stepper>
    </Stack>
  );
}
```

v9.6.0で、`color`のpropと関係なく`palette.error.main`を読む部品は次のとおりです。どれも、エラーの状態（`Mui-error`のクラスが付いたとき）だけこの色になります。

| 部品 | エラーのときにこの色になるところ |
| --- | --- |
| OutlinedInput（`variant="outlined"`のTextField） | 枠の線 |
| FilledInput（`variant="filled"`のTextField） | 下線（ふだんの細い線と、フォーカス中の太い線の両方） |
| Input（`variant="standard"`のTextField） | 下線（ふだんの細い線と、フォーカス中の太い線の両方） |
| FormLabel（TextFieldのラベル） | ラベルの文字と、必須の印（`*`） |
| FormHelperText（TextFieldの`helperText`） | 補足の文字 |
| FormControlLabel | 必須の印（`*`）。ラベルの文字は変わりません |
| StepLabel | ラベルの文字 |
| StepIcon | アイコン。`error`のときは番号の丸ではなく、警告の三角のアイコンになります |

TextFieldの`error`は、中のFormControlを通して、入力欄、ラベル、補足の文字に同じ状態を伝えます。FormControlLabelには`error`のpropが無いので、上の見本のように`<FormControl error>`で囲みます。

必須の印（`*`）は、ふだんはラベルと同じ色で、エラーのときだけ`palette.error.main`になります。印の色を常に赤くしたいときは、テーマの`components.MuiFormLabel.styleOverrides.asterisk`で指定します。

```ts
const theme = createTheme({
  components: {
    MuiFormLabel: {
      styleOverrides: {
        asterisk: ({ theme }) => ({ color: (theme.vars || theme).palette.error.main }),
      },
    },
  },
});
```

### `color`のpropで出るところ

`color="error"`を指定した部品と、`severity="error"`のAlertにも出ます。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x6">The task could not be saved (standard).</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x6">The task could not be saved (outlined).</div></div><div class="x8" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x6">The task could not be saved (filled).</div></div><div class="x9"><span class="x0" role="button" style="text-align: center;"><span class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span>Delete</span><span class="x1" role="button" style="text-align: center;">Discard</span><div class="xc"><span class="xd">Overdue</span></div><span class="xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="xg" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">3</span></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-error-light:#ef5350;--mui-palette-error-dark:#c62828;--mui-palette-error-contrastText:#fff;--mui-palette-error-mainChannel:211 47 47;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Alert-errorColor:rgb(95,33,32);--mui-palette-Alert-errorFilledBg:var(--mui-palette-error-main,#d32f2f);--mui-palette-Alert-errorFilledColor:#fff;--mui-palette-Alert-errorStandardBg:rgb(253,237,237);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#d32f2f);color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-error-light:#e57373;--mui-palette-error-dark:#d32f2f;--mui-palette-error-contrastText:#fff;--mui-palette-error-mainChannel:244 67 54;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Alert-errorColor:rgb(244,199,199);--mui-palette-Alert-errorFilledBg:var(--mui-palette-error-dark,#d32f2f);--mui-palette-Alert-errorFilledColor:#fff;--mui-palette-Alert-errorStandardBg:rgb(22,11,11);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#f44336);--mui-overlays-0:none;color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--mui-palette-error-main);--variant-outlinedBorder:rgba(var(--mui-palette-error-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-error-contrastText);--variant-containedBg:var(--mui-palette-error-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x9,.xg{display:flex}.x2{flex-direction:column;width:100%;max-width:520px}.x9,.xg{flex-direction:row}.x9{gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.xg{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:var(--mui-palette-error-main);color:var(--mui-palette-error-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x3,.x7,.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x3,.x7{color:var(--mui-palette-Alert-errorColor)}.x3{background-color:var(--mui-palette-Alert-errorStandardBg)}.x7{border:1px solid var(--mui-palette-error-light)}.x8{font-weight:500;color:var(--mui-palette-Alert-errorFilledColor);background-color:var(--mui-palette-Alert-errorFilledBg)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5,.xb,.xf{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x5{font-size:inherit}.xb,.xf{font-size:1.5rem}.xf{color:var(--mui-palette-action-active)}.x6{padding:8px 0;min-width:0;overflow:auto}.xa{display:inherit;align-items:center;margin-right:8px;margin-left:-4px}.xc{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-error-main);color:var(--mui-palette-error-contrastText)}.xd{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xe{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x3 .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}.xa::before{content:"\200b";width:0;overflow:hidden}.xa>*:nth-of-type(1){font-size:20px}@media (forced-colors: active){.xg{border:1px solid ButtonBorder}}</style>
```

```tsx:ErrorColorProp.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import MailIcon from '@mui/icons-material/Mail';
import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function ErrorColorProp() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="error" variant={variant}>
          The task could not be saved ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="error" startIcon={<DeleteIcon />}>
          Delete
        </Button>
        <Button variant="outlined" color="error">
          Discard
        </Button>
        <Chip label="Overdue" color="error" />
        <Badge badgeContent={3} color="error">
          <MailIcon color="action" />
        </Badge>
      </Stack>
    </Stack>
  );
}
```

`color`のpropで`error`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、Typographyです。PaginationとTabsでは選べません。

## `palette.error.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#d32f2f`（`red[700]`）、ダークが`#f44336`（`red[500]`）です。

上の表のエラーの状態の色のほかに、次のところに出ます。

- `variant="contained"`で`color="error"`のButton、`color="error"`のChip、Badge、Fabの地の色
- `severity="error"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="error"`のAlertの地の色（ライトのとき）

## `palette.error.light`

`main`より明るい色です。既定値は、ライトが`#ef5350`（`red[400]`）、ダークが`#e57373`（`red[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="error"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線は、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(95, 33, 32)`）、ダークでは60%明るくした色（`rgb(244, 199, 199)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(253, 237, 237)`）、ダークでは90%暗くした色（`rgb(22, 11, 11)`）です

## `palette.error.dark`

`main`より暗い色です。既定値は、ライトが`#c62828`（`red[800]`）、ダークが`#d32f2f`（`red[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="error"`のButtonと、`color="error"`のFabに、ポインターを乗せたときの地
- ダークのときの、`variant="filled"`で`severity="error"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

## `palette.error.contrastText`

`main`の上に置く文字の色です。既定値は、ライトとダークのどちらも`#fff`です。

`color="error"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコン、`variant="filled"`のAlertの文字が、この色です。

渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ほかの色はダークで`main`が明るい段になり、文字が黒に変わりますが、`error`のダークの`main`（`#f44336`）は白との比が約3.7で、`3`を上回ります。そのため、`palette.error.contrastText`はダークでも白です。`contrastThreshold: 4.5`にしても、ライトの`#d32f2f`は白との比が約5.0なので白のままです。

## 変え方

`createTheme()`の`palette.error`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色になります。入力欄の枠、ラベル、補足の文字、Alertの色が、まとめて変わります。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><label class="Mui-error x3" data-shrink="false" for="_r_2_" id="_r_2_-label">Task title</label><div class="Mui-error MuiInputBase-formControl x4"><span aria-invalid="true" aria-describedby="_r_2_-helper-text" id="_r_2_" class="x5" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x6"><legend class="x7"><span>Task title</span></legend></fieldset></div><p class="Mui-error x8" id="_r_2_-helper-text">Enter a title.</p></div><div class="x9" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="xc">The task could not be saved.</div></div><div class="xd"><span class="x0" role="button" style="text-align: center;">Delete</span><div class="xe">light: rgb(194, 81, 75) / dark: rgb(125, 26, 21)</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:#fff;--variant-containedBg:#b3261e;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.xd{display:flex}.x1{flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);max-width:520px}.xd{flex-direction:row;gap:16px;flex-wrap:wrap}.x2{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;max-width:280px}.x3,.x8{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x3{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x8{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x6{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x7{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x9{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(77,32,30);background-color:rgb(248,237,237)}.xa{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.xc{padding:8px 0;min-width:0;overflow:auto}.xe{align-self:center;font-size:14px;color:rgba(0,0,0,0.6)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:16px}.x3.Mui-error{color:#b3261e}.x4.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#b3261e}.x5::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit}.x7>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x8.Mui-error{color:#b3261e}.x9 .MuiAlert-icon{color:#b3261e}</style>
```

```tsx:CustomError.tsx
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// mainだけを渡す。入力欄の枠と補足の文字、Alertの色がまとめて変わる
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});

export default function CustomError() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', maxWidth: 520 }}>
        <TextField error label="Task title" defaultValue="" helperText="Enter a title." sx={{ maxWidth: 280 }} />
        <Alert severity="error">The task could not be saved.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" color="error">
            Delete
          </Button>
          <Box sx={{ alignSelf: 'center', fontSize: 14, color: 'text.secondary' }}>
            light: {theme.palette.error.light} / dark: {theme.palette.error.dark}
          </Box>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```

```ts
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});
```

この例では、`light`が`rgb(194, 81, 75)`、`dark`が`rgb(125, 26, 21)`、`contrastText`が`#fff`になります。

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`red`を渡すと`main`は`#f44336`になり、既定のライトの`#d32f2f`（`red[700]`）より明るくなります。

```ts
import { red } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    error: red, // mainはred[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { error: { main: '#b3261e' } } },
    dark: { palette: { error: { main: '#f2b8b5' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.error.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`211 47 47`です。`rgba(var(--mui-palette-error-mainChannel) / 0.08)`のように書くと、エラーの行に敷く薄い地の色になります。

### `palette.error.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`239 83 80`です。

### `palette.error.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`198 40 40`です。

### `palette.error.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.error`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

interface SimplePaletteColorOptions {
  light?: string;
  main: string;
  dark?: string;
  contrastText?: string;
}
```

---
title: "テーマのキー：palette.success"
---

`palette.success`は、操作が終わったことや、うまくいったことを示す色です。Alertの`severity`の既定値が`success`なので、`severity`を指定しないAlertはこの色で描かれます。この章では、`palette.success`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.success.main` | `#2e7d32` | `#66bb6a` | `--mui-palette-success-main` |
| `palette.success.light` | `#4caf50` | `#81c784` | `--mui-palette-success-light` |
| `palette.success.dark` | `#1b5e20` | `#388e3c` | `--mui-palette-success-dark` |
| `palette.success.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-success-contrastText` |
| `palette.success.mainChannel` | `46 125 50` | `102 187 106` | `--mui-palette-success-mainChannel` |
| `palette.success.lightChannel` | `76 175 80` | `129 199 132` | `--mui-palette-success-lightChannel` |
| `palette.success.darkChannel` | `27 94 32` | `56 142 60` | `--mui-palette-success-darkChannel` |
| `palette.success.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-success-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.success.main</code><div class="cell l"><span class="chip" style="background:#2e7d32"></span><span class="val">#2e7d32</span></div><div class="cell d"><span class="chip" style="background:#66bb6a"></span><span class="val">#66bb6a</span></div></div><div class="row"><code class="name">palette.success.light</code><div class="cell l"><span class="chip" style="background:#4caf50"></span><span class="val">#4caf50</span></div><div class="cell d"><span class="chip" style="background:#81c784"></span><span class="val">#81c784</span></div></div><div class="row"><code class="name">palette.success.dark</code><div class="cell l"><span class="chip" style="background:#1b5e20"></span><span class="val">#1b5e20</span></div><div class="cell d"><span class="chip" style="background:#388e3c"></span><span class="val">#388e3c</span></div></div><div class="row"><code class="name">palette.success.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

`palette.success`を、propを指定しなくても使う部品はAlertだけです。`Alert.js`は`severity = 'success'`を既定値にしているので、`<Alert>`とだけ書くと、緑の色とチェックのアイコン（`SuccessOutlined`）で描かれます。ほかの部品では、`color="success"`を指定したときだけこの色になります。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">The task was marked as done.</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">3 tasks were archived.</div></div><div class="x8" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">All tasks for today are done.</div></div><div class="x9"><span class="x0" role="button" style="text-align: center;">Complete</span><span class="x1" role="button" style="text-align: center;">Reopen</span><div class="xa"><span class="xb">Done</span></div><span class="xc"><span class="Mui-checked xd"><input role="switch" aria-label="Show done tasks" class="MuiSwitch-input xe" type="checkbox" checked="" style=""><span class="xf"></span></span><span class="MuiSwitch-track xg"></span></span></div><span class="xh" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Completed tasks"><span class="xi" style="transform: translateX(0%);"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-success-main:#2e7d32;--mui-palette-success-light:#4caf50;--mui-palette-success-dark:#1b5e20;--mui-palette-success-contrastText:#fff;--mui-palette-success-mainChannel:46 125 50;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);--mui-palette-LinearProgress-successBg:rgb(175,205,177);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-success-main:#66bb6a;--mui-palette-success-light:#81c784;--mui-palette-success-dark:#388e3c;--mui-palette-success-contrastText:rgba(0,0,0,0.87);--mui-palette-success-mainChannel:102 187 106;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-dark,#388e3c);--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-palette-LinearProgress-successBg:rgb(51,93,53);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;--mui-overlays-0:none;color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--mui-palette-success-main);--variant-outlinedBorder:rgba(var(--mui-palette-success-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-success-contrastText);--variant-containedBg:var(--mui-palette-success-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x9{display:flex}.x2{flex-direction:column;width:100%;max-width:520px}.x9{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.x3,.x7,.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x3,.x7{color:var(--mui-palette-Alert-successColor)}.x3{background-color:var(--mui-palette-Alert-successStandardBg)}.x7{border:1px solid var(--mui-palette-success-light)}.x8{font-weight:500;color:var(--mui-palette-Alert-successFilledColor);background-color:var(--mui-palette-Alert-successFilledBg)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x6{padding:8px 0;min-width:0;overflow:auto}.xa{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText)}.xb{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xc,.xd{display:inline-flex}.xc{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xd{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xe{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xf{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xg{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xh{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-successBg)}.xi{width:100%;position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-success-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x3 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.xd.Mui-checked{transform:translateX(20px)}.xd.Mui-checked+.MuiSwitch-track{opacity:0.5}.xd .MuiSwitch-input{left:-100%;width:300%}.xd.Mui-checked{color:var(--mui-palette-success-main)}.xd.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-success-main)}@media (forced-colors: active){.xg{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:WhereItShows.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* severityを指定しないAlertはsuccessになる */}
      <Alert>The task was marked as done.</Alert>
      <Alert variant="outlined">3 tasks were archived.</Alert>
      <Alert variant="filled">All tasks for today are done.</Alert>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="success">
          Complete
        </Button>
        <Button variant="outlined" color="success">
          Reopen
        </Button>
        <Chip label="Done" color="success" />
        <Switch defaultChecked color="success" slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
      </Stack>
      <LinearProgress variant="determinate" value={100} color="success" aria-label="Completed tasks" />
    </Stack>
  );
}
```

上の見本の3つのAlertには、どれも`severity`を書いていません。エラーや注意を出すつもりで`severity`を書き忘れると、緑の知らせとして表示されます。

`color`のpropで`success`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

## `palette.success.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#2e7d32`（`green[800]`）、ダークが`#66bb6a`（`green[400]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="success"`のButton、`color="success"`のChip、Badge、Fabの地の色
- `severity="success"`（既定）のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="success"`のAlertの地の色（ライトのとき）
- `color="success"`のSwitch、Checkbox、LinearProgress、CircularProgressの色

## `palette.success.light`

`main`より明るい色です。既定値は、ライトが`#4caf50`（`green[500]`）、ダークが`#81c784`（`green[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="success"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(30, 70, 32)`）、ダークでは60%明るくした色（`rgb(204, 232, 205)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(237, 247, 237)`）、ダークでは90%暗くした色（`rgb(12, 19, 13)`）です

## `palette.success.dark`

`main`より暗い色です。既定値は、ライトが`#1b5e20`（`green[900]`）、ダークが`#388e3c`（`green[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="success"`のButtonと、`color="success"`のFabに、ポインターを乗せたときの地
- `color="success"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="success"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

ダークの`filled`のAlertの文字の色は、CSSテーマ変数を使うかどうかで変わります。CSSテーマ変数を使うときは`dark`（`#388e3c`）から計算して`#fff`、使わないときは`main`（`#66bb6a`）から計算して`rgba(0, 0, 0, 0.87)`です。地はどちらも`#388e3c`です。

## `palette.success.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="success"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#2e7d32`と白の比は約5.1なので、`contrastThreshold: 4.5`にしても白のままです。ダークの`#66bb6a`と白の比は約2.4なので、黒の文字になります。

既定のライトの`main`は`green[800]`です。色の段の中央の`green[500]`（`#4caf50`）を`main`にすると、白との比が約2.8で`3`に届かず、`contrastText`は黒になります。

## 変え方

`createTheme()`の`palette.success`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">The task was marked as done.</div></div><div class="x7"><span class="x0" role="button" style="text-align: center;">Complete</span><span class="x1" role="button" style="text-align: center;">Reopen</span></div><div class="x8"><div class="x9">light: rgb(51, 147, 136)</div><div class="xa">main: #00796b</div><div class="xb">dark: rgb(0, 84, 74)</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#00796b;--variant-outlinedBorder:rgba(0,121,107,0.5);--variant-containedColor:#fff;--variant-containedBg:#00796b;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x7,.x8{display:flex}.x2{flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);max-width:520px}.x7,.x8{flex-direction:row}.x7{gap:16px;flex-wrap:wrap;align-items:center}.x8{gap:8px;flex-wrap:wrap}.x3{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(20,58,54);background-color:rgb(234,244,243)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x6{padding:8px 0;min-width:0;overflow:auto}.x9,.xa,.xb{padding:8px 16px;border-radius:4px;font-size:0.875rem;color:#fff}.x9{background-color:rgb(51,147,136)}.xa{background-color:#00796b}.xb{background-color:rgb(0,84,74)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:16px}.x3 .MuiAlert-icon{color:#00796b}</style>
```

:::details CustomSuccess.tsx（コード、60行）
```tsx:CustomSuccess.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// mainだけを渡す。light・dark・contrastTextはmainから計算される
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;
type Shade = (typeof SHADES)[number];

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// successの色を地にした見本。どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.body2.fontSize,
  color: (theme.vars ?? theme).palette.success.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.success[shade] },
  })),
}));

export default function CustomSuccess() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2} sx={{ maxWidth: 520 }}>
        <Alert>The task was marked as done.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="success">
            Complete
          </Button>
          <Button variant="outlined" color="success">
            Reopen
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <ShadeSwatch key={shade} shade={shade}>
              {shade}: {theme.palette.success[shade]}
            </ShadeSwatch>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

```ts
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});
```

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`green`を渡すと`main`は`#4caf50`になり、上のとおり`contrastText`は黒になります。

```ts
import { green } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    success: green, // mainはgreen[500]、contrastTextはrgba(0, 0, 0, 0.87)
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { success: { main: '#00796b' } } },
    dark: { palette: { success: { main: '#4db6ac' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.success.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`46 125 50`です。`rgba(var(--mui-palette-success-mainChannel) / 0.12)`のように書くと、完了したタスクの行に敷く薄い地の色になります。

### `palette.success.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`76 175 80`です。

### `palette.success.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`27 94 32`です。

### `palette.success.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.success`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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

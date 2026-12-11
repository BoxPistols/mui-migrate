---
title: "テーマのキー：palette.warning"
---

`palette.warning`は、取り消しにくい操作の前の注意や、期限が近いことなど、気付いてほしい状態を示す色です。主に`severity="warning"`のAlertと、`color="warning"`を指定した部品に出ます。この章では、`palette.warning`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.warning.main` | `#ed6c02` | `#ffa726` | `--mui-palette-warning-main` |
| `palette.warning.light` | `#ff9800` | `#ffb74d` | `--mui-palette-warning-light` |
| `palette.warning.dark` | `#e65100` | `#f57c00` | `--mui-palette-warning-dark` |
| `palette.warning.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-warning-contrastText` |
| `palette.warning.mainChannel` | `237 108 2` | `255 167 38` | `--mui-palette-warning-mainChannel` |
| `palette.warning.lightChannel` | `255 152 0` | `255 183 77` | `--mui-palette-warning-lightChannel` |
| `palette.warning.darkChannel` | `230 81 0` | `245 124 0` | `--mui-palette-warning-darkChannel` |
| `palette.warning.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-warning-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.warning.main</code><div class="cell l"><span class="chip" style="background:#ed6c02"></span><span class="val">#ed6c02</span></div><div class="cell d"><span class="chip" style="background:#ffa726"></span><span class="val">#ffa726</span></div></div><div class="row"><code class="name">palette.warning.light</code><div class="cell l"><span class="chip" style="background:#ff9800"></span><span class="val">#ff9800</span></div><div class="cell d"><span class="chip" style="background:#ffb74d"></span><span class="val">#ffb74d</span></div></div><div class="row"><code class="name">palette.warning.dark</code><div class="cell l"><span class="chip" style="background:#e65100"></span><span class="val">#e65100</span></div><div class="cell d"><span class="chip" style="background:#f57c00"></span><span class="val">#f57c00</span></div></div><div class="row"><code class="name">palette.warning.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

v9.6.0の部品のソースには、`color`や`severity`のpropと関係なく`palette.warning`を読む部品はありません。この色が出るのは、`severity="warning"`（または`color="warning"`）のAlertと、`color="warning"`を指定した部品です。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x6">This task is due tomorrow (standard).</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x6">This task is due tomorrow (outlined).</div></div><div class="x8" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x6">This task is due tomorrow (filled).</div></div><div class="x9"><span class="x0" role="button" style="text-align: center;">Postpone</span><span class="x1" role="button" style="text-align: center;">Reassign</span><div class="xa"><span class="xb">Due soon</span></div></div><span class="xc" role="progressbar" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100" aria-label="Time used"><span class="xd" style="transform: translateX(-15%);"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-warning-main:#ed6c02;--mui-palette-warning-light:#ff9800;--mui-palette-warning-dark:#e65100;--mui-palette-warning-contrastText:#fff;--mui-palette-warning-mainChannel:237 108 2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-main,#ed6c02);--mui-palette-Alert-warningFilledColor:#fff;--mui-palette-Alert-warningStandardBg:rgb(255,244,229);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);--mui-palette-LinearProgress-warningBg:rgb(248,199,158);color-scheme:light}[data-theme="dark"]{--mui-palette-warning-main:#ffa726;--mui-palette-warning-light:#ffb74d;--mui-palette-warning-dark:#f57c00;--mui-palette-warning-contrastText:rgba(0,0,0,0.87);--mui-palette-warning-mainChannel:255 167 38;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-dark,#f57c00);--mui-palette-Alert-warningFilledColor:rgba(0,0,0,0.87);--mui-palette-Alert-warningStandardBg:rgb(25,18,7);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-palette-LinearProgress-warningBg:rgb(127,83,19);--mui-overlays-0:none;color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--mui-palette-warning-main);--variant-outlinedBorder:rgba(var(--mui-palette-warning-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-warning-contrastText);--variant-containedBg:var(--mui-palette-warning-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x9{display:flex}.x2{flex-direction:column;width:100%;max-width:520px}.x9{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.x3,.x7,.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x3,.x7{color:var(--mui-palette-Alert-warningColor)}.x3{background-color:var(--mui-palette-Alert-warningStandardBg)}.x7{border:1px solid var(--mui-palette-warning-light)}.x8{font-weight:500;color:var(--mui-palette-Alert-warningFilledColor);background-color:var(--mui-palette-Alert-warningFilledBg)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x6{padding:8px 0;min-width:0;overflow:auto}.xa{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-warning-main);color:var(--mui-palette-warning-contrastText)}.xb{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xc{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-warningBg)}.xd{width:100%;position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-warning-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x3 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}</style>
```

```tsx:WhereItShows.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="warning" variant={variant}>
          This task is due tomorrow ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="warning">
          Postpone
        </Button>
        <Button variant="outlined" color="warning">
          Reassign
        </Button>
        <Chip label="Due soon" color="warning" />
      </Stack>
      <LinearProgress variant="determinate" value={85} color="warning" aria-label="Time used" />
    </Stack>
  );
}
```

Alertは、`severity`で色とアイコンを決めます。`severity="warning"`では、警告の三角のアイコン（`ReportProblemOutlined`）が付きます。`color="warning"`を指定すると、アイコンは`severity`のまま、色だけが`palette.warning`になります。

`color`のpropで`warning`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

## `palette.warning.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#ed6c02`、ダークが`#ffa726`（`orange[400]`）です。

ライトの`#ed6c02`は、`orange`の色の段のどれとも一致しません。`createPalette.js`のコメントには、`orange[800]`（`#ef6c00`）に最も近く、白との比が3:1を満たす色とあります。ほかの5つの色のライトの`main`は、どれも色の段の値です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="warning"`のButton、`color="warning"`のChip、Badge、Fabの地の色
- `severity="warning"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="warning"`のAlertの地の色（ライトのとき）
- `color="warning"`のLinearProgressのバーと、CheckboxやSwitchの色

## `palette.warning.light`

`main`より明るい色です。既定値は、ライトが`#ff9800`（`orange[500]`）、ダークが`#ffb74d`（`orange[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="warning"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(102, 60, 0)`）、ダークでは60%明るくした色（`rgb(255, 226, 183)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(255, 244, 229)`）、ダークでは90%暗くした色（`rgb(25, 18, 7)`）です

## `palette.warning.dark`

`main`より暗い色です。既定値は、ライトが`#e65100`（`orange[900]`）、ダークが`#f57c00`（`orange[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="warning"`のButtonと、`color="warning"`のFabに、ポインターを乗せたときの地
- `color="warning"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="warning"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

## `palette.warning.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="warning"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。

`variant="filled"`のAlertの文字は、`contrastText`を読みません。CSSテーマ変数を使わないときは`main`から同じ決め方で計算し、使うときは`palette.Alert.warningFilledColor`を読みます。既定値では`contrastText`と同じ色になりますが、`contrastText`を渡してもAlertの文字は変わりません。

渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#ed6c02`と白の比は約3.1で、`3`をわずかに上回るので白になります。ダークの`#ffa726`と白の比は約1.9なので、黒の文字になります。

白との比が約3.1なのは、14pxの文字には足りない値です（WCAG 2.1の通常の文字の基準は4.5）。`contrastThreshold: 4.5`にすると、ライトの`palette.warning.contrastText`は`rgba(0, 0, 0, 0.87)`に変わります。このとき、地に重ねた`rgba(0, 0, 0, 0.87)`の文字との比は約6.0です。同じ指定で、`info`の文字も黒に変わりますが、`error`、`success`、`secondary`は白のままです。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><p class="x4">contrastThreshold: 3</p><div class="x5"><span class="x0" role="button" style="text-align: center;">Postpone</span><div class="x6"><span class="x7">Due soon</span></div></div><p class="x8">contrastText: #fff</p></div><div class="x3"><p class="x4">contrastThreshold: 4.5</p><div class="x5"><span class="x1" role="button" style="text-align: center;">Postpone</span><div class="x9"><span class="x7">Due soon</span></div></div><p class="x8">contrastText: rgba(0, 0, 0, 0.87)</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:#fff;--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{--variant-containedColor:rgba(0,0,0,0.87);--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x5,.x3{display:flex}.x2,.x5{flex-direction:row}.x2{gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x5{gap:8px;flex-wrap:wrap;align-items:center}.x3{flex-direction:column;width:240px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4,.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8{color:rgba(0,0,0,0.6)}.x6,.x9{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#ed6c02}.x6{color:#fff}.x9{color:rgba(0,0,0,0.87)}.x7{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:8px}</style>
```

:::details ContrastThreshold.tsx（コード、50行）
```tsx:ContrastThreshold.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// warning.main（#ed6c02）と白の比は約3.1。しきい値を4.5にすると、文字の色が黒に変わる
const THEMES = [
  { label: 'contrastThreshold: 3', theme: createTheme() },
  { label: 'contrastThreshold: 4.5', theme: createTheme({ palette: { contrastThreshold: 4.5 } }) },
];

// 2つのテーマを同じ幅で並べる
const SURFACE_WIDTH = 240;

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  width: SURFACE_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

export default function ContrastThreshold() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <Typography variant="body2">{label}</Typography>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color="warning">
                Postpone
              </Button>
              <Chip label="Due soon" color="warning" />
            </ControlRow>
            <Typography variant="body2" color="textSecondary">
              contrastText: {theme.palette.warning.contrastText}
            </Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

```ts
const theme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});
```

`contrastThreshold`はすべての色の`contrastText`の計算に効きます。`warning`だけ文字を黒にしたいときは、`contrastText`を直接渡します。

```ts
const theme = createTheme({
  palette: {
    warning: { main: '#ed6c02', contrastText: 'rgba(0, 0, 0, 0.87)' },
  },
});
```

## 変え方

`createTheme()`の`palette.warning`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

```ts
const theme = createTheme({
  palette: {
    warning: { main: '#f9a825' },
  },
});
```

この例では、`light`が`rgb(250, 185, 80)`、`dark`が`rgb(174, 117, 25)`、`contrastText`が`rgba(0, 0, 0, 0.87)`になります。黄色に近い明るい色は白との比が小さいので、文字は黒になります。

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`orange`を渡すと`main`は`#ff9800`になり、白との比が約2.2なので、`contrastText`は黒になります。

```ts
import { orange } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    warning: orange, // mainはorange[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { warning: { main: '#b45309' } } },
    dark: { palette: { warning: { main: '#fbbf24' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.warning.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`237 108 2`です。`rgba(var(--mui-palette-warning-mainChannel) / 0.12)`のように書くと、期限が近いタスクの行に敷く薄い地の色になります。

### `palette.warning.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`255 152 0`です。

### `palette.warning.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`230 81 0`です。

### `palette.warning.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.warning`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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

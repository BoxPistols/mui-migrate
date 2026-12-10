---
title: "テーマのキー：palette.commonとpalette.grey"
---

`palette.common`は黒と白、`palette.grey`は灰色の14段の色です。どちらもライトとダークで値が変わらない、色の材料です。部品は、ライトとダークで別の段を選んで使います。この章では、この2つの下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.common.black` | `#000` | ライトと同じ | `--mui-palette-common-black` |
| `palette.common.white` | `#fff` | ライトと同じ | `--mui-palette-common-white` |
| `palette.common.background` | `#fff` | `#000` | `--mui-palette-common-background` |
| `palette.common.onBackground` | `#000` | `#fff` | `--mui-palette-common-onBackground` |
| `palette.common.backgroundChannel` | `255 255 255` | `0 0 0` | `--mui-palette-common-backgroundChannel` |
| `palette.common.onBackgroundChannel` | `0 0 0` | `255 255 255` | `--mui-palette-common-onBackgroundChannel` |
| `palette.grey.50` | `#fafafa` | ライトと同じ | `--mui-palette-grey-50` |
| `palette.grey.100` | `#f5f5f5` | ライトと同じ | `--mui-palette-grey-100` |
| `palette.grey.200` | `#eeeeee` | ライトと同じ | `--mui-palette-grey-200` |
| `palette.grey.300` | `#e0e0e0` | ライトと同じ | `--mui-palette-grey-300` |
| `palette.grey.400` | `#bdbdbd` | ライトと同じ | `--mui-palette-grey-400` |
| `palette.grey.500` | `#9e9e9e` | ライトと同じ | `--mui-palette-grey-500` |
| `palette.grey.600` | `#757575` | ライトと同じ | `--mui-palette-grey-600` |
| `palette.grey.700` | `#616161` | ライトと同じ | `--mui-palette-grey-700` |
| `palette.grey.800` | `#424242` | ライトと同じ | `--mui-palette-grey-800` |
| `palette.grey.900` | `#212121` | ライトと同じ | `--mui-palette-grey-900` |
| `palette.grey.A100` | `#f5f5f5` | ライトと同じ | `--mui-palette-grey-A100` |
| `palette.grey.A200` | `#eeeeee` | ライトと同じ | `--mui-palette-grey-A200` |
| `palette.grey.A400` | `#bdbdbd` | ライトと同じ | `--mui-palette-grey-A400` |
| `palette.grey.A700` | `#616161` | ライトと同じ | `--mui-palette-grey-A700` |

`palette.common`の`background`、`onBackground`、`backgroundChannel`、`onBackgroundChannel`の4つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。この4つはライトとダークで値が変わります（表のダークの欄は、ライトの値を写したものです。ダークの値は、それぞれの見出しの下に書きます）。

## `palette.common.black`

黒です。既定値は、ライトとダークのどちらも`#000`です（`@mui/material/colors`の`common.black`）。

v9.6.0の部品では、ライトのときに次のところに使われます。

- Switchの線（`track`）。この色を`0.38`の濃さにして描きます
- `color="default"`のChipの中のAvatarの文字

## `palette.common.white`

白です。既定値は、ライトとダークのどちらも`#fff`です。

v9.6.0の部品では、次のところに使われます。

- Tooltipの文字
- Sliderの値のラベル（`valueLabelDisplay`）の文字
- ImageListItemBarの文字
- 印刷するときの、CssBaselineの`body`の地
- ライトのときの、選択していないSwitchのつまみ
- ダークのときの、Switchの線と、`color="default"`のChipの中のAvatarの文字

## `palette.common.background`

CSSテーマ変数を有効にしたときに作られる、配色ごとの地の色です。既定値は、ライトが`#fff`、ダークが`#000`です。v9.6.0の部品のソースには、このキーを直接参照するところはありません。

## `palette.common.onBackground`

`common.background`の上に置く色です。既定値は、ライトが`#000`、ダークが`#fff`です。

CSSテーマ変数を使うとき、配色によって黒と白を切り替える線は、この色から作ります。

- OutlinedInputの枠と、`variant="outlined"`のPaginationの枠。この色を`0.23`の濃さにした色です
- `variant="text"`のButtonGroupの区切りの線。この色を`0.23`の濃さにした色です
- InputとFilledInputの下線。この色を、ライトでは`0.42`、ダークでは`0.7`の濃さにした色です
- Switchの線

CSSテーマ変数を使わないときは、同じところに、`palette.mode`で選んだ`common.black`か`common.white`、または部品に書かれた`rgba(0, 0, 0, 0.23)`のような値が使われます。

## `palette.common.backgroundChannel`

`common.background`の赤・緑・青の値です。既定値は、ライトが`255 255 255`、ダークが`0 0 0`です。

## `palette.common.onBackgroundChannel`

`common.onBackground`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。上の`onBackground`の線は、どれも`theme.alpha()`で濃さを掛けて作るので、このキーを通して`rgba(var(--mui-palette-common-onBackgroundChannel, 0 0 0) / 0.23)`のような値になります。

## `palette.grey`の14段

`palette.grey`は`@mui/material/colors`の`grey`と同じ値で、`50`から`900`までの10段と、`A100`、`A200`、`A400`、`A700`の4段があります。`A`の付いた4段は、同じ値の段がほかにあります（`A100`は`100`、`A200`は`200`、`A400`は`400`、`A700`は`700`と同じ）。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.grey.50</code><div class="cell l"><span class="chip" style="background:#fafafa"></span><span class="val">#fafafa</span></div><div class="cell d"><span class="chip" style="background:#fafafa"></span><span class="val">#fafafa</span></div></div><div class="row"><code class="name">palette.grey.100</code><div class="cell l"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div><div class="cell d"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div></div><div class="row"><code class="name">palette.grey.200</code><div class="cell l"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div><div class="cell d"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div></div><div class="row"><code class="name">palette.grey.300</code><div class="cell l"><span class="chip" style="background:#e0e0e0"></span><span class="val">#e0e0e0</span></div><div class="cell d"><span class="chip" style="background:#e0e0e0"></span><span class="val">#e0e0e0</span></div></div><div class="row"><code class="name">palette.grey.400</code><div class="cell l"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div><div class="cell d"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div></div><div class="row"><code class="name">palette.grey.500</code><div class="cell l"><span class="chip" style="background:#9e9e9e"></span><span class="val">#9e9e9e</span></div><div class="cell d"><span class="chip" style="background:#9e9e9e"></span><span class="val">#9e9e9e</span></div></div><div class="row"><code class="name">palette.grey.600</code><div class="cell l"><span class="chip" style="background:#757575"></span><span class="val">#757575</span></div><div class="cell d"><span class="chip" style="background:#757575"></span><span class="val">#757575</span></div></div><div class="row"><code class="name">palette.grey.700</code><div class="cell l"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div><div class="cell d"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div></div><div class="row"><code class="name">palette.grey.800</code><div class="cell l"><span class="chip" style="background:#424242"></span><span class="val">#424242</span></div><div class="cell d"><span class="chip" style="background:#424242"></span><span class="val">#424242</span></div></div><div class="row"><code class="name">palette.grey.900</code><div class="cell l"><span class="chip" style="background:#212121"></span><span class="val">#212121</span></div><div class="cell d"><span class="chip" style="background:#212121"></span><span class="val">#212121</span></div></div><div class="row"><code class="name">palette.grey.A100</code><div class="cell l"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div><div class="cell d"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div></div><div class="row"><code class="name">palette.grey.A200</code><div class="cell l"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div><div class="cell d"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div></div><div class="row"><code class="name">palette.grey.A400</code><div class="cell l"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div><div class="cell d"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div></div><div class="row"><code class="name">palette.grey.A700</code><div class="cell l"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div><div class="cell d"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

`sx`では、`bgcolor: 'grey.100'`や`color: 'grey.700'`のように書けます。

## どの段がどこに出るか

部品は、灰色を使うところで、ライトとダークで別の段を選びます。次の表は、v9.6.0の部品のソースで確かめた使われ方です。CSSテーマ変数を使うときは、同じ段が`palette.AppBar.defaultBg`のような部品ごとのキーに入ります。

| 部品のところ | ライト | ダーク |
| --- | --- | --- |
| `color="default"`のAppBarの地 | `grey.100` | `grey.900` |
| `color="default"`のAvatarの地（画像も文字も無いとき） | `grey.400` | `grey.600` |
| `variant="contained"`で`color="inherit"`のButtonの地 | `grey.300` | `grey.800` |
| 同じButtonにポインターを乗せたときの地 | `grey.A100` | `grey.700` |
| `color="default"`のFabの地 | `grey.300` | `grey.300` |
| 同じFabにポインターを乗せたときの地 | `grey.A100` | `grey.A100` |
| `variant="contained"`のButtonGroupの区切りの線 | `grey.400` | `grey.400` |
| `variant="outlined"`のChipの枠 | `grey.400` | `grey.700` |
| `icon`を付けたChipのアイコン（アイコンの色を指定しないとき） | `grey.700` | `grey.300` |
| Breadcrumbsの省略の印（`maxItems`で畳んだところ）の地と文字 | `grey.100`と`grey.700` | `grey.700`と`grey.100` |
| 同じ印にポインターを乗せたときとフォーカスしたときの地 | `grey.200` | `grey.600` |
| StepConnectorの線とStepContentの左の線 | `grey.400` | `grey.600` |
| 選択していないSwitchのつまみ | `common.white` | `grey.300` |
| `disabled`のSwitchのつまみ | `grey.100` | `grey.600` |
| `disabled`のSlider | `grey.400` | `grey.400` |
| Sliderの値のラベルの地 | `grey.600` | `grey.600` |
| Tooltipの地（`0.92`の濃さ）と矢印（`0.9`の濃さ） | `grey.700` | `grey.700` |

`grey.50`、`grey.500`、`grey.A200`、`grey.A400`、`grey.A700`の5段は、v9.6.0の部品のソースでは使われていません。

次の見本は、表の部品を既定のテーマで描いたものです。

```html-embed
<div class="mui-demo"><div class="x3"><header class="x0" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x4"><h6 class="x5">Tasks</h6></div></header><div class="x6"><span class="x7" aria-label="Add task" role="button" style="text-align: center;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><span class="x1" role="button" style="text-align: center;">Archive</span><div class="x9"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg></div><div class="xb"><svg class="MuiChip-icon x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12z"></path></svg><span class="xc">Backlog</span></div><div role="group" class="xd" aria-label="Sort"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x2" role="button" style="text-align: center;">Name</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x2" role="button" style="text-align: center;">Date</span></div></div><nav class="xe" aria-label="Location"><ol class="xf"><li><a class="xg">Home</a></li><li aria-hidden="true" class="xh">/</li><li><span class="xi" aria-label="Show path" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="xj" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg></span></li><li aria-hidden="true" class="xh">/</li><li><p class="xk">Release notes</p></li></ol></nav><ol class="xl"><li class="Mui-completed xm"><span class="MuiStepLabel-alternativeLabel xn"><span class="Mui-completed MuiStepLabel-alternativeLabel xo"><svg class="Mui-completed xp" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="MuiStepLabel-alternativeLabel xq"><span class="Mui-completed MuiStepLabel-alternativeLabel xr">Draft</span></span></span></li><li class="xm"><div class="Mui-active xs"><span class="xt"></span></div><span class="MuiStepLabel-alternativeLabel xn"><span class="Mui-active MuiStepLabel-alternativeLabel xo"><svg class="Mui-active xp" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xu" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-alternativeLabel xq"><span class="Mui-active MuiStepLabel-alternativeLabel xr">Review</span></span></span></li><li class="xm"><div class="Mui-disabled xs"><span class="xt"></span></div><span class="Mui-disabled MuiStepLabel-alternativeLabel xn"><span class="Mui-disabled MuiStepLabel-alternativeLabel xo"><svg class="xp" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xu" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-alternativeLabel xq"><span class="Mui-disabled MuiStepLabel-alternativeLabel xr">Publish</span></span></span></li></ol><div class="x6"><span class="xv"><span class="xw"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xx" type="checkbox" style=""><span class="xy"></span></span><span class="MuiSwitch-track xz"></span></span><span class="xv"><span class="Mui-disabled Mui-disabled Mui-disabled xw"><input disabled="" role="switch" aria-label="Repeat weekly" class="MuiSwitch-input xx" type="checkbox" style=""><span class="xy"></span></span><span class="MuiSwitch-track xz"></span></span></div><span class="Mui-disabled x10"><span class="x11"></span><span class="x12" style="left: 0%; width: 30%;"></span><span data-index="0" class="Mui-disabled Mui-disabled x13" style="left: 30%;"></span></span><span class="x14"><span class="x11"></span><span class="x12" style="left: 0%; width: 60%;"></span><span data-index="0" class="x13" style="left: 60%;"><span class="MuiSlider-valueLabelOpen x15" aria-hidden="true"><span><span>60</span></span></span></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-800:#424242;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-AppBar-defaultBg:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Button-inheritContainedBg:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700,#616161);--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-800:#424242;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-AppBar-defaultBg:var(--mui-palette-grey-900,#212121);--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);--mui-palette-Button-inheritContainedBg:var(--mui-palette-grey-800,#424242);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;--mui-overlays-0:none;color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-AppBar-defaultBg);--AppBar-color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1{--variant-containedBg:var(--mui-palette-Button-inheritContainedBg);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);color:inherit}.x2{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3,.x6,.xf,.xh,.xl,.xn{display:flex}.x3{flex-direction:column;width:100%;max-width:560px}.x6{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.xf{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.xh{margin-left:8px;margin-right:8px}.xl{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;align-items:flex-start}.xn{align-items:center;flex-direction:column}.x4,.x9{position:relative;display:flex;align-items:center}.x4{padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:48px}.x9{justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x5,.xe,.xk,.xg{margin:0}.x5,.xe,.xk{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem}.x5{line-height:1.75;letter-spacing:0.00938em}.xe,.xk{line-height:1.5;letter-spacing:0.00938em}.xe{color:var(--mui-palette-text-secondary)}.xk{color:var(--mui-palette-text-primary)}.xg{font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.x7,.xi,.xw,.xd,.xv{display:inline-flex}.x7,.xi,.xw{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px}.xi{display:flex;margin-left:calc(var(--mui-spacing) * 0.5);margin-right:calc(var(--mui-spacing) * 0.5);background-color:var(--mui-palette-grey-100);color:var(--mui-palette-grey-700);border-radius:2px}.xw{padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xd{border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2)}.xv{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x8,.xa,.xj,.xp{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xa{width:75%;height:75%}.xj{width:24px;height:16px}.xp{display:block;color:var(--mui-palette-text-disabled)}.xb{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.xc{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.xm{flex:1;position:relative}.xo{flex-shrink:0;display:flex;padding-right:8px}.xq{width:100%;color:var(--mui-palette-text-secondary)}.xr{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.xs{flex:1 1 auto;position:absolute;top:12px;left:calc(-50% + 20px);right:calc(50% + 20px)}.xt,.x11,.x12{display:block}.xt{border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.x11,.x12{position:absolute;border-radius:inherit}.x11{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x12{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.xu{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xx,.x13{position:absolute}.xx{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x13{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.xy{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xz{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x10,.x14{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x14{margin-top:calc(3 * var(--mui-spacing))}.x15{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}:where([data-theme="dark"]) .x0{--AppBar-background:var(--mui-palette-AppBar-defaultBg);--AppBar-color:var(--mui-palette-text-primary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x4{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}.x7.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (forced-colors: active){.x9{box-sizing:border-box;border:1px solid ButtonBorder}}.xb.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.xb .MuiChip-icon{margin-left:5px;margin-right:-6px}.xb .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.xb .MuiChip-icon{margin-left:4px}.xd .MuiButtonGroup-grouped{min-width:40px}.xd .MuiButtonGroup-grouped{box-shadow:none}.xd .MuiButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.xd .MuiButtonGroup-lastButton{border-top-left-radius:0;border-bottom-left-radius:0}.xd .MuiButtonGroup-firstButton{border-right:1px solid var(--mui-palette-grey-400)}.xd .MuiButtonGroup-firstButton.Mui-disabled{border-right:1px solid var(--mui-palette-action-disabled)}.xd .MuiButtonGroup-firstButton{border-color:var(--mui-palette-primary-dark)}.x2.Mui-disabled{color:var(--mui-palette-action-disabled)}.x2.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}*:where([data-theme="dark"]) .xi{background-color:var(--mui-palette-grey-700);color:var(--mui-palette-grey-100)}.xo.MuiStepLabel-alternativeLabel{padding-right:0}.xp.Mui-completed,.xp.Mui-active{color:var(--mui-palette-primary-main)}.xq.MuiStepLabel-alternativeLabel{text-align:center}.xr.Mui-active,.xr.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.xr.MuiStepLabel-alternativeLabel{margin-top:16px}.xw.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.xw.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.xw .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.xz{box-sizing:border-box;border:1px solid ButtonBorder}}.x10.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.x10{padding:20px 0}}@media (forced-colors: active){.x11{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x13{border:1px solid ButtonBorder}}.x13::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x13::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.x13.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.x14.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.x14{padding:20px 0}}.x15::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.x15.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}</style>
```

```tsx:WhereItShows.tsx
import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Switch from '@mui/material/Switch';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

const STEPS = ['Draft', 'Review', 'Publish'];

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {/* color="default" のAppBarはgrey.100（ダークはgrey.900） */}
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar variant="dense">
          <Typography variant="subtitle1">Tasks</Typography>
        </Toolbar>
      </AppBar>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Fab size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Button variant="contained" color="inherit">
          Archive
        </Button>
        <Avatar />
        <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        <ButtonGroup variant="contained" aria-label="Sort">
          <Button>Name</Button>
          <Button>Date</Button>
        </ButtonGroup>
      </Stack>
      {/* maxItemsで畳むと、省略の印がgrey.100の地で出る */}
      <Breadcrumbs maxItems={2} aria-label="Location">
        <Link href="#home" underline="hover" color="inherit">
          Home
        </Link>
        <Link href="#projects" underline="hover" color="inherit">
          Projects
        </Link>
        <Link href="#docs" underline="hover" color="inherit">
          Docs
        </Link>
        <Typography color="textPrimary">Release notes</Typography>
      </Breadcrumbs>
      <Stepper activeStep={1} alternativeLabel>
        {STEPS.map((step) => (
          <Step key={step}>
            <StepLabel>{step}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Switch slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': 'Repeat weekly' } }} />
      </Stack>
      <Slider defaultValue={30} disabled aria-label="Progress (locked)" />
      {/* 値のラベルの地はgrey.600。見本は動かないので、いつも出す */}
      <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" sx={{ mt: 3 }} />
    </Stack>
  );
}
```

## `palette.grey.50`

最も明るい灰色です。既定値は`#fafafa`です。部品では使われていません。

## `palette.grey.100`

既定値は`#f5f5f5`です。ライトの`color="default"`のAppBarの地、ライトのBreadcrumbsの省略の印の地、ダークの同じ印の文字、ライトの`disabled`のSwitchのつまみに使われます。

AppBarの文字の色は、CSSテーマ変数を使わないとき`palette.getContrastText(grey[100])`で決まります。この段を暗い色に変えると、文字は白になります。

## `palette.grey.200`

既定値は`#eeeeee`です。ライトのBreadcrumbsの省略の印に、ポインターを乗せたときとフォーカスしたときの地に使われます。押したときの地は、この色を`0.12`のぶん暗くした色です。

## `palette.grey.300`

既定値は`#e0e0e0`です。`color="default"`のFabの地、ライトの`variant="contained"`で`color="inherit"`のButtonの地、ダークの選択していないSwitchのつまみ、ダークのChipのアイコンに使われます。

`color="default"`のFabの文字は、CSSテーマ変数を使わないとき`palette.getContrastText(grey[300])`で決まり、使うときは`grey.900`です。

## `palette.grey.400`

既定値は`#bdbdbd`です。ライトの`color="default"`のAvatarの地、ライトの`variant="outlined"`のChipの枠、`variant="contained"`のButtonGroupの区切りの線、`disabled`のSlider、ライトのStepConnectorとStepContentの線に使われます。

## `palette.grey.500`

既定値は`#9e9e9e`です。部品では使われていません。

## `palette.grey.600`

既定値は`#757575`です。Sliderの値のラベルの地、ダークの`color="default"`のAvatarの地、ダークのStepConnectorとStepContentの線、ダークの`disabled`のSwitchのつまみ、ダークのBreadcrumbsの省略の印にポインターを乗せたときの地に使われます。

## `palette.grey.700`

既定値は`#616161`です。Tooltipの地と矢印に使われます。地はこの色を`0.92`、矢印は`0.9`の濃さにした色です。ほかに、ライトのChipのアイコン、ダークの`variant="outlined"`のChipの枠、ライトのBreadcrumbsの省略の印の文字、ダークの同じ印の地、ダークの`color="inherit"`のButton（`contained`）にポインターを乗せたときの地に使われます。

## `palette.grey.800`

既定値は`#424242`です。ダークの`variant="contained"`で`color="inherit"`のButtonの地に使われます。

## `palette.grey.900`

最も暗い灰色です。既定値は`#212121`です。ダークの`color="default"`のAppBarの地に使われます。CSSテーマ変数を使うときは、`color="default"`のFabの文字にも使われます。

## `palette.grey.A100`

既定値は`#f5f5f5`です。`color="default"`のFabと、ライトの`variant="contained"`で`color="inherit"`のButtonに、ポインターを乗せたときの地に使われます。

## `palette.grey.A200`

既定値は`#eeeeee`です。部品では使われていません。

## `palette.grey.A400`

既定値は`#bdbdbd`です。部品では使われていません。

## `palette.grey.A700`

既定値は`#616161`です。部品では使われていません。

## 変え方

`createTheme()`の`palette.grey`に、変えたい段だけを渡します。渡さなかった段は既定値のままです。`palette.common`も同じで、`black`と`white`を渡せます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    grey: {
      100: '#f1f3f6',
      300: '#d9dee5',
      400: '#b4bcc8',
      600: '#6b7584',
      700: '#4a5565',
      A100: '#e7eaef',
    },
  },
});
```

次の見本は、上のテーマで、同じ部品を描いたものです。AppBar、Fab、Avatar、Chipの枠、Breadcrumbsの印、Sliderのラベルの色が、渡した段に変わります。

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: none;"><div class="x2"><h6 class="x3">Tasks</h6></div></header><div class="x4"><span class="x5" aria-label="Add task" role="button" style="text-align: center;"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><div class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg></div><div class="x9"><svg class="MuiChip-icon x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12z"></path></svg><span class="xa">Backlog</span></div></div><nav class="xb" aria-label="Location"><ol class="xc"><li><a class="xd">Home</a></li><li aria-hidden="true" class="xe">/</li><li><span class="xf" aria-label="Show path" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg></span></li><li aria-hidden="true" class="xe">/</li><li><p class="xh">Release notes</p></li></ol></nav><div class="xi"><span class="xj"><span class="xk"></span><span class="xl" style="left: 0%; width: 60%;"></span><span data-index="0" class="xn" style="left: 60%;"><span class="MuiSlider-valueLabelOpen xm" aria-hidden="true"><span><span>60</span></span></span></span></span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#f1f3f6;--AppBar-color:rgba(0,0,0,0.87);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4,.xc,.xe{display:flex}.x1{flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);width:100%;max-width:560px}.x4{flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.xc{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.xe{margin-left:8px;margin-right:8px}.x2,.x7{position:relative;display:flex;align-items:center}.x2{padding-left:16px;padding-right:16px;min-height:48px}.x7{justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:#fff;background-color:#b4bcc8}.x3,.xb,.xh,.xd{margin:0}.x3,.xb,.xh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem}.x3{line-height:1.75;letter-spacing:0.00938em}.xb,.xh{line-height:1.5;letter-spacing:0.00938em}.xb{color:rgba(0,0,0,0.6)}.xh{color:rgba(0,0,0,0.87)}.xd{font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.x5,.xf{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#d9dee5;width:40px;height:40px}.xf{display:flex;margin-left:calc(8px * 0.5);margin-right:calc(8px * 0.5);background-color:#f1f3f6;color:#4a5565;border-radius:2px}.x6,.x8,.xg{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{width:75%;height:75%}.xg{width:24px;height:16px}.x9{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid #b4bcc8}.xa{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.xi{padding-top:24px}.xj{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:#1976d2;height:4px;width:100%;padding:13px 0}.xk,.xl{display:block;position:absolute;border-radius:inherit}.xk{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.xl{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.xm{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:#6b7584;border-radius:2px;color:#fff;display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.xn{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:16px}@media (min-width:600px){.x2{padding-left:24px;padding-right:24px}}@media (forced-colors: active){.x7{box-sizing:border-box;border:1px solid ButtonBorder}}.x9 .MuiChip-icon{margin-left:5px;margin-right:-6px}.x9 .MuiChip-icon{color:#4a5565}.x9 .MuiChip-icon{margin-left:4px}@media (pointer: coarse){.xj{padding:20px 0}}@media (forced-colors: active){.xk{border:1px solid transparent;box-sizing:border-box}}.xm::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.xm.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}@media (forced-colors: active){.xn{border:1px solid ButtonBorder}}.xn::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}.xn::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx:CustomGrey.tsx
import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 部品が読む段だけを、青みのある灰色に置き換える
const theme = createTheme({
  palette: {
    grey: {
      100: '#f1f3f6',
      300: '#d9dee5',
      400: '#b4bcc8',
      600: '#6b7584',
      700: '#4a5565',
      A100: '#e7eaef',
    },
  },
});

export default function CustomGrey() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', width: '100%', maxWidth: 560 }}>
        <AppBar position="static" color="default" elevation={0}>
          <Toolbar variant="dense">
            <Typography variant="subtitle1">Tasks</Typography>
          </Toolbar>
        </AppBar>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Fab size="small" aria-label="Add task">
            <AddIcon />
          </Fab>
          <Avatar />
          <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        </Stack>
        <Breadcrumbs maxItems={2} aria-label="Location">
          <Link href="#home" underline="hover" color="inherit">
            Home
          </Link>
          <Link href="#projects" underline="hover" color="inherit">
            Projects
          </Link>
          <Typography color="textPrimary">Release notes</Typography>
        </Breadcrumbs>
        <Box sx={{ pt: 3 }}>
          <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" />
        </Box>
      </Stack>
    </ThemeProvider>
  );
}
```

`palette.grey`はライトとダークで同じ値を使います。ダークの部品はダーク用の段（`grey.900`など）を読むので、ダークの見た目を変えるときは、表のダークの欄の段を変えます。CSSテーマ変数を使うときは、`colorSchemes`の下に配色ごとの`grey`を書くこともできます。

:::message
`common.black`と`common.white`は、名前のとおり黒と白として使われます。文字や地の色の基準を変えたいときは、`palette.text`と`palette.background`を変えます。
:::

## 型

`palette.common`の型は`CommonColors`、`palette.grey`の型は`Color`です。`createTheme()`に渡すときは、それぞれ`Partial<CommonColors>`と`ColorPartial`（`Partial<Color>`）で、どのキーも省けます。CSSテーマ変数で増える4つのキーは、CSSテーマ変数のテーマの型（`PaletteCommonChannel`）にあります。

```ts
interface CommonColors {
  black: string;
  white: string;
}

interface Color {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  A100: string;
  A200: string;
  A400: string;
  A700: string;
}

interface PaletteCommonChannel {
  background: string;
  backgroundChannel: string;
  onBackground: string;
  onBackgroundChannel: string;
}
```

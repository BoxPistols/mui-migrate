---
title: "テーマのキー：palette.primary"
---

`palette.primary`は、画面の主な操作に使う色です。`color`を指定しないButtonやCheckboxは、この色で描かれます。この章では、`palette.primary`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.primary.main` | `#1976d2` | `#90caf9` | `--mui-palette-primary-main` |
| `palette.primary.light` | `#42a5f5` | `#e3f2fd` | `--mui-palette-primary-light` |
| `palette.primary.dark` | `#1565c0` | `#42a5f5` | `--mui-palette-primary-dark` |
| `palette.primary.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-primary-contrastText` |
| `palette.primary.mainChannel` | `25 118 210` | `144 202 249` | `--mui-palette-primary-mainChannel` |
| `palette.primary.lightChannel` | `66 165 245` | `227 242 253` | `--mui-palette-primary-lightChannel` |
| `palette.primary.darkChannel` | `21 101 192` | `66 165 245` | `--mui-palette-primary-darkChannel` |
| `palette.primary.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-primary-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.primary.main</code><div class="cell l"><span class="chip" style="background:#1976d2"></span><span class="val">#1976d2</span></div><div class="cell d"><span class="chip" style="background:#90caf9"></span><span class="val">#90caf9</span></div></div><div class="row"><code class="name">palette.primary.light</code><div class="cell l"><span class="chip" style="background:#42a5f5"></span><span class="val">#42a5f5</span></div><div class="cell d"><span class="chip" style="background:#e3f2fd"></span><span class="val">#e3f2fd</span></div></div><div class="row"><code class="name">palette.primary.dark</code><div class="cell l"><span class="chip" style="background:#1565c0"></span><span class="val">#1565c0</span></div><div class="cell d"><span class="chip" style="background:#42a5f5"></span><span class="val">#42a5f5</span></div></div><div class="row"><code class="name">palette.primary.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

次の見本は、`color`を指定していない部品と、`color="primary"`を指定した部品です。青いところが`palette.primary`の色です。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span><span class="x2" role="button" style="text-align: center;">Details</span><span class="x6" aria-label="Add task" role="button" style="text-align: center;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><div class="x8"><span class="x9">In progress</span></div><span class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="xc" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></div><div class="x5"><span class="Mui-checked xd"><input data-indeterminate="false" aria-label="Done" class="xe" type="checkbox" checked="" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="Mui-checked xf"><input aria-label="High priority" class="xe" type="radio" checked="" style=""><span class="xg"><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xj"><span class="Mui-checked xk"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xe" type="checkbox" checked="" style=""><span class="xl"></span></span><span class="MuiSwitch-track xm"></span></span><a class="x3">Open task</a></div><span class="xn"><span class="xo"></span><span class="xp" style="left: 0%; width: 40%;"></span><span data-index="0" class="xq" style="left: 40%;"></span></span><span class="xr" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Completed tasks"><span class="xs" style="transform: translateX(-40%);"></span></span><div class="xt"><div class="xu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="xv"><span class="Mui-selected xw" role="tab" aria-selected="true">All</span><span class="xw" role="tab" aria-selected="false">Mine</span><span class="xw" role="tab" aria-selected="false">Done</span></div><span class="xx" style="left: 0px; width: 90px;"></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.x0,.x1,.x2{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2{border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x3{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.xv,.x4,.x5,.xc{display:flex}.x4{flex-direction:column;width:100%;max-width:520px}.x5,.xc{flex-direction:row}.x5{gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.xc{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x6,.xw,.xd,.xf,.xk,.xj{display:inline-flex}.x6,.xw,.xd,.xf,.xk{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x6,.xw{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem}.x6{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.xw{line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.xd,.xf,.xk{padding:9px;border-radius:50%}.xd,.xf{color:var(--mui-palette-text-secondary)}.xk{position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xj{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x7,.xb,.xh,.xi{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xb{color:var(--mui-palette-action-active)}.xh{transform:scale(1)}.xi{left:0;position:absolute;transform:scale(0);transform:scale(1)}.x8{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.x9,.xt{overflow:hidden}.x9{text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xt{min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.xa,.xg,.xr,.xu{position:relative}.xa{display:inline-flex;vertical-align:middle;flex-shrink:0}.xg{display:flex}.xr{overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}.xu{display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.xe,.xq,.xx{position:absolute}.xe{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xq{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.xx{height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.xl{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xm{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xn{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.xo,.xp{display:block;position:absolute;border-radius:inherit}.xo{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.xp{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.xs{width:100%;position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4>:not(style):not(style){margin:0}.x4>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}@media (forced-colors: active){.xc{border:1px solid ButtonBorder}}.xd.Mui-checked{color:var(--mui-palette-primary-main)}.xf.Mui-checked{color:var(--mui-palette-primary-main)}.xk.Mui-checked{transform:translateX(20px)}.xk.Mui-checked+.MuiSwitch-track{opacity:0.5}.xk .MuiSwitch-input{left:-100%;width:300%}.xk.Mui-checked{color:var(--mui-palette-primary-main)}.xk.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xm{box-sizing:border-box;border:1px solid ButtonBorder}}@media (pointer: coarse){.xn{padding:20px 0}}@media (forced-colors: active){.xo{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.xq{border:1px solid ButtonBorder}}.xq::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xq::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xw.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

:::details WhereItShows.tsx（コード、51行）
```tsx:WhereItShows.tsx
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Radio from '@mui/material/Radio';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { styled } from '@mui/material/styles';

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Button variant="contained">Save</Button>
        <Button variant="outlined">Cancel</Button>
        <Button>Details</Button>
        <Fab color="primary" size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Chip label="In progress" color="primary" />
        <Badge badgeContent={4} color="primary">
          <MailIcon color="action" />
        </Badge>
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Radio checked slotProps={{ input: { 'aria-label': 'High priority' } }} />
        <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Link href="#tasks">Open task</Link>
      </ControlRow>
      <Slider defaultValue={40} aria-label="Progress" />
      <LinearProgress variant="determinate" value={60} aria-label="Completed tasks" />
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
    </Stack>
  );
}
```
:::

`color`のpropで色を選べる部品は、`palette`の中の色（`main`を持つもの）を順に読んで、色ごとのスタイルを作ります。v9.6.0でこの作り方をしている部品は、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FilledInput、FormLabel、Icon、IconButton、Input、LinearProgress、Link、OutlinedInput、PaginationItem、Radio、Slider、SvgIcon、Switch、ToggleButton、Typographyです。これらの部品の`color`の既定値が`primary`のとき、`palette.primary`を変えると見た目が変わります。

`color`のpropに関係なく、いつも`palette.primary`を使う部品もあります。選択中のTabの文字とTabsの下線、選択中のMenuItemとListItemButtonの地、選択中のTableRowの地、選択中のAutocompleteの候補の地、選択中のBottomNavigationActionの文字、進行中と完了のStepIcon、MobileStepperの現在位置の点、`color="primary"`のListSubheaderです。

## `palette.primary.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#1976d2`（`blue[700]`）、ダークが`#90caf9`（`blue[200]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`のButtonとFabの地の色
- `variant="outlined"`と`variant="text"`のButtonの文字の色。`outlined`の枠は、この色を半分の濃さにした色です
- 選択したCheckbox、Radioと、SwitchとSliderのつまみの色
- フォーカスしたTextFieldの枠とラベルの色
- Linkの文字の色
- 選択中のMenuItemやListItemButtonの地。この色に`palette.action.selectedOpacity`の濃さを掛けた色です

自分の部品では、`styled()`の中で`theme.vars.palette.primary.main`（CSSテーマ変数を使わないテーマでは`theme.palette.primary.main`）と読みます。1か所だけの調整では、`sx`に`color: 'primary.main'`や`bgcolor: 'primary.main'`と書けます。

## `palette.primary.light`

`main`より明るい色です。既定値は、ライトが`#42a5f5`（`blue[400]`）、ダークが`#e3f2fd`（`blue[50]`）です。

部品のスタイルでは、ほとんど使われません。v9.6.0の部品のソースで各色の`light`を読むのはAlertだけです（CSSテーマ変数を使わないとき、`standard`の地と文字、`outlined`の枠と文字を`light`から計算します）。画面の中で`main`より弱く見せたい地や枠に、自分の部品（`styled()`）や`sx`から使うための色と考えるとよいです。

## `palette.primary.dark`

`main`より暗い色です。既定値は、ライトが`#1565c0`（`blue[800]`）、ダークが`#42a5f5`（`blue[400]`）です。

`variant="contained"`のButtonにポインターを乗せたときの地の色が、この色です。`color="primary"`のChipの中に置いたAvatarの地にも使われます。

## `palette.primary.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`variant="contained"`のButton、`color="primary"`のChip、Fab、Badge、AppBarの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比を計算して決まります。比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。

:::message
既定の`contrastThreshold`の`3`は、WCAG 2.1の大きい文字の基準です。通常の大きさの文字の基準は`4.5`なので、Buttonの文字（14px、太さ500）を基準に合わせたいときは、`contrastThreshold: 4.5`を指定します。
:::

## 3つの色と文字の色の関係

次の見本は、`light`、`main`、`dark`を地に、`contrastText`を文字に使った箱です。見本の`ShadeSwatch`は、`styled()`の中で`theme.vars.palette.primary.light`のように読んでいます。1か所だけの調整では、`sx`に`bgcolor: 'primary.light'`のように、キーをそのまま書けます。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1">primary.light</div><div class="x2">primary.main</div><div class="x3">primary.dark</div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-light:#42a5f5;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-light:#e3f2fd;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x1,.x2,.x3{width:160px;padding:calc(2 * var(--mui-spacing));border-radius:4px;color:var(--mui-palette-primary-contrastText)}.x1{background-color:var(--mui-palette-primary-light)}.x2{background-color:var(--mui-palette-primary-main)}.x3{background-color:var(--mui-palette-primary-dark)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:Shades.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const SHADES = ['light', 'main', 'dark'] as const;
type Shade = (typeof SHADES)[number];

// 3つの見本を同じ幅で並べる
const SWATCH_WIDTH = 160;

// 地の色にprimaryの3つの色を、文字の色にcontrastTextを使う。
// どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.primary.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: theme.vars.palette.primary[shade] },
  })),
}));

export default function Shades() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {SHADES.map((shade) => (
        <ShadeSwatch key={shade} shade={shade}>
          primary.{shade}
        </ShadeSwatch>
      ))}
    </Stack>
  );
}
```

## 変え方

`createTheme()`の`palette.primary`に、`main`だけを渡すのが基本です。`light`、`dark`、`contrastText`は`main`から計算されます。

- `light`は、`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色です
- `dark`は、`main`を`tonalOffset`の1.5倍（既定値では`0.3`）のぶん暗くした色です
- `contrastText`は、上の「`palette.primary.contrastText`」の決め方で決まります

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span><span class="Mui-checked x4"><input data-indeterminate="false" aria-label="Done" class="x5" type="checkbox" checked="" style=""><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="x7"><div class="x8">light: rgb(51, 135, 124)</div><div class="x9">main: #00695c</div><div class="xa">dark: rgb(0, 73, 64)</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#00695c;--variant-outlinedBorder:rgba(0,105,92,0.5);--variant-containedColor:#fff;--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x3,.x7{display:flex}.x2{flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x3,.x7{flex-direction:row}.x3{gap:16px;flex-wrap:wrap;align-items:center}.x7{gap:8px;flex-wrap:wrap}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x5{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8,.x9,.xa{padding:8px 16px;border-radius:4px;color:#fff}.x8{background-color:rgb(51,135,124)}.x9{background-color:#00695c}.xa{background-color:rgb(0,73,64)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:16px}.x4.Mui-checked{color:#00695c}</style>
```

:::details CustomPrimary.tsx（コード、55行）
```tsx:CustomPrimary.tsx
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// main だけを渡す。light・dark・contrastText は、main から計算される
const theme = createTheme({
  palette: {
    primary: { main: '#00695c' },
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

// primaryの色を地にした見本。どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.primary[shade] },
  })),
}));

export default function CustomPrimary() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <ShadeSwatch key={shade} shade={shade}>
              {shade}: {theme.palette.primary[shade]}
            </ShadeSwatch>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

計算された色が合わないときは、`light`、`dark`、`contrastText`も自分で渡します。渡したキーは計算されません。

```ts
const theme = createTheme({
  palette: {
    primary: {
      main: '#00695c',
      light: '#4db6ac',
      dark: '#004d40',
      contrastText: '#fff',
    },
  },
});
```

MUIの色のオブジェクト（`@mui/material/colors`）を、そのまま渡すこともできます。このとき、`main`には`500`、`light`には`300`、`dark`には`700`の色が使われます。

```ts
import { teal } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: teal,
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.primary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`25 118 210`です。`rgba(var(--mui-palette-primary-mainChannel) / 0.5)`のように書くと、`main`を半分の濃さにした色になります。

### `palette.primary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`66 165 245`です。

### `palette.primary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`21 101 192`です。

### `palette.primary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

:::message
v9では、半透明の色を作るには`theme.alpha()`を使うのが簡単です。`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず同じ色になります。
:::

## 型

`palette.primary`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`だけが必須の形（`SimplePaletteColorOptions`）か、`@mui/material/colors`の色のオブジェクト（`ColorPartial`）のどちらかです。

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

---
title: "テーマのキー：部品ごとの色（LinearProgressからTooltipまで）（1/2）"
---

CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）では、`palette`の下に、部品の名前のキーが作られます。中身はその部品だけが使う色で、部品はこの色をCSS変数（`--mui-palette-Slider-primaryTrack`など）として読みます。この章では、LinearProgress、Skeleton、Slider、SnackbarContent、SpeedDialAction、StepConnector、StepContent、Switch、TableCell、Tooltipの色を1つずつ説明します。AlertからInputまでの色と、部品ごとの色の決まり方は「テーマのキー：部品ごとの色（AlertからInputまで）」の章にあります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

どのキーも、`cssVariables`を有効にしたときだけ作られます。ダークの値は、`colorSchemes.dark.palette`の下の同じ名前のキーの値です。

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.LinearProgress.primaryBg` | `rgb(167, 202, 237)` | `rgb(72, 101, 124)` | `--mui-palette-LinearProgress-primaryBg` |
| `palette.LinearProgress.secondaryBg` | `rgb(217, 172, 224)` | `rgb(103, 73, 108)` | `--mui-palette-LinearProgress-secondaryBg` |
| `palette.LinearProgress.errorBg` | `rgb(238, 175, 175)` | `rgb(122, 33, 27)` | `--mui-palette-LinearProgress-errorBg` |
| `palette.LinearProgress.infoBg` | `rgb(158, 209, 237)` | `rgb(20, 91, 123)` | `--mui-palette-LinearProgress-infoBg` |
| `palette.LinearProgress.successBg` | `rgb(175, 205, 177)` | `rgb(51, 93, 53)` | `--mui-palette-LinearProgress-successBg` |
| `palette.LinearProgress.warningBg` | `rgb(248, 199, 158)` | `rgb(127, 83, 19)` | `--mui-palette-LinearProgress-warningBg` |
| `palette.Skeleton.bg` | `rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11)` | `rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13)` | `--mui-palette-Skeleton-bg` |
| `palette.Slider.primaryTrack` | `rgb(167, 202, 237)` | `rgb(72, 101, 124)` | `--mui-palette-Slider-primaryTrack` |
| `palette.Slider.secondaryTrack` | `rgb(217, 172, 224)` | `rgb(103, 73, 108)` | `--mui-palette-Slider-secondaryTrack` |
| `palette.Slider.errorTrack` | `rgb(238, 175, 175)` | `rgb(122, 33, 27)` | `--mui-palette-Slider-errorTrack` |
| `palette.Slider.infoTrack` | `rgb(158, 209, 237)` | `rgb(20, 91, 123)` | `--mui-palette-Slider-infoTrack` |
| `palette.Slider.successTrack` | `rgb(175, 205, 177)` | `rgb(51, 93, 53)` | `--mui-palette-Slider-successTrack` |
| `palette.Slider.warningTrack` | `rgb(248, 199, 158)` | `rgb(127, 83, 19)` | `--mui-palette-Slider-warningTrack` |
| `palette.SnackbarContent.bg` | `rgb(50, 50, 50)` | `rgb(250, 250, 250)` | `--mui-palette-SnackbarContent-bg` |
| `palette.SnackbarContent.color` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-SnackbarContent-color` |
| `palette.SpeedDialAction.fabHoverBg` | `rgb(216, 216, 216)` | `rgb(53, 53, 53)` | `--mui-palette-SpeedDialAction-fabHoverBg` |
| `palette.StepConnector.border` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-StepConnector-border` |
| `palette.StepContent.border` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-StepContent-border` |
| `palette.Switch.defaultColor` | `var(--mui-palette-common-white, #fff)` | `var(--mui-palette-grey-300, #e0e0e0)` | `--mui-palette-Switch-defaultColor` |
| `palette.Switch.defaultDisabledColor` | `var(--mui-palette-grey-100, #f5f5f5)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-Switch-defaultDisabledColor` |
| `palette.Switch.primaryDisabledColor` | `rgb(167, 202, 237)` | `rgb(64, 90, 112)` | `--mui-palette-Switch-primaryDisabledColor` |
| `palette.Switch.secondaryDisabledColor` | `rgb(217, 172, 224)` | `rgb(92, 66, 97)` | `--mui-palette-Switch-secondaryDisabledColor` |
| `palette.Switch.errorDisabledColor` | `rgb(238, 175, 175)` | `rgb(109, 30, 24)` | `--mui-palette-Switch-errorDisabledColor` |
| `palette.Switch.infoDisabledColor` | `rgb(158, 209, 237)` | `rgb(18, 81, 110)` | `--mui-palette-Switch-infoDisabledColor` |
| `palette.Switch.successDisabledColor` | `rgb(175, 205, 177)` | `rgb(45, 84, 47)` | `--mui-palette-Switch-successDisabledColor` |
| `palette.Switch.warningDisabledColor` | `rgb(248, 199, 158)` | `rgb(114, 75, 17)` | `--mui-palette-Switch-warningDisabledColor` |
| `palette.TableCell.border` | `rgba(224, 224, 224, 1)` | `rgba(81, 81, 81, 1)` | `--mui-palette-TableCell-border` |
| `palette.Tooltip.bg` | `rgba(97, 97, 97, 0.92)` | `rgba(97, 97, 97, 0.92)` | `--mui-palette-Tooltip-bg` |

`LinearProgress`、`Slider`、`Switch`の色の多くは、`palette.<色>.main`から計算した`rgb()`の文字です。計算は`createTheme()`の中で1回だけ行われるので、後から`--mui-palette-primary-main`の変数だけを変えても、これらの色は変わりません。元の色を変えるときは、`createTheme()`に渡します。

## 進み具合と溝の色

次の見本は、6つの色のLinearProgress、`variant="buffer"`のLinearProgress、`track="inverted"`のSlider、無効にしたSwitchです。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3"><p class="x4">primary</p><span class="x5" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="primary progress"><span class="x6" style="transform: translateX(-60%);"></span></span></div><div class="x3"><p class="x4">secondary</p><span class="x7" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="secondary progress"><span class="x8" style="transform: translateX(-60%);"></span></span></div><div class="x3"><p class="x4">error</p><span class="x9" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="error progress"><span class="xa" style="transform: translateX(-60%);"></span></span></div><div class="x3"><p class="x4">info</p><span class="xb" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="info progress"><span class="xc" style="transform: translateX(-60%);"></span></span></div><div class="x3"><p class="x4">success</p><span class="xd" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="success progress"><span class="xe" style="transform: translateX(-60%);"></span></span></div><div class="x3"><p class="x4">warning</p><span class="xf" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="warning progress"><span class="xg" style="transform: translateX(-60%);"></span></span></div></div><span class="xh" role="progressbar" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100" aria-label="Uploading attachments"><span class="xi"></span><span class="xj" style="transform: translateX(-70%);"></span><span class="x0" style="transform: translateX(-40%);"></span></span><span class="xk"><span class="xl"></span><span class="xm" style="left: 0%; width: 35%;"></span><span data-index="0" class="xn" style="left: 35%;"></span></span><span class="xo"><span class="xl"></span><span class="xp" style="left: 0%; width: 65%;"></span><span data-index="0" class="xq" style="left: 65%;"></span></span><div class="xr"><span class="xs"><span class="xt"><input role="switch" aria-label="Off" class="MuiSwitch-input xu" type="checkbox" style=""><span class="xv"></span></span><span class="MuiSwitch-track xw"></span></span><span class="xs"><span class="Mui-disabled Mui-disabled Mui-disabled xt"><input disabled="" role="switch" aria-label="Off and disabled" class="MuiSwitch-input xu" type="checkbox" style=""><span class="xv"></span></span><span class="MuiSwitch-track xw"></span></span><span class="xs"><span class="Mui-disabled Mui-disabled Mui-checked Mui-disabled xt"><input disabled="" role="switch" aria-label="On and disabled" class="MuiSwitch-input xu" type="checkbox" checked="" style=""><span class="xv"></span></span><span class="MuiSwitch-track xw"></span></span><span class="xs"><span class="Mui-disabled Mui-disabled Mui-checked Mui-disabled xx"><input disabled="" role="switch" aria-label="Done and disabled" class="MuiSwitch-input xu" type="checkbox" checked="" style=""><span class="xv"></span></span><span class="MuiSwitch-track xw"></span></span><span class="xs"><span class="Mui-disabled Mui-disabled Mui-checked Mui-disabled xy"><input disabled="" role="switch" aria-label="Blocked and disabled" class="MuiSwitch-input xu" type="checkbox" checked="" style=""><span class="xv"></span></span><span class="MuiSwitch-track xw"></span></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-info-main:#0288d1;--mui-palette-success-main:#2e7d32;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);--mui-palette-LinearProgress-secondaryBg:rgb(217,172,224);--mui-palette-LinearProgress-errorBg:rgb(238,175,175);--mui-palette-LinearProgress-infoBg:rgb(158,209,237);--mui-palette-LinearProgress-successBg:rgb(175,205,177);--mui-palette-LinearProgress-warningBg:rgb(248,199,158);--mui-palette-Slider-primaryTrack:rgb(167,202,237);--mui-palette-Slider-warningTrack:rgb(248,199,158);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167,202,237);--mui-palette-Switch-errorDisabledColor:rgb(238,175,175);--mui-palette-Switch-successDisabledColor:rgb(175,205,177);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-info-main:#29b6f6;--mui-palette-success-main:#66bb6a;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);--mui-palette-LinearProgress-secondaryBg:rgb(103,73,108);--mui-palette-LinearProgress-errorBg:rgb(122,33,27);--mui-palette-LinearProgress-infoBg:rgb(20,91,123);--mui-palette-LinearProgress-successBg:rgb(51,93,53);--mui-palette-LinearProgress-warningBg:rgb(127,83,19);--mui-palette-Slider-primaryTrack:rgb(72,101,124);--mui-palette-Slider-warningTrack:rgb(127,83,19);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-palette-Switch-primaryDisabledColor:rgb(64,90,112);--mui-palette-Switch-errorDisabledColor:rgb(109,30,24);--mui-palette-Switch-successDisabledColor:rgb(45,84,47);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.x0,.x6,.xj,.x8,.xa,.xc,.xe,.xg{width:100%;position:absolute}.x0{left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--mui-palette-LinearProgress-primaryBg)}.x6,.xj,.x8,.xa,.xc,.xe,.xg{left:0;bottom:0;top:0;transform-origin:left}.x6,.xj{background-color:var(--mui-palette-primary-main)}.xj{z-index:1}.x8{background-color:var(--mui-palette-secondary-main)}.xa{background-color:var(--mui-palette-error-main)}.xc{background-color:var(--mui-palette-info-main)}.xe{background-color:var(--mui-palette-success-main)}.xg{background-color:var(--mui-palette-warning-main)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x1,.x3,.xr{display:flex}.x2,.x1{flex-direction:column}.x1{width:100%;max-width:520px}.x3,.xr{flex-direction:row}.x3{align-items:center}.xr{gap:var(--mui-spacing);flex-wrap:wrap;align-items:center}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;width:80px;flex:none}.x5,.xh,.x7,.x9,.xb,.xd,.xf{position:relative;overflow:hidden;display:block;height:4px;z-index:0}.x5,.xh{background-color:var(--mui-palette-LinearProgress-primaryBg)}.x5{flex:1}.xh{background-color:transparent}.x7{background-color:var(--mui-palette-LinearProgress-secondaryBg);flex:1}.x9{background-color:var(--mui-palette-LinearProgress-errorBg);flex:1}.xb{background-color:var(--mui-palette-LinearProgress-infoBg);flex:1}.xd{background-color:var(--mui-palette-LinearProgress-successBg);flex:1}.xf{background-color:var(--mui-palette-LinearProgress-warningBg);flex:1}.xi,.xn,.xq,.xu{position:absolute}.xi{margin-top:0;height:100%;width:100%;background-size:10px 10px;background-position:0 -23px;background-image:radial-gradient(var(--mui-palette-LinearProgress-primaryBg) 0%,var(--mui-palette-LinearProgress-primaryBg) 16%,transparent 42%);animation:animation-1lq7mgo 3s infinite linear}.xn,.xq{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.xu{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xk,.xo{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative}.xk{color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.xo{color:var(--mui-palette-warning-main);height:4px;width:100%;padding:13px 0}.xl,.xm,.xp{display:block;position:absolute;border-radius:inherit}.xl{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%);opacity:1}.xm,.xp{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.xm{background-color:var(--mui-palette-Slider-primaryTrack);border-color:var(--mui-palette-Slider-primaryTrack)}.xp{background-color:var(--mui-palette-Slider-warningTrack);border-color:var(--mui-palette-Slider-warningTrack)}.xs,.xt,.xx,.xy{display:inline-flex}.xs{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xt,.xx,.xy{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xv{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xw{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(2.5 * var(--mui-spacing))}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.xk.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.xk{padding:20px 0}}@media (forced-colors: active){.xl{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.xn{border:1px solid ButtonBorder}}.xn::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xn::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xo.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.xo{padding:20px 0}}@media (forced-colors: active){.xq{border:1px solid ButtonBorder}}.xq::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xq::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xt.Mui-checked{transform:translateX(20px)}.xt.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.xt.Mui-checked+.MuiSwitch-track{opacity:0.5}.xt.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.xt .MuiSwitch-input{left:-100%;width:300%}.xt.Mui-checked{color:var(--mui-palette-primary-main)}.xt.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.xt.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xw{box-sizing:border-box;border:1px solid ButtonBorder}}.xx.Mui-checked{transform:translateX(20px)}.xx.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.xx.Mui-checked+.MuiSwitch-track{opacity:0.5}.xx.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.xx .MuiSwitch-input{left:-100%;width:300%}.xx.Mui-checked{color:var(--mui-palette-success-main)}.xx.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-successDisabledColor)}.xx.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-success-main)}.xy.Mui-checked{transform:translateX(20px)}.xy.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.xy.Mui-checked+.MuiSwitch-track{opacity:0.5}.xy.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.xy .MuiSwitch-input{left:-100%;width:300%}.xy.Mui-checked{color:var(--mui-palette-error-main)}.xy.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-errorDisabledColor)}.xy.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-error-main)}@keyframes animation-1lq7mgo{0%{opacity:1;background-position:0px -23px}60%{opacity:0;background-position:0px -23px}100%{opacity:1;background-position:-200px -23px}}</style>
```

:::details TrackColors.tsx（コード、47行）
```tsx:TrackColors.tsx
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const COLORS = ['primary', 'secondary', 'error', 'info', 'success', 'warning'] as const;

// 色の名前の幅をそろえて、進み具合のバーの始まりを合わせる
const COLOR_NAME_WIDTH = 80;

// 色の名前とバーを横に並べる行。縦の中心をそろえる
const TrackRow = styled(Stack)({ alignItems: 'center' });

const ColorName = styled(Typography)({ width: COLOR_NAME_WIDTH, flex: 'none' });

// 行の残りの幅をバーに使う
const Track = styled(LinearProgress)({ flex: 1 });

export default function TrackColors() {
  return (
    <Stack spacing={2.5} sx={{ width: '100%', maxWidth: 520 }}>
      {/* 進んでいない部分の地がLinearProgress.<色>Bg */}
      <Stack spacing={1.5}>
        {COLORS.map((color) => (
          <TrackRow key={color} direction="row" spacing={2}>
            <ColorName variant="body2">{color}</ColorName>
            <Track variant="determinate" value={40} color={color} aria-label={`${color} progress`} />
          </TrackRow>
        ))}
      </Stack>
      <LinearProgress variant="buffer" value={30} valueBuffer={60} aria-label="Uploading attachments" />
      {/* track="inverted"のとき、つまみより前の部分がSlider.<色>Track */}
      <Slider track="inverted" defaultValue={35} aria-label="Remaining effort" />
      <Slider track="inverted" defaultValue={65} color="warning" aria-label="Remaining budget" />
      {/* 選んだ状態で無効にしたつまみがSwitch.<色>DisabledColor、選んでいないつまみがSwitch.defaultColor */}
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Switch slotProps={{ input: { 'aria-label': 'Off' } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': 'Off and disabled' } }} />
        <Switch defaultChecked disabled slotProps={{ input: { 'aria-label': 'On and disabled' } }} />
        <Switch defaultChecked disabled color="success" slotProps={{ input: { 'aria-label': 'Done and disabled' } }} />
        <Switch defaultChecked disabled color="error" slotProps={{ input: { 'aria-label': 'Blocked and disabled' } }} />
      </Stack>
    </Stack>
  );
}
```
:::

### `palette.LinearProgress.primaryBg`

`color="primary"`（既定値）のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(72, 101, 124)`です。

ライトでは`palette.primary.main`を`0.62`明るくした色、ダークでは`0.5`暗くした色です。`variant="buffer"`では、地には出ず、読み込み済みを表すバー（2本目のバー）と、その先の点線の点に使われます。

### `palette.LinearProgress.secondaryBg`

`color="secondary"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(103, 73, 108)`です。元の色は`palette.secondary.main`です。

### `palette.LinearProgress.errorBg`

`color="error"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(122, 33, 27)`です。元の色は`palette.error.main`です。

### `palette.LinearProgress.infoBg`

`color="info"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(20, 91, 123)`です。元の色は`palette.info.main`です。

### `palette.LinearProgress.successBg`

`color="success"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(51, 93, 53)`です。元の色は`palette.success.main`です。

### `palette.LinearProgress.warningBg`

`color="warning"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(127, 83, 19)`です。元の色は`palette.warning.main`です。

### `palette.Slider.primaryTrack`

`color="primary"`（既定値）で、`track="inverted"`のSliderの、始まりからつまみまでの部分（track）の色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(72, 101, 124)`です。

`track="inverted"`では、つまみより後ろの部分（rail）が`palette.primary.main`の濃い色になり、つまみより前がこの淡い色になります。`track="normal"`（既定値）では、この色は使われません。計算のしかたはLinearProgressと同じで、ライトでは`palette.primary.main`を`0.62`明るく、ダークでは`0.5`暗くした色です。

### `palette.Slider.secondaryTrack`

`color="secondary"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(103, 73, 108)`です。

### `palette.Slider.errorTrack`

`color="error"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(122, 33, 27)`です。

### `palette.Slider.infoTrack`

`color="info"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(20, 91, 123)`です。

### `palette.Slider.successTrack`

`color="success"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(51, 93, 53)`です。

### `palette.Slider.warningTrack`

`color="warning"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(127, 83, 19)`です。

### `palette.Switch.defaultColor`

Switchのつまみの、選んでいないときの色です。`color="default"`のSwitchでは、選んだときもこの色です。既定値は、ライトが`var(--mui-palette-common-white, #fff)`、ダークが`var(--mui-palette-grey-300, #e0e0e0)`です。

### `palette.Switch.defaultDisabledColor`

無効にしたSwitchのつまみの色です。選んでいないときと、`color="default"`で選んだときに使われます。既定値は、ライトが`var(--mui-palette-grey-100, #f5f5f5)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.Switch.primaryDisabledColor`

`color="primary"`（既定値）のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(64, 90, 112)`です。

ライトでは`palette.primary.main`を`0.62`明るくした色、ダークでは`0.55`暗くした色です。

### `palette.Switch.secondaryDisabledColor`

`color="secondary"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(92, 66, 97)`です。

### `palette.Switch.errorDisabledColor`

`color="error"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(109, 30, 24)`です。

### `palette.Switch.infoDisabledColor`

`color="info"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(18, 81, 110)`です。

### `palette.Switch.successDisabledColor`

`color="success"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(45, 84, 47)`です。

### `palette.Switch.warningDisabledColor`

`color="warning"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(114, 75, 17)`です。

Switchの溝（track）の濃さは、部品ごとの色ではなく`opacity.switchTrack`と`opacity.switchTrackDisabled`で決まります。この2つは「テーマのキー：colorSchemes・opacity・overlays」の章で説明します。

:::message
LinearProgress、Slider、Switchは`palette`の中の色すべてについてスタイルを作りますが、部品ごとの色は`primary`、`secondary`、`error`、`info`、`success`、`warning`の6つにしか作られません。`palette`に独自の色（たとえば`palette.custom`）を足して`color="custom"`で使うと、CSSテーマ変数を使うテーマでは、LinearProgressの地などが決まりません。`colorSchemes`の`palette.LinearProgress.customBg`のように、キーを自分で足すと変数が作られます（型は`PaletteLinearProgress`を広げます）。
:::

## 面と線の色

次の見本は、Skeleton、SnackbarContent、縦のStepper、Tableです。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3"><p class="x4"><span class="x5"></span></p><span class="x6" style="height: 40px;"></span></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="x8">Task archived.</div><div class="x9"><span class="x0" role="button" style="text-align: center;">Undo</span></div></div><table class="xa" aria-label="Tasks"><thead class="xb"><tr class="xc"><th class="xd" scope="col">Task</th><th class="xd" scope="col">Owner</th></tr></thead><tbody class="xe"><tr class="xc"><td class="xf">Write release notes</td><td class="xf">Mina</td></tr><tr class="xc"><td class="xf">Review pull request</td><td class="xf">Ken</td></tr></tbody></table></div><ol class="xg"><li class="Mui-completed"><span class="xh"><span class="Mui-completed xi"><svg class="Mui-completed xj" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="xk"><span class="Mui-completed xl">Draft</span></span></span><div class="xm"></div></li><li><div class="Mui-active xn"><span class="xo"></span></div><span class="xh"><span class="Mui-active xi"><svg class="Mui-active xj" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xp" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="xk"><span class="Mui-active xl">Review</span></span></span><div class="xm"><div class="xq" style="min-height: 0px;"><div class="xr"><div class="xs"><p class="xt">Ask a teammate to check the task.</p></div></div></div></div></li><li><div class="Mui-disabled xn"><span class="xo"></span></div><span class="Mui-disabled xh"><span class="Mui-disabled xi"><svg class="xj" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xp" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="xk"><span class="Mui-disabled xl">Done</span></span></span></li></ol></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);--mui-palette-SnackbarContent-bg:rgb(50,50,50);--mui-palette-SnackbarContent-color:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-StepContent-border:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);--mui-palette-SnackbarContent-bg:rgb(250,250,250);--mui-palette-SnackbarContent-color:rgba(0,0,0,0.87);--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);--mui-palette-StepContent-border:var(--mui-palette-grey-600,#757575);--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108),rgba(255 255 255 / 0.108));color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.xs,.x1,.xk{width:100%}.x1{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.xk{color:var(--mui-palette-text-secondary)}.x2,.x3,.x9,.xh,.xg,.xr{display:flex}.x2,.x3{flex-direction:column}.x9,.xh{align-items:center}.x9{margin-left:auto;padding-left:16px;margin-right:-8px}.xh{text-align:left;padding:8px 0}.xg{list-style:none;margin:0;padding:0;flex-direction:column}.xr{width:100%}.x4,.xt{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xt{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x5,.x6,.xo{display:block}.x5,.x6{background-color:var(--mui-palette-Skeleton-bg);height:1.2em}.x5{margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite;max-width:240px}.x6{border-radius:var(--mui-shape-borderRadius);animation:animation-c7515d 2s ease-in-out 0.5s infinite}.xo{border-color:var(--mui-palette-StepConnector-border);border-left-style:solid;border-left-width:1px;min-height:24px}.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.x8{padding:8px 0}.xa{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xb{display:table-header-group}.xc{color:inherit;display:table-row;vertical-align:middle}.xd,.xf,.xl{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xd,.xf{display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.xd{line-height:1.5rem;font-weight:500;padding:6px 16px}.xf{padding:6px 16px}.xl{display:block}.xe{display:table-row-group}.xi{flex-shrink:0;display:flex;padding-right:8px}.xj{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.xm{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border)}.xn{flex:1 1 auto;margin-left:12px}.xp{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xq{height:0;overflow:hidden;height:auto;overflow:visible}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x5:empty:before{content:"\00a0"}@media (min-width:600px){.x7{flex-grow:initial;min-width:288px}}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.xa caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.xj.Mui-completed,.xj.Mui-active{color:var(--mui-palette-primary-main)}.xl.Mui-active,.xl.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

:::details Surfaces.tsx（コード、90行）
```tsx:Surfaces.tsx
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const TASKS = [
  { title: 'Write release notes', owner: 'Mina' },
  { title: 'Review pull request', owner: 'Ken' },
];

// 左右に同じ幅で並べる2列。列の高さは中身に合わせ、上でそろえる
const TwoColumns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

export default function Surfaces() {
  return (
    <TwoColumns>
      <Stack spacing={3}>
        {/* 地がSkeleton.bg */}
        <Stack spacing={1}>
          {/* variant="text"のSkeletonの高さは、囲んだTypographyの文字の大きさで決まる */}
          <Typography variant="body1">
            <Skeleton variant="text" sx={{ maxWidth: 240 }} />
          </Typography>
          <Skeleton variant="rounded" height={40} />
        </Stack>
        {/* 地がSnackbarContent.bg、文字がSnackbarContent.color */}
        <SnackbarContent
          message="Task archived."
          action={
            <Button color="secondary" size="small">
              Undo
            </Button>
          }
        />
        {/* セルの下の線がTableCell.border */}
        <Table size="small" aria-label="Tasks">
          <TableHead>
            <TableRow>
              <TableCell>Task</TableCell>
              <TableCell>Owner</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {TASKS.map((task) => (
              <TableRow key={task.title}>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.owner}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
      {/* ステップの間の線がStepConnector.border、縦のときの内容の左の線がStepContent.border */}
      <Stepper activeStep={1} orientation="vertical">
        <Step>
          <StepLabel>Draft</StepLabel>
          <StepContent>
            <Typography variant="body2">Write the first version.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Review</StepLabel>
          <StepContent>
            <Typography variant="body2">Ask a teammate to check the task.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Done</StepLabel>
        </Step>
      </Stepper>
    </TwoColumns>
  );
}
```
:::

### `palette.Skeleton.bg`

Skeletonの地の色です。既定値は、ライトが`rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11)`、ダークが`rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13)`です。

`palette.text.primary`の赤・緑・青の値（`palette.text.primaryChannel`）に、ライトは`0.11`、ダークは`0.13`の濃さを掛けた色です。変数を参照しているので、`palette.text.primary`を変えると、この色も変わります。

### `palette.SnackbarContent.bg`

SnackbarContent（Snackbarの中の、文字とボタンが並ぶ面）の地の色です。既定値は、ライトが`rgb(50, 50, 50)`、ダークが`rgb(250, 250, 250)`です。

`palette.background.default`を強調した色です。ライトは`0.8`暗く、ダークは`0.98`明るくします。画面の地と反対の明るさにして、通知を目立たせます。

### `palette.SnackbarContent.color`

SnackbarContentの文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。`palette.SnackbarContent.bg`の色に対して、`palette.getContrastText()`で決めた色です。

### `palette.SpeedDialAction.fabHoverBg`

SpeedDialActionのボタン（SpeedDialを開くと並ぶ小さい丸いボタン）に、ポインターを乗せたときの地の色です。既定値は、ライトが`rgb(216, 216, 216)`、ダークが`rgb(53, 53, 53)`です。

ふだんの地は`palette.background.paper`で、この色はそれを`0.15`強調した色です（ライトは暗く、ダークは明るくします）。ポインターを乗せたときだけ出るので、上の見本には入っていません。

### `palette.StepConnector.border`

Stepperのステップの間を結ぶ線の色です。横のStepperでも縦のStepperでも使われます。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.StepContent.border`

縦のStepperで、StepContent（ステップの下に開く内容）の左に引く線の色です。最後のステップの内容には線を引きません。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.TableCell.border`

TableCellの下の線の色です。既定値は、ライトが`rgba(224, 224, 224, 1)`、ダークが`rgba(81, 81, 81, 1)`です。

`palette.divider`（ライトは`rgba(0, 0, 0, 0.12)`）の濃さを`1`にした色を、ライトでは`0.88`明るく、ダークでは`0.68`暗くした色です。ソースの説明では、半透明の線は結合したセルでChromeの描画に不具合が出るため、不透明の色にしています。

### `palette.Tooltip.bg`

Tooltipの地の色と、`arrow`を付けたときの矢印の色です。既定値は、ライトもダークも`rgba(97, 97, 97, 0.92)`です。`palette.grey[700]`（`#616161`）を`0.92`の濃さにした色です。文字の色は`palette.common.white`です。

Tooltipは別の場所（`document.body`の下）に描かれるので、上の見本には入っていません。

## 変え方

部品ごとの色は、`createTheme()`の`colorSchemes`の下に、配色ごとに渡します。渡したキーだけが置き換わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        LinearProgress: { primaryBg: '#e0e0e0' },
        Slider: { primaryTrack: '#e0e0e0' },
        TableCell: { border: '#90caf9' },
        Tooltip: { bg: 'rgba(33, 33, 33, 0.92)' },
      },
    },
    dark: {
      palette: {
        LinearProgress: { primaryBg: '#424242' },
        Slider: { primaryTrack: '#424242' },
        TableCell: { border: '#1565c0' },
      },
    },
  },
});
```

---
title: "テーマのキー：shape"
---

`shape`は部品の角の丸みを決めるキーです。v9.6.0の既定のテーマでは、`shape`の下のキーは`borderRadius`の1つだけです。Button、TextField、Paperのように四角い部品の角が、この値で丸くなります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `shape.borderRadius` | `4` | ライトと同じ | `--mui-shape-borderRadius` |

## `shape.borderRadius`

### 何を決める値か

部品の角の半径です。既定値は`4`（4px）で、ライトとダークで同じです。数を渡すと`px`の値として使われます。`'0.5rem'`のように単位の付いた文字も渡せます（型は`number | string`）。

### どの部品の角がこの値で決まるか

v9.6.0の部品のソースで`shape.borderRadius`を読んでいるところは次のとおりです。

| 部品 | 角が丸くなる場所と条件 |
| --- | --- |
| Paper | 外側の角（`square`でないとき）。Paperの上に作られたCard、Alert、Accordion、Menu、Popover、Dialog、SnackbarContent、Autocompleteの候補の一覧も、この角になる |
| Accordion | 最初のAccordionの上の2つの角と、最後のAccordionの下の2つの角。間のAccordionの角は0 |
| Button | 外側の角 |
| ButtonGroup | 外側の角 |
| ToggleButton、ToggleButtonGroup | 外側の角 |
| OutlinedInput | 外側の角と、その枠（`notchedOutline`）。`variant="outlined"`のTextFieldとSelectがこれを使う |
| FilledInput | 上の2つの角。`variant="filled"`のTextFieldとSelectがこれを使う |
| NativeSelect | `variant="outlined"`のときの選択欄の角 |
| Avatar | `variant="rounded"`のときの角 |
| PaginationItem | `shape="rounded"`のときの角 |
| Skeleton | `variant="rounded"`のときの角と、`variant="text"`のときの角（縦に縮めるぶん、縦の半径を`borderRadius / 0.6`にする） |
| Tooltip | 吹き出しの角 |
| SpeedDialAction | `tooltipOpen`のときに並ぶラベルの角 |
| Checkbox、StepButton | `focusVisible`を有効にしたテーマで、キーボードのフォーカスの線を引くときの角 |

AppBar、Drawerの面、`fullScreen`のDialogは`square`か`borderRadius: 0`なので、角は丸くなりません。Chipの角は`32 / 2`（16px）、Badgeの角は固定の値で、`shape.borderRadius`を変えても変わりません。

次の見本は、既定の`4`と、`12`に変えたテーマで同じ部品を描いたものです。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">shape.borderRadius: 4 (default)</code><div class="x7"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span><div class="x8">TL</div></div><div class="x9"><label class="xa" data-shrink="true" for="_r_4_" id="_r_4_-label">Task name</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_4_" class="xc" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Task name</span></legend></fieldset></div></div><div role="group" class="xf" aria-label="Task filter"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xg" aria-pressed="true" role="button" style="text-align: center;">All</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton xg" aria-pressed="false" role="button" style="text-align: center;">Open</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xg" aria-pressed="false" role="button" style="text-align: center;">Done</span></div><div class="xh">Paper: 3 tasks due today</div><div class="xi" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xj"><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="xl">Alert: 1 task is overdue</div></div><div><div class="xm"><span class="xn">Chip: not affected</span></div></div></div><div class="x5"><code class="x6">shape.borderRadius: 12</code><div class="x7"><span class="x2" role="button" style="text-align: center;">Save</span><span class="x3" role="button" style="text-align: center;">Cancel</span><div class="xo">TL</div></div><div class="x9"><label class="xa" data-shrink="true" for="_r_8_" id="_r_8_-label">Task name</label><div class="MuiInputBase-formControl xp"><span aria-invalid="false" id="_r_8_" class="xc" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Task name</span></legend></fieldset></div></div><div role="group" class="xq" aria-label="Task filter"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xr" aria-pressed="true" role="button" style="text-align: center;">All</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton xr" aria-pressed="false" role="button" style="text-align: center;">Open</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xr" aria-pressed="false" role="button" style="text-align: center;">Done</span></div><div class="xs">Paper: 3 tasks due today</div><div class="xt" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xj"><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="xl">Alert: 1 task is overdue</div></div><div><div class="xm"><span class="xn">Chip: not affected</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x2,.x1,.x3{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0,.x2{padding:6px 16px;border:0px}.x0{border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2{border-radius:12px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x3{border-radius:12px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x4,.x7,.x5{display:flex}.x4,.x7{flex-direction:row}.x4{gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x7{gap:8px;flex-wrap:wrap;align-items:center}.x5{flex-direction:column;width:300px;max-width:100%;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px}.x8,.xo{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x8{border-radius:4px;color:#fff;background-color:#bdbdbd}.xo{border-radius:12px;color:#fff;background-color:#bdbdbd}.x9,.xf,.xg,.xr,.xq{display:inline-flex}.x9{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xf{border-radius:4px}.xg,.xr{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase}.xg{border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xr{border-radius:12px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xq{border-radius:12px}.xa{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xb,.xp{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.xb{border-radius:4px}.xp{border-radius:12px}.xc{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xe{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xh,.xi,.xs,.xt{background-color:#fff;color:rgba(0,0,0,0.87)}.xh,.xi{border-radius:4px}.xh{border:1px solid rgba(0,0,0,0.12);padding:12px}.xi{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(1,67,97);background-color:rgb(229,246,253)}.xs,.xt{border-radius:12px}.xs{border:1px solid rgba(0,0,0,0.12);padding:12px}.xt{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(1,67,97);background-color:rgb(229,246,253)}.xj{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.xk{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.xl{padding:8px 0;min-width:0;overflow:auto}.xm{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xn{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:16px}@media (forced-colors: active){.x8{box-sizing:border-box;border:1px solid ButtonBorder}}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit}.xe>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xf .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xf .MuiToggleButtonGroup-firstButton,.xf .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xf .MuiToggleButtonGroup-lastButton,.xf .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xg.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xi .MuiAlert-icon{color:#0288d1}@media (forced-colors: active){.xo{box-sizing:border-box;border:1px solid ButtonBorder}}.xq .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xq .MuiToggleButtonGroup-firstButton,.xq .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xq .MuiToggleButtonGroup-lastButton,.xq .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xr.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xt .MuiAlert-icon{color:#0288d1}</style>
```

```tsx:Corners.tsx
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const THEMES = [
  { label: 'shape.borderRadius: 4 (default)', theme: createTheme() },
  { label: 'shape.borderRadius: 12', theme: createTheme({ shape: { borderRadius: 12 } }) },
];

export default function Corners() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ width: 300, maxWidth: '100%', p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Avatar variant="rounded">TL</Avatar>
            </Stack>
            <TextField size="small" label="Task name" defaultValue="Write report" />
            <ToggleButtonGroup size="small" value="all" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <Paper variant="outlined" sx={{ p: 1.5 }}>
              Paper: 3 tasks due today
            </Paper>
            <Alert severity="info">Alert: 1 task is overdue</Alert>
            <Box>
              {/* Chipの角はshape.borderRadiusを使わない（高さの半分の16px） */}
              <Chip label="Chip: not affected" />
            </Box>
          </Stack>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

### `sx`の`borderRadius`は、この値の倍になる

`sx`の`borderRadius`に数を書くと、`shape.borderRadius`を掛けた値になります。既定のテーマでは`borderRadius: 1`が4px、`borderRadius: 2`が8pxです。文字を書くと、そのままCSSの値として使われます。pxで書きたいときは`'4px'`のように文字で書きます。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"></div><code class="x3">0<br>= 0px</code></div><div class="x1"><div class="x4"></div><code class="x3">1<br>= 4px</code></div><div class="x1"><div class="x5"></div><code class="x3">2<br>= 8px</code></div><div class="x1"><div class="x6"></div><code class="x3">3<br>= 12px</code></div><div class="x1"><div class="x7"></div><code class="x3">4<br>= 16px</code></div><div class="x1"><div class="x8"></div><code class="x3">'4px'<br>= 4px</code></div><div class="x1"><div class="x9"></div><code class="x3">'50%'<br>= 50%</code></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x1{flex-direction:column;align-items:center;width:76px}.x2,.x4,.x5,.x6,.x7,.x8,.x9{width:64px;height:64px;background-color:var(--mui-palette-primary-main)}.x2{border-radius:0}.x4{border-radius:var(--mui-shape-borderRadius)}.x5{border-radius:calc(2 * var(--mui-shape-borderRadius))}.x6{border-radius:calc(3 * var(--mui-shape-borderRadius))}.x7{border-radius:calc(4 * var(--mui-shape-borderRadius))}.x8{border-radius:4px}.x9{border-radius:50%}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;text-align:center}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}</style>
```

```tsx:SxMultiples.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

const plain = createTheme();
// 数値はshape.borderRadiusの倍数、文字はそのままのCSSの値になる
const VALUES: (number | string)[] = [0, 1, 2, 3, 4, '4px', '50%'];

export default function SxMultiples() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {VALUES.map((value) => {
        const css = plain.unstable_sx({ borderRadius: value }) as { borderRadius?: number | string };
        return (
          <Stack key={String(value)} spacing={0.5} sx={{ alignItems: 'center', width: 76 }}>
            <Box sx={{ width: 64, height: 64, bgcolor: 'primary.main', borderRadius: value }} />
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, textAlign: 'center' }}>
              {typeof value === 'string' ? `'${value}'` : value}
              <br />= {typeof css.borderRadius === 'number' ? `${css.borderRadius}px` : css.borderRadius}
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}
```

`shape.borderRadius`を文字にしたときは、`calc()`で掛け算をした文字になります。

| テーマ | `sx={{ borderRadius: 2 }}`の結果 |
| --- | --- |
| 既定（`4`） | `8`（8px） |
| `shape: { borderRadius: 8 }` | `16`（16px） |
| `shape: { borderRadius: '0.5rem' }` | `calc(2 * 0.5rem)` |
| `cssVariables: true` | `calc(2 * var(--mui-shape-borderRadius, 4px))` |

:::message
`shape.borderRadius`を大きくすると、`sx`で`borderRadius: 2`のように数で書いた角も、同じ割合で大きくなります。角の丸みをテーマから外して固定したいところは、`'8px'`のように文字で書きます。
:::

### 変え方

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: {
    borderRadius: 8,
  },
});
```

特定の部品だけ角を変えるときは、`shape`ではなく`components`で、その部品のスタイルを書きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 20 },
      },
    },
  },
});
```

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、`--mui-shape-borderRadius`というCSS変数が作られます。既定値は`4px`です。部品のスタイルは`theme.vars.shape.borderRadius`（`'var(--mui-shape-borderRadius, 4px)'`）を読むので、CSSの側でこの変数を書き換えると、その要素の中の部品の角がまとめて変わります。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ '--mui-shape-borderRadius': '12px' }}>
  {/* この中の Button や Paper の角は 12px になる */}
</Box>
```

## 型

`@mui/system`で`Shape`と`ShapeOptions`が宣言され、`@mui/material/styles`はそれを広げた同じ名前の型を出しています。

```ts
// @mui/system
interface Shape {
  borderRadius: number | string;
}
type ShapeOptions = Partial<Shape>;

// @mui/material/styles
interface Shape extends SystemShape {}
interface ShapeOptions extends SystemShapeOptions {}
```

ほかのキーを足すときは、`Shape`と`ShapeOptions`の両方の型を広げます。`ShapeOptions`を広げないと、`createTheme()`に渡すところで型の誤りになります。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusLarge: number;
  }
  interface ShapeOptions {
    borderRadiusLarge?: number;
  }
}

const theme = createTheme({
  shape: { borderRadius: 8, borderRadiusLarge: 16 },
});
```

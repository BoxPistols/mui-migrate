---
title: "MUIリセット：既定の見た目のどこを直すか（1/2）"
---

この章と続く5章では、MUIの既定の見た目を、業務システムや管理画面に向くフラットでコンパクトな見た目に、テーマだけで直す手順を説明します。この章を読むと、既定の見た目のどこが何pxなのか、どの順に直すと確かめやすいか、テーマで直せることと直せないことの区別が分かります。値はMaterial UI v9.6.0のものです。

## MUIリセットとは

CSSリセットは、ブラウザーが要素に付ける既定のスタイル（余白や文字の大きさ）を消して、そろった出発点を作るCSSです。この本でMUIリセットと呼ぶのは、同じことをMUIの部品に対して行うテーマの設定です。

MUIの部品の既定の見た目は、Material Design 2をもとにしています。影で面の高さを表し、操作の部品は指で押せる大きさを取り、ボタンの文字は大文字で、入力欄のラベルは枠の中から浮き上がり、押した場所から波紋（リップル）が広がります。1画面にたくさんの行と入力欄を並べる業務の画面では、この大きさと動きが、入る情報の量と見た目の落ち着きに響きます。

MUIリセットでは、画面のコード（各部品のJSX）を書き換えず、`createTheme()`に渡す設定だけで全体を変えます。部品の既定のprops（`defaultProps`）とスタイルの上書き（`styleOverrides`）、テーマのキー（`shadows`、`typography`、`transitions`など）を使います。

## 既定の見た目の特徴

次の見本は、既定のテーマのまま描いた部品です。見出しの数値は、幅600px以上の画面で、Chromiumで測った高さです。

```html-embed
<div class="mui-demo"><div class="x3"><div><code class="x4">Paper: shadows[1]</code><div class="x5" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);">3 tasks due today</div></div><div><code class="x4">AppBar: shadows[4], 64px</code><header class="x0" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="x6">Tasks</div></header></div><div><code class="x4">Button: 36.5px, uppercase</code><div class="x7"><span class="x1" role="button" style="text-align: center;">Add task</span><span class="x2" role="button" style="text-align: center;">Cancel</span></div></div><div><code class="x4">TextField: 56px, label inside</code><div class="x8"><label class="x9" data-shrink="false" for="_r_4_" id="_r_4_-label">Assignee</label><div class="MuiInputBase-formControl xa"><span aria-invalid="false" id="_r_4_" class="xb" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xc"><legend class="xd"><span>Assignee</span></legend></fieldset></div></div></div><div><code class="x4">TextField: label moves up</code><div class="x8"><label class="xe" data-shrink="true" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-formControl xa"><span aria-invalid="false" id="_r_5_" class="xb" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="xc"><legend class="xf"><span>Assignee</span></legend></fieldset></div></div></div><div><code class="x4">Chip: 32px, radius 16px</code><div class="x7"><div class="xg"><span class="xh">Open</span></div><div class="xi"><span class="xh">Done</span></div></div></div><div><code class="x4">Checkbox: 42px</code><span class="Mui-checked xj"><input data-indeterminate="false" aria-label="Done" class="xk" type="checkbox" checked="" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1,.x2{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x1{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:8px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x5{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:16px}.x6{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px}.x7{display:flex;flex-direction:row}.x8,.xj{display:inline-flex}.x8{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.xj{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x9,.xe{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x9{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xe{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xb{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xc{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xd,.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xf{max-width:100%}.xg,.xi{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xi{background-color:#2e7d32;color:#fff}.xh{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xk{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xl{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x6{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.x6{min-height:48px}}}@media (min-width:600px){.x6{min-height:64px}}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-left:8px}.xb::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-radius:inherit}.xd>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xj.Mui-checked{color:#1976d2}</style>
```

```tsx:Traits.tsx
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマ（Material UI v9.6.0）のまま描く。数値は幅600px以上の画面で測った高さ
const theme = createTheme();

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box>
      <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

export default function Traits() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 3,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        <Item label="Paper: shadows[1]">
          <Paper sx={{ p: 2 }}>3 tasks due today</Paper>
        </Item>
        <Item label="AppBar: shadows[4], 64px">
          <AppBar position="static">
            <Toolbar>Tasks</Toolbar>
          </AppBar>
        </Item>
        <Item label="Button: 36.5px, uppercase">
          <Stack direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Button variant="outlined">Cancel</Button>
          </Stack>
        </Item>
        <Item label="TextField: 56px, label inside">
          <TextField label="Assignee" sx={{ width: '100%' }} />
        </Item>
        <Item label="TextField: label moves up">
          <TextField label="Assignee" defaultValue="Alex" sx={{ width: '100%' }} />
        </Item>
        <Item label="Chip: 32px, radius 16px">
          <Stack direction="row" spacing={1}>
            <Chip label="Open" />
            <Chip label="Done" color="success" />
          </Stack>
        </Item>
        <Item label="Checkbox: 42px">
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Item>
      </Box>
    </ThemeProvider>
  );
}
```

部品ごとの既定値を、MUIのソースと既定のテーマの値で確かめてまとめました。高さは、文字の大きさに行の高さを掛けたものに、上下のpaddingと枠を足した値です。

### 影と輪郭

| 部品 | 既定値 |
| --- | --- |
| Paper、Card | `shadows[1]`。Paperの`elevation`の既定値が`1` |
| AppBar | `shadows[4]` |
| Menu、Popover、Selectの一覧 | `shadows[8]` |
| Dialog | `shadows[24]` |
| Button（`variant="contained"`） | `shadows[2]`。ポインターを乗せると4、押すと8、キーボードのフォーカスで6 |
| ダークのPaper | `elevation`の段に応じて、白の半透明の色（`overlays`）が地に重なる |

影の値は3つの影を重ねたもので、1つめの濃さは`0.2`です。くわしくは「テーマのキー：shadows」の章にあります。

### 角

`shape.borderRadius`の既定値は`4`（4px）です。Button、TextField、Paperの角はこの値で決まります。Chipの角は`32 / 2`（16px）、PaginationItemの角は高さの半分、IconButtonとFabは円で、どれも`shape.borderRadius`を読みません。

### 大きさ

| 部品 | 既定（medium） | `size="small"`など |
| --- | --- | --- |
| Button（contained） | 高さ36.5px、padding `6px 16px`、文字14px | 30.75px、`4px 10px`、文字13px |
| IconButton | 40px | 34px |
| TextField（outlined）、Select、Autocomplete | 56px | 40px |
| Chip | 32px | 24px |
| Checkbox、Radio | 42px（アイコン24px） | 38px（アイコン20px） |
| Switch | 58×38px | 40×24px |
| ToggleButton | 48.5px | 38.75px |
| Table（本文の行） | 53px（paddingは16px） | 33px（`6px 16px`） |
| ListItemButton（1行） | 48px | `dense`で36px |
| Toolbar | 64px（幅600px未満は56px） | `variant="dense"`で48px |

それぞれの部品のくわしい値と変え方は「MUIリセット：大きさを詰める」の章にあります。

### 入力欄のラベル

`variant="outlined"`のTextFieldでは、空でフォーカスが無いとき、ラベルは`translate(14px, 16px) scale(1)`の位置（枠の中）にあります。フォーカスしたときと値が入っているときは`translate(14px, -9px) scale(0.75)`に動き、枠の線に切れ目（notch）が開きます。動きの長さは`transitions.duration.shorter`（200ms）です。

### リップルと動き

ButtonBaseを使う部品（Button、IconButton、Checkbox、Tab、MenuItemなど）は、押すとリップルが広がります。リップルの長さは`TouchRipple`の中の定数で550msです。キーボードでフォーカスしたときも、リップルが脈打つ形でフォーカスを表します。開閉の動きは`transitions.duration`で決まり、`standard`が300ms、Dialogが開くときの`enteringScreen`が225msです。

### 文字

| 場所 | 既定値 |
| --- | --- |
| `typography.fontSize` | `14` |
| `typography.button` | 14px、`fontWeight: 500`、`letterSpacing: 0.02857em`、`textTransform: 'uppercase'` |
| Tooltip | 11px（`pxToRem(11)`）。タッチで開いたときは14px |

## 直す順

次の順に直します。

1. 影と輪郭（「MUIリセット：影を輪郭に替え、角をそろえる」）
2. 角（同じ章）
3. 大きさ（「MUIリセット：大きさを詰める」）
4. 入力欄のラベル（「MUIリセット：入力欄のラベルを動かさない」）
5. リップルと動き（「MUIリセット：リップル・動き・文字」）
6. 文字（同じ章）

この順にする理由は次のとおりです。

- 影と角は、部品の大きさを変えません。画面の配置が崩れないので、最初に入れても確かめることが少なく済みます
- 大きさとラベルは、部品の高さと配置を変えます。画面ごとに、はみ出しや揃いを確かめる必要があります。ラベルの直し方はTextFieldの高さに関わるので、大きさを決めた後に入れます
- リップルを止めると、キーボードのフォーカスの表示が無くなる部品があります。代わりの表示を入れて、キーボードで画面を確かめます。寸法は変わりません
- 文字の大文字をやめると、ボタンとタブの幅が少し変わります。ほかの設定と関係しないので、最後に入れても後戻りがありません

次の見本は、同じ画面に1段ずつ足したものです。最後の段では、Saveのボタンにキーボードでフォーカスした状態を描いています。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">0. Default</code><div class="x7" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_2_" id="_r_2_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_2_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xg"><span class="xh">Open</span></div><span class="x0" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">1. + flat</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_5_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xg"><span class="xh">Open</span></div><span class="x1" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">2. + corners</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_8_" id="_r_8_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_8_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xj"><span class="xh">Open</span></div><span class="x1" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">3. + compact</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xk" data-shrink="false" for="_r_b_" id="_r_b_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_b_" class="xl" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xm"><span class="xn">Open</span></div><span class="x2" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">4. + label</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xo" data-shrink="true" for="_r_e_" id="_r_e_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_e_" class="xl" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xm"><span class="xn">Open</span></div><span class="x2" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">5. + ripple, text</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xo" data-shrink="true" for="_r_h_" id="_r_h_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_h_" class="xl" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xm"><span class="xn">Open</span></div><span class="Mui-focusVisible x3" role="button" style="text-align: center;">Save</span></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2,.x3{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0,.x1{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg)}.x0{box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{box-shadow:none}.x2,.x3{line-height:1.75}.x2{letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.x3{letter-spacing:0px;text-transform:none;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mui-spacing)}.x5{padding:12px;background-color:#fff;color:rgba(0,0,0,0.87);min-width:0}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:8px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x7,.xi{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x7{padding:12px}.xi{background-image:none;padding:12px}.x8,.xf{display:flex}.x8{flex-direction:column}.xf{flex-direction:row;align-items:center}.x9{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.xa,.xk,.xo{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xa{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xk,.xo{transform:translate(0,17px) scale(1)}.xk{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xo{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xc,.xl{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xc{padding:16.5px 14px}.xl{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xe{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xg,.xj,.xm{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xj{border-radius:4px}.xm{height:24px;border-radius:4px}.xh,.xn{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xn{padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:12px}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit}.xe>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xf>:not(style):not(style){margin:0}.xf>:not(style)~:not(style){margin-left:8px}.x0.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.x1.Mui-focusVisible{box-shadow:0 0 0 1px rgba(128,128,128,0.2),0 5px 12px rgba(0,0,0,0.064)}.x1.Mui-focusVisible{box-shadow:none}.xl::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xl:invalid{box-shadow:none}.xl::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xl::-webkit-input-placeholder{opacity:0!important}.xl:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xl:-webkit-autofill{border-radius:inherit}.x2.Mui-focusVisible{box-shadow:0 0 0 1px rgba(128,128,128,0.2),0 5px 12px rgba(0,0,0,0.064)}.x2.Mui-focusVisible{box-shadow:none}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 1px rgba(128,128,128,0.2),0 5px 12px rgba(0,0,0,0.064),var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{box-shadow:var(--_focusVisible-shadow,0 0)}</style>
```

```tsx:Steps.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// flat レシピと同じ式の影
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// 直す順に1段ずつ足す。それぞれ mui-migrate modernize のレシピの一部
const flat: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};
const corners: ThemeOptions = {
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
};
const compact: ThemeOptions = {
  components: {
    MuiButton: { defaultProps: { size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
  },
};
const label: ThemeOptions = {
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
  },
};
const rippleAndText: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
};

const STEPS: { title: string; options: ThemeOptions[] }[] = [
  { title: '0. Default', options: [] },
  { title: '1. + flat', options: [flat] },
  { title: '2. + corners', options: [flat, corners] },
  { title: '3. + compact', options: [flat, corners, compact] },
  { title: '4. + label', options: [flat, corners, compact, label] },
  { title: '5. + ripple, text', options: [flat, corners, compact, label, rippleAndText] },
];

export default function Steps() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1 }}>
      {STEPS.map(({ title, options }, index) => (
        <ThemeProvider key={title} theme={createTheme({}, ...options)}>
          <Box sx={{ p: 1.5, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {title}
            </Typography>
            <Paper sx={{ p: 1.5 }}>
              <Stack spacing={1.5}>
                <TextField label="Assignee" sx={{ width: '100%' }} />
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Chip label="Open" />
                  {/* 最後の段では、キーボードでフォーカスしたときの輪郭を最初から描く */}
                  <Button variant="contained" className={index === STEPS.length - 1 ? 'Mui-focusVisible' : undefined}>
                    Save
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

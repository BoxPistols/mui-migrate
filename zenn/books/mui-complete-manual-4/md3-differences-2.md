---
title: "Material Design 3とMUI：違いと、寄せるときに起きること（2/3）"
---

次の見本は、左が`shape.borderRadius`を28にしたテーマ、右がButtonの角だけを`components`で丸くしたテーマです。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><code class="x4">shape.borderRadius: 28</code><div class="x5"><label class="x6" data-shrink="true" for="_r_2_" id="_r_2_-label">Task name</label><div class="MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_2_" class="x8" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Task name</span></legend></fieldset></div></div><div role="group" class="xb" aria-label="Task actions"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">Edit</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x0" role="button" style="text-align: center;">Move</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" role="button" style="text-align: center;">Archive</span></div><div role="group" class="xc" aria-label="Task filter"><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xd" aria-pressed="false" role="button" style="text-align: center;">All</span><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton xd" aria-pressed="true" role="button" style="text-align: center;">Open</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xd" aria-pressed="false" role="button" style="text-align: center;">Done</span></div><div class="xe" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xf"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="xh">2 tasks are overdue</div></div><div class="xi" style="--Paper-shadow: 0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);"><ul class="xj" role="menu" tabindex="-1"><li class="Mui-selected xk" tabindex="0" role="menuitem">Sort by due date</li><li class="xk" tabindex="-1" role="menuitem">Sort by assignee</li></ul></div><div class="xl">sx borderRadius: 1</div></div><div class="x3"><code class="x4">MuiButton borderRadius: 9999 only</code><div class="x5"><label class="x6" data-shrink="true" for="_r_9_" id="_r_9_-label">Task name</label><div class="MuiInputBase-formControl xm"><span aria-invalid="false" id="_r_9_" class="x8" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="x9"><legend class="xa"><span>Task name</span></legend></fieldset></div></div><div role="group" class="xn" aria-label="Task actions"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x1" role="button" style="text-align: center;">Edit</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x1" role="button" style="text-align: center;">Move</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x1" role="button" style="text-align: center;">Archive</span></div><div role="group" class="xo" aria-label="Task filter"><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xp" aria-pressed="false" role="button" style="text-align: center;">All</span><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton xp" aria-pressed="true" role="button" style="text-align: center;">Open</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xp" aria-pressed="false" role="button" style="text-align: center;">Done</span></div><div class="xq" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xf"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="xh">2 tasks are overdue</div></div><div class="xr" style="--Paper-shadow: 0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);"><ul class="xj" role="menu" tabindex="-1"><li class="Mui-selected xk" tabindex="0" role="menuitem">Sort by due date</li><li class="xk" tabindex="-1" role="menuitem">Sort by assignee</li></ul></div><div class="xs">sx borderRadius: 1</div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px}.x0{border-radius:28px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;border-radius:9999px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x3{display:flex;flex-direction:column;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x5,.xb,.xc,.xd,.xp,.xk,.xn,.xo{display:inline-flex}.x5{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xb,.xc{border-radius:28px}.xb{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);align-self:flex-start}.xc{align-self:flex-start}.xd,.xp,.xk{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif}.xd,.xp{font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase}.xd{border-radius:28px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xp{border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xk{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xn,.xo{border-radius:4px}.xn{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);align-self:flex-start}.xo{align-self:flex-start}.x6{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x7,.xm{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x7{border-radius:28px}.xm{border-radius:4px}.x8{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x9{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xa{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xe,.xi,.xl,.xq,.xr,.xs{background-color:#fff;color:rgba(0,0,0,0.87)}.xe,.xi,.xl{border-radius:28px}.xe,.xi{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(102,60,0);background-color:rgb(255,244,229)}.xi{overflow-x:hidden;overflow-y:auto}.xl{border:1px solid rgba(0,0,0,0.12);padding:8px;border-radius:28px}.xq,.xr,.xs{border-radius:4px}.xq,.xr{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.xq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(102,60,0);background-color:rgb(255,244,229)}.xr{overflow-x:hidden;overflow-y:auto}.xs{border:1px solid rgba(0,0,0,0.12);padding:8px;border-radius:4px}.xf{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.xg{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.xh{padding:8px 0;min-width:0;overflow:auto}.xj{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:12px}.x8::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit}.xa>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xb .MuiButtonGroup-grouped{min-width:40px}.xb .MuiButtonGroup-grouped{box-shadow:none}.xb .MuiButtonGroup-firstButton,.xb .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xb .MuiButtonGroup-lastButton,.xb .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.xb .MuiButtonGroup-firstButton,.xb .MuiButtonGroup-middleButton{border-right:1px solid #bdbdbd}.xb .MuiButtonGroup-firstButton,.xb .MuiButtonGroup-middleButton{border-color:#1565c0}.xc .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xc .MuiToggleButtonGroup-firstButton,.xc .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xc .MuiToggleButtonGroup-lastButton,.xc .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xd.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xe .MuiAlert-icon{color:#ed6c02}.xk.Mui-selected{background-color:rgba(25,118,210,0.08)}.xn .MuiButtonGroup-grouped{min-width:40px}.xn .MuiButtonGroup-grouped{box-shadow:none}.xn .MuiButtonGroup-firstButton,.xn .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xn .MuiButtonGroup-lastButton,.xn .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.xn .MuiButtonGroup-firstButton,.xn .MuiButtonGroup-middleButton{border-right:1px solid #bdbdbd}.xn .MuiButtonGroup-firstButton,.xn .MuiButtonGroup-middleButton{border-color:#1565c0}.xo .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xo .MuiToggleButtonGroup-firstButton,.xo .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xo .MuiToggleButtonGroup-lastButton,.xo .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xp.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xq .MuiAlert-icon{color:#ed6c02}</style>
```

```tsx:LargeCorners.tsx
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: shape.borderRadius を MD3 の extra large（28）にしたテーマ。角を読む部品がすべて28pxになる
const globalCorners = createTheme({ shape: { borderRadius: 28 } });

// 右: Button の角だけを丸くしたテーマ。ButtonGroup の外側の箱と ToggleButton は shape.borderRadius（4）のまま
const buttonOnly = createTheme({
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 9999 } } },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'shape.borderRadius: 28', theme: globalCorners },
  { label: 'MuiButton borderRadius: 9999 only', theme: buttonOnly },
];

export default function LargeCorners() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <TextField label="Task name" defaultValue="Write report" />
            <ButtonGroup variant="contained" aria-label="Task actions" sx={{ alignSelf: 'flex-start' }}>
              <Button>Edit</Button>
              <Button>Move</Button>
              <Button>Archive</Button>
            </ButtonGroup>
            <ToggleButtonGroup size="small" value="open" aria-label="Task filter" sx={{ alignSelf: 'flex-start' }}>
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <Alert severity="warning">2 tasks are overdue</Alert>
            {/* Menu の面（Popover の Paper）と同じく、はみ出しを隠す。Menu は別の場所に描かれて見本に出ない */}
            <Paper elevation={8} sx={{ overflowX: 'hidden', overflowY: 'auto' }}>
              <MenuList dense>
                <MenuItem selected>Sort by due date</MenuItem>
                <MenuItem>Sort by assignee</MenuItem>
              </MenuList>
            </Paper>
            {/* sx の borderRadius: 1 は shape.borderRadius の1倍になる */}
            <Paper variant="outlined" sx={{ p: 1, borderRadius: 1 }}>
              sx borderRadius: 1
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

左のテーマで起きていることは次のとおりです。

- TextFieldのラベルの切り欠きが、左上の曲線の途中にかかる。OutlinedInputの枠（`fieldset`）は左右に`padding: '0 8px'`の固定の余白を持ち、ラベルの切り欠き（`legend`）はその内側から始まる（`OutlinedInput/NotchedOutline.js`）。ラベルは`translate(14px, -9px) scale(0.75)`の固定の位置に置かれる（`InputLabel/InputLabel.js`）。角が28pxだと、曲線の範囲が切り欠きの始まりより広くなり、曲線が途中で切れる
- Menuの面（Popoverの`Paper`）は`overflowX: 'hidden'`なので、角の内側にはみ出す選択中の項目の地が、曲線で切られる。MenuItemは角を持たないので、選択中やポインターを乗せたときの地の角が曲線に合わない
- 2行以上のAlertも28pxの角になる
- `sx={{ borderRadius: 1 }}`のように数で書いた角は、`shape.borderRadius`の倍になる（`@mui/system`の`borders.js`）。既存のコードの`borderRadius: 2`は56pxになる

右のテーマで起きていることは次のとおりです。

- `variant="contained"`のButtonGroupでは、影がグループの外側の箱に付き、その箱の角は`shape.borderRadius`のまま（`ButtonGroup/ButtonGroup.js`）。中のButtonは丸いのに、影の角が四角く残る。ButtonGroupの`root`にも同じ角を書くと揃う
- ToggleButtonはButtonの上書きを受けない。ToggleButtonとToggleButtonGroupの両方に角を書く
- ButtonGroupとToggleButtonGroupの中の部品は、グループのスタイルがつなぎ目の側の角を0にするので（セレクタは`.MuiButtonGroup-firstButton`などの2つのクラスで、Buttonの`styleOverrides`より強い）、外側だけが丸くなる

部品ごとにMD3の段を当てるテーマは次のように書けます。`shape.borderRadius`は既定の4のまま残します。

```ts
import { createTheme } from '@mui/material/styles';

export const shapeTheme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 9999 } },
    },
    // ButtonGroup の外側の箱（contained のときの影）も同じ角にする
    MuiButtonGroup: { styleOverrides: { root: { borderRadius: 9999 } } },
    MuiToggleButtonGroup: { styleOverrides: { root: { borderRadius: 9999 } } },
    MuiToggleButton: { styleOverrides: { root: { borderRadius: 9999 } } },
    // MD3 の Chip（filter chip など）は small（8px）
    MuiChip: { styleOverrides: { root: { borderRadius: 8 } } },
    // MD3 の Card は medium（12px）
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
    // MD3 の Dialog は extra large（28px）
    MuiDialog: { styleOverrides: { paper: { borderRadius: 28 } } },
    // MD3 の FAB は large（16px）
    MuiFab: { styleOverrides: { root: { borderRadius: 16 } } },
  },
});
```

Cardの12pxは、MD3の仕様のサイトの角の段のページにある「Customizing the corner size of the medium style applies the change to all components using this style, such as cards and small FABs」（mediumの段の大きさを変えると、cardや小さいFABなど、この段を使うすべての部品に変更が及ぶ）という説明によります（https://m3.material.io/styles/shape/corner-radius-scale ）。

### 状態の層（ポインター、フォーカス、押したとき）

MD3は、部品の状態を、中身（文字やアイコン）の色を決まった濃さで重ねた層で表します（https://m3.material.io/foundations/interaction/states/state-layers ）。

> The state layer is an overlay with a fixed opacity for each state and uses the same color as the content.
>
> 状態の層は、状態ごとに決まった濃さを持つ重ねの層で、中身と同じ色を使います。

| 状態 | MD3（仕様のサイト） | Material UI v9.6.0（ライト） |
| --- | --- | --- |
| ポインターを乗せたとき | 8% | `palette.action.hoverOpacity`が`0.04`。`palette.action.hover`は`rgba(0, 0, 0, 0.04)` |
| フォーカス | 10% | `palette.action.focusOpacity`が`0.12`。`palette.action.focus`は`rgba(0, 0, 0, 0.12)` |
| 押したとき | 10% | リップル（`currentColor`を濃さ`0.3`で広げる。`ButtonBase/TouchRipple.js`） |
| ドラッグ | 16% | 無い |

:::message
Material Webのトークン（`_md-sys-state.scss`、v0_192）では、フォーカスと押したときの濃さが`0.12`です。仕様のサイトの表（`0.1`）と合いません。この章は仕様のサイトの値を使います。
:::

MUIの部品が状態の色をどう作るかは、部品ごとに違います（v9.6.0のソースで確認）。

| 部品 | ポインターを乗せたときの地 |
| --- | --- |
| Button（`text`、`outlined`） | `palette[color].main`を`hoverOpacity`の濃さで。中身の色と同じで、MD3の考え方に近い |
| Button（`contained`） | `palette[color].dark`。重ねの層ではなく、別の色に替える |
| IconButton、Checkbox、Switch | `palette.action.active`か`palette[color].main`を`hoverOpacity`の濃さで |
| ToggleButton | `palette.text.primary`を`hoverOpacity`の濃さで |
| MenuItem、ListItemButton | `palette.action.hover`（固定の色） |

`palette.action.hover`は`hoverOpacity`から計算されません。v9.6.0の`createPalette`は、ライトの既定値として`hover: 'rgba(0, 0, 0, 0.04)'`と`hoverOpacity: 0.04`を別々に持っています。`hoverOpacity`だけを`0.08`にすると、Buttonは8%になり、MenuItemとListItemButtonは4%のまま残ります。

次の見本は、左が既定のテーマ、右が`hoverOpacity`と`focusOpacity`だけをMD3の値にしたテーマです。ポインターを乗せたときの地は見本では出せないので、部品のスタイルと同じ式で塗った箱で見せています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="MuiTypography-root x2">Default theme</code><div class="x3"><ul class="x4" role="menu" tabindex="-1"><li class="x5" tabindex="-1" role="menuitem">All tasks</li><li class="Mui-selected x5" tabindex="0" role="menuitem">Open (selected)</li><li class="Mui-focusVisible x5" tabindex="-1" role="menuitem">Done (focused)</li></ul></div><div class="x3"><div class="Mui-selected Mui-focusVisible x6" tabindex="0" role="button"><div class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">Selected and focused</span></div></div></div><div class="x9"><div class="xa"><div class="xb"></div><p class="MuiTypography-root xc">Button text, hover: primary 0.04</p></div><div class="xa"><div class="xd"></div><p class="MuiTypography-root xc">ListItemButton, hover: action.hover</p></div></div></div><div class="x1"><code class="MuiTypography-root x2">hoverOpacity 0.08, focusOpacity 0.1</code><div class="x3"><ul class="x4" role="menu" tabindex="-1"><li class="xe" tabindex="-1" role="menuitem">All tasks</li><li class="Mui-selected xe" tabindex="0" role="menuitem">Open (selected)</li><li class="Mui-focusVisible xe" tabindex="-1" role="menuitem">Done (focused)</li></ul></div><div class="x3"><div class="Mui-selected Mui-focusVisible xf" tabindex="0" role="button"><div class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">Selected and focused</span></div></div></div><div class="x9"><div class="xa"><div class="xg"></div><p class="MuiTypography-root xc">Button text, hover: primary 0.08</p></div><div class="xa"><div class="xd"></div><p class="MuiTypography-root xc">ListItemButton, hover: action.hover</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x9,.x1,.xa{display:flex}.x9,.x1{flex-direction:column}.x1{padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.xa{flex-direction:row;align-items:center}.x8,.x2,.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.xc{font-size:12px}.x3{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12)}.x4{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x5,.xe,.x6,.xf{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x5,.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6,.xf{display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-top:4px;padding-bottom:4px}.x7{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xb,.xd,.xg{width:32px;height:24px;border-radius:4px}.xb{background-color:rgba(25,118,210,0.04);border:1px solid;border-color:rgba(0,0,0,0.12)}.xd{background-color:rgba(0,0,0,0.04);border:1px solid;border-color:rgba(0,0,0,0.12)}.xg{background-color:rgba(103,80,164,0.08);border:1px solid;border-color:rgba(0,0,0,0.12)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:12px}.x5.Mui-selected{background-color:rgba(25,118,210,0.08)}.x5.Mui-selected.Mui-focusVisible{background-color:rgba(25,118,210,0.2)}.x5.Mui-focusVisible{background-color:rgba(0,0,0,0.12)}.x5 .MuiListItemText-root{margin-top:0;margin-bottom:0}.x6.Mui-selected{background-color:rgba(25,118,210,0.08)}.x6.Mui-selected.Mui-focusVisible{background-color:rgba(25,118,210,0.2)}.x6.Mui-focusVisible{background-color:rgba(0,0,0,0.12)}.MuiTypography-root:where(.x7 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x7 .MuiListItemText-secondary){display:block}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-top:8px}.xa>:not(style):not(style){margin:0}.xa>:not(style)~:not(style){margin-left:8px}.xe.Mui-selected{background-color:rgba(103,80,164,0.08)}.xe.Mui-selected.Mui-focusVisible{background-color:rgba(103,80,164,0.18)}.xe.Mui-focusVisible{background-color:rgba(0,0,0,0.12)}.xe .MuiListItemText-root{margin-top:0;margin-bottom:0}.xf.Mui-selected{background-color:rgba(103,80,164,0.08)}.xf.Mui-selected.Mui-focusVisible{background-color:rgba(103,80,164,0.18)}.xf.Mui-focusVisible{background-color:rgba(0,0,0,0.12)}</style>
```

```tsx:StateLayers.tsx
import Box from '@mui/material/Box';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, alpha, createTheme, useTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右: MD3 の状態の層の濃さ（ポインター 8%、フォーカス 10%）を hoverOpacity と focusOpacity に入れたテーマ。
// action.hover は hoverOpacity から計算されないので、既定の 4% のまま残る
const md3Opacity = createTheme({
  palette: {
    primary: { main: '#6750a4' },
    action: { hoverOpacity: 0.08, focusOpacity: 0.1 },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'hoverOpacity 0.08, focusOpacity 0.1', theme: md3Opacity },
];

// ポインターを乗せたときの地の色は見本では出せないので、部品のスタイルと同じ式で塗った箱で見せる
function Swatch({ label, color }: { label: string; color: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Box sx={{ width: 32, height: 24, borderRadius: 1, bgcolor: color, border: 1, borderColor: 'divider' }} />
      <Typography sx={{ fontSize: 12 }}>{label}</Typography>
    </Stack>
  );
}

function Swatches() {
  const theme = useTheme();
  const { action, primary } = theme.palette;
  return (
    <Stack spacing={1}>
      <Swatch label={`Button text, hover: primary ${action.hoverOpacity}`} color={alpha(primary.main, action.hoverOpacity)} />
      <Swatch label={`ListItemButton, hover: action.hover`} color={action.hover} />
    </Stack>
  );
}

export default function StateLayers() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Paper variant="outlined">
              <MenuList dense>
                <MenuItem>All tasks</MenuItem>
                <MenuItem selected>Open (selected)</MenuItem>
                <MenuItem className="Mui-focusVisible">Done (focused)</MenuItem>
              </MenuList>
            </Paper>
            <Paper variant="outlined">
              <ListItemButton selected className="Mui-focusVisible" sx={{ py: 0.5 }}>
                <ListItemText primary="Selected and focused" />
              </ListItemButton>
            </Paper>
            <Swatches />
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

`hover`と`focus`も同じ濃さで書きます。MD3の層の色は中身の色なので、文字の色（on surface、`#1d1b20`）を使います。

```ts
import { createTheme } from '@mui/material/styles';

export const stateTheme = createTheme({
  palette: {
    action: {
      hoverOpacity: 0.08,
      focusOpacity: 0.1,
      // hover と focus は hoverOpacity・focusOpacity から計算されないので、同じ濃さを自分で書く
      hover: 'rgba(29, 27, 32, 0.08)',
      focus: 'rgba(29, 27, 32, 0.1)',
    },
  },
});
```

`variant="contained"`のButtonのポインターの色は、`palette.primary.dark`を替えると変わります。MD3の8%の層に合わせるなら、`main`（`#6750a4`）に中身の色（`#ffffff`）を8%重ねた色を`dark`に渡します。ただし`dark`はほかの部品（`color="primary"`のChipの中のAvatarの地など）でも使われます。

押したときのリップルは、テーマの`components.MuiButtonBase.defaultProps.disableRipple`で消せます。ButtonBaseの型の説明には、リップルを消すとキーボードのフォーカスの見た目が既定では無くなるので、`.Mui-focusVisible`のスタイルを書くようにとあります（`ButtonBase/ButtonBase.d.ts`）。

### 文字の段階

MD3の文字の段階は、display、headline、title、body、labelの5つの役割に、それぞれlarge、medium、smallの3つの大きさを持つ15のスタイルです。Material 3 Expressiveで、太さを上げた強調のスタイル15個が足されました（https://m3.material.io/styles/typography/type-scale-tokens ）。MUIの`typography`は、h1〜h6、subtitle1・2、body1・2、button、caption、overlineの13のバリアントです。

基準の15のスタイルの値は次のとおりです（Material Webの`_md-sys-typescale.scss`）。字体は、display・headlineがbrand、title・body・labelがplainで、どちらも既定はRobotoです。

| MD3のスタイル | 大きさ | 行の高さ | 太さ | 近いMUIのバリアント（既定の大きさ） |
| --- | --- | --- | --- | --- |
| display large | 3.5625rem（57px） | 4rem | 400 | h2（3.75rem） |
| display medium | 2.8125rem（45px） | 3.25rem | 400 | h3（3rem） |
| display small | 2.25rem（36px） | 2.75rem | 400 | h4（2.125rem） |
| headline large | 2rem（32px） | 2.5rem | 400 | 無い |
| headline medium | 1.75rem（28px） | 2.25rem | 400 | 無い |
| headline small | 1.5rem（24px） | 2rem | 400 | h5（1.5rem） |
| title large | 1.375rem（22px） | 1.75rem | 400 | h6（1.25rem、太さ500） |
| title medium | 1rem（16px） | 1.5rem | 500 | subtitle1（1rem、太さ400） |
| title small | 0.875rem（14px） | 1.25rem | 500 | subtitle2（0.875rem、太さ500） |
| body large | 1rem（16px） | 1.5rem | 400 | body1（1rem） |
| body medium | 0.875rem（14px） | 1.25rem | 400 | body2（0.875rem） |
| body small | 0.75rem（12px） | 1rem | 400 | caption（0.75rem） |
| label large | 0.875rem（14px） | 1.25rem | 500 | button（0.875rem、大文字） |
| label medium | 0.75rem（12px） | 1rem | 500 | 無い |
| label small | 0.6875rem（11px） | 1rem | 500 | 無い |

MUIの部品は、決まったバリアントを読みます。Buttonは`typography.button`、MenuItemとListItemTextの主な文字は`body1`（`dense`のときは`body2`）を読みます。Chipの文字（13px）とTooltip（11px）は、`typography.pxToRem()`で計算した固定の大きさです。バリアントの名前をMD3の名前に増やしても、部品が読むバリアントは変わりません。

次の見本は、左が既定のテーマ、右がMD3の値を近い役目の既存のバリアントに入れたテーマです。名前はMUIのままなので、部品が読む文字もMD3の値になります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">Default theme</code><div><code class="x3">h5</code><h5 class="x4">Tasks</h5></div><div><code class="x3">h6</code><h6 class="x5">This week</h6></div><div><code class="x3">subtitle1</code><h6 class="x6">Write release notes</h6></div><div><code class="x3">body1</code><p class="x7">Assigned to Alex</p></div><div><code class="x3">body2</code><p class="x8">Due Friday, 3 subtasks</p></div><div><code class="x3">button</code><span class="x9">Add task</span></div><div><code class="x3">caption</code><span class="xa">Updated 2 hours ago</span></div></div><div class="x1"><code class="xb">MD3 baseline values</code><div><code class="xc">h5 = headline small</code><h5 class="xd">Tasks</h5></div><div><code class="xc">h6 = title large</code><h6 class="xe">This week</h6></div><div><code class="xc">subtitle1 = title medium</code><h6 class="xf">Write release notes</h6></div><div><code class="xc">body1 = body large</code><p class="xg">Assigned to Alex</p></div><div><code class="xc">body2 = body medium</code><p class="xh">Due Friday, 3 subtasks</p></div><div><code class="xc">button = label large</code><span class="xi">Add task</span></div><div><code class="xc">caption = body small</code><span class="xj">Updated 2 hours ago</span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{display:flex;flex-direction:column;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2,.x7,.x3,.x6,.x4,.x8,.xa,.x5,.x9,.xb,.xg,.xc,.xf,.xd,.xe,.xh,.xi,.xj{margin:0}.x2,.x7,.x3,.x6,.x4,.x8,.xa,.x5,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x7,.x3,.x6,.x4,.x8,.xa{font-weight:400}.x2,.x7,.x3,.x6{font-size:1rem}.x2,.x7,.x3{line-height:1.5;letter-spacing:0.00938em}.x2{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x7,.x3{display:block}.x3{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x6{line-height:1.75;letter-spacing:0.00938em;display:block}.x4{font-size:1.5rem;line-height:1.334;letter-spacing:0em;display:block}.x8{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block}.x5,.x9{font-weight:500}.x5{font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;display:block}.x9{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;display:block}.xb,.xg,.xc,.xf{font-size:1rem;line-height:1.5rem}.xb,.xg,.xc{font-weight:400;letter-spacing:0.03125rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xb{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.xg,.xc{display:block}.xc{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.xf{font-weight:500;letter-spacing:0.009375rem;font-family:"Roboto","Helvetica","Arial",sans-serif;display:block}.xd{font-size:1.5rem;line-height:2rem;font-weight:400;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;display:block}.xe{font-size:1.375rem;line-height:1.75rem;font-weight:400;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;display:block}.xh,.xi{font-size:0.875rem;line-height:1.25rem}.xh{font-weight:400;letter-spacing:0.015625rem;font-family:"Roboto","Helvetica","Arial",sans-serif;display:block}.xi{font-weight:500;letter-spacing:0.00625rem;text-transform:none;font-family:"Roboto","Helvetica","Arial",sans-serif;display:block}.xj{font-size:0.75rem;line-height:1rem;font-weight:400;letter-spacing:0.025rem;font-family:"Roboto","Helvetica","Arial",sans-serif;display:block}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:8px}</style>
```

```tsx:TypeScale.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme, TypographyVariant } from '@mui/material/styles';

// 右: MD3 の文字の段階（baseline）の値を、近い役目の既存のバリアントに入れたテーマ。
// 名前は MUI のまま（h5 に headline small の値、など）
const md3Type = createTheme({
  typography: {
    h5: { fontSize: '1.5rem', lineHeight: '2rem', fontWeight: 400, letterSpacing: 0 },
    h6: { fontSize: '1.375rem', lineHeight: '1.75rem', fontWeight: 400, letterSpacing: 0 },
    subtitle1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 500, letterSpacing: '0.009375rem' },
    body1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 400, letterSpacing: '0.03125rem' },
    body2: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 400, letterSpacing: '0.015625rem' },
    button: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 500, letterSpacing: '0.00625rem', textTransform: 'none' },
    caption: { fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 400, letterSpacing: '0.025rem' },
  },
});

const ROWS: { variant: TypographyVariant; md3: string; text: string }[] = [
  { variant: 'h5', md3: 'headline small', text: 'Tasks' },
  { variant: 'h6', md3: 'title large', text: 'This week' },
  { variant: 'subtitle1', md3: 'title medium', text: 'Write release notes' },
  { variant: 'body1', md3: 'body large', text: 'Assigned to Alex' },
  { variant: 'body2', md3: 'body medium', text: 'Due Friday, 3 subtasks' },
  { variant: 'button', md3: 'label large', text: 'Add task' },
  { variant: 'caption', md3: 'body small', text: 'Updated 2 hours ago' },
];

const COLUMNS: { label: string; theme: Theme; showMd3: boolean }[] = [
  { label: 'Default theme', theme: createTheme(), showMd3: false },
  { label: 'MD3 baseline values', theme: md3Type, showMd3: true },
];

export default function TypeScale() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme, showMd3 }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            {ROWS.map(({ variant, md3, text }) => (
              <Box key={variant}>
                <Typography component="code" sx={{ display: 'block', fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                  {showMd3 ? `${variant} = ${md3}` : variant}
                </Typography>
                <Typography variant={variant} sx={{ display: 'block' }}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

MD3の名前でも書きたいときは、型を足して独自のバリアントを作ります。部品の中の文字には効かないので、画面で直接使う文字のためのものです。

```ts
import { createTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    titleMedium: CSSProperties;
    labelLarge: CSSProperties;
  }
  interface TypographyVariantsOptions {
    titleMedium?: CSSProperties;
    labelLarge?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    titleMedium: true;
    labelLarge: true;
  }
}

export const typeTheme = createTheme({
  typography: {
    titleMedium: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 500, letterSpacing: '0.009375rem' },
    labelLarge: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 500, letterSpacing: '0.00625rem' },
    button: { textTransform: 'none', letterSpacing: '0.00625rem' },
  },
});
```

label smallは11pxです。画面の文字を12px以上にする決まりがあるプロジェクトでは、この段は使わないか、12pxにします。

### 部品の違い

MD3の部品の寸法と、v9.6.0の近い部品の寸法を並べました。MD3の値はMaterial Webのトークン（Material 3 Expressiveより前の基準の値）です。

| MD3の部品 | MD3の寸法と色 | Material UI v9.6.0の近い部品 | v9.6.0の寸法と色 |
| --- | --- | --- | --- |
| Button（filled） | 高さ40px、角は完全な丸、地はprimary、影なし | Button（`contained`） | 高さ36.5px（`padding: '6px 16px'`と行の高さ1.75）、角4px、地は`primary.main`、影は`shadows[2]` |
| Button（tonal、elevated） | tonalは地がsecondary container、elevatedは地がsurface container lowで影が高さ1 | 無い | `variant`を足すか`sx`で描く |
| FAB | 56px、角16px、地はprimary container、高さ3 | Fab | 56px、丸、地は`primary.main`（`color="primary"`のとき）、`shadows[6]` |
| Navigation bar | 高さ80px、地はsurface container、選択中のアイコンの後ろに64×32pxの印 | BottomNavigation | 高さ56px、選択中は文字とアイコンの色が`primary.main`になるだけ |
| Navigation rail | 画面の横に縦に並ぶナビゲーション | 無い | Drawerか、Listで作る |
| Segmented button（outlined） | 高さ40px、角は完全な丸、選択中の地はsecondary container | ToggleButtonGroup | 角は`shape.borderRadius`、選択中の地は`text.primary`を`selectedOpacity`の濃さで |
| Chip（filter chip） | 高さ32px、角8px | Chip | 高さ32px、角16px |
| TextField（outlined） | 高さ56px、角4px、枠はoutline | TextField（`outlined`） | 高さ56px、角4px、枠は`rgba(0, 0, 0, 0.23)` |
| Switch | 溝52×32px、つまみはオフで16px、オンで24px | Switch | 溝34×14px、つまみ20px（全体は58×38px） |
| Slider | 溝の高さ4px、つまみ20px | Slider | 溝の高さ4px、つまみ20px |
| Menu | 角4px、地はsurface container、高さ2 | Menu | 角4px、地は`background.paper`、`elevation`8 |
| Dialog | 角28px、地はsurface container high、高さ3 | Dialog | 角4px、地は`background.paper`、`elevation`24 |

Material 3 Expressiveで足された部品（Button groups、FAB menu、Loading indicator、Split button、Toolbars）と変わった部品（App bars、Common buttons、Navigation bar、Sliderなど）は、合わせて14で、公式ブログの一覧で確かめられます（https://m3.material.io/blog/building-with-m3-expressive ）。v9.6.0の`@mui/material`には、Navigation rail、Search、Split button、Loading indicator、Carouselという名前の部品はありません。Split buttonは公式のドキュメントのButtonGroupのページにデモとして載っています。FAB menuに近いものはSpeedDialです。

SwitchとNavigation barは、色だけでなく形が違います。テーマの`styleOverrides`で寸法を書き換えれば近づけられますが、つまみの大きさが状態で変わる動き（MD3のSwitch）のように、部品の中の要素の構造が要るものは、スタイルの上書きだけでは作れないことがあります。Navigation barの印をBottomNavigationで描いた例は「Material Design 3とMUI：いまの対応と見通し」にあります。

## テーマだけで寄せたときに起きること

上の節で確かめたことを、症状ごとにまとめます。

| 症状 | 原因（v9.6.0のソース） | 避け方 |
| --- | --- | --- |
| TextFieldのラベルの切り欠きが、角の曲線にかかる | 切り欠きの位置とラベルの位置が固定のpx（`NotchedOutline.js`の`padding: '0 8px'`、`InputLabel.js`の`translate(14px, -9px)`） | MD3でもTextFieldは4dp。`shape.borderRadius`を上げず、OutlinedInputの角を変えない |
| Menuの選択中の項目の地が、角の曲線で切られる | Popoverの面は`overflowX: 'hidden'`、MenuItemは角を持たない | Menuの角を4pxのままにする。MD3のMenuも4dp |
| 既存の`sx={{ borderRadius: 2 }}`が大きくなる | `sx`の数は`shape.borderRadius`の倍（`@mui/system/borders`） | `shape.borderRadius`を変えない。固定したいところは`'8px'`のように文字で書く |
| `variant="contained"`のButtonGroupの影の角が四角い | 影はグループの外側の箱に付き、箱の角は`shape.borderRadius` | `MuiButtonGroup`の`root`にも角を書く |
| `hoverOpacity`を変えても、MenuItemとListItemButtonの地が変わらない | `palette.action.hover`は固定の色で、`hoverOpacity`から計算されない | `hover`と`focus`も書く |
| ダークで面が白っぽく明るくなる | Paperの`--Paper-overlay`（`overlays`か`getOverlayAlpha()`） | Paperの`styleOverrides`で`backgroundImage: 'none'` |
| 独自の色を`color`に渡すと、ポインターの地や文字の色が無い | 独自の色は`augmentColor()`にかからず、`dark`と`contrastText`が作られない | `light`、`dark`、`contrastText`も渡す |
| 面の段を足したら、Buttonに知らない`color`のスタイルが増えた | `main`という名前の文字のキーを持つオブジェクトは、色として扱われる | 面の段のキーに`main`を使わない |
| Buttonの文字が大文字のまま | `typography.button.textTransform`が`uppercase` | `typography.button`の`textTransform: 'none'` |

## 寄せる範囲の決め方

テーマで寄せる範囲は、次の3つの段で考えると決めやすくなります。

1. 色だけ。MD3の配色を`palette`の既存のキーに入れる。部品の見た目の形は変わらないが、壊れるところもない。見本の「MD3 baseline colors in palette」がこの段
2. 色と形と文字。1に加えて、部品ごとの角、影の消し方、文字の段階を`components`と`typography`で変える。この章の表の「避け方」に従えば、見た目が崩れるところを避けられる
3. 部品の構造まで。tonalのButton、Navigation barの印、Switchの形など、MUIに無い形をスタイルの上書きや独自の部品で作る。MUIのクラス名と中の要素の構造に頼るので、MUIを更新するたびに見本と見比べる必要がある

デザインの担当者がMD3の見た目にどこまで近づけたいかと、MUIを更新するときに見直せる手間を比べて段を選びます。2の段で、MD3の配色、丸いButton、影の少ない面、大文字でない文字が揃います。

---
title: "MUIリセット：リップル・動き・文字"
---

この章では、押したときに広がる波紋（リップル）を止める方法、止めたときに無くなるキーボードのフォーカスの表示を補う方法、開閉や色の変化の動きを短くする方法、ボタンの大文字とツールチップの小さい文字を直す方法を説明します。読み終えると、これらを`createTheme()`の設定で書けるようになり、リップルを止めてもキーボードで操作できる画面を保てます。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`ripple`、`motion`、`text`のレシピと同じ値です。

## 得るものと失うもの

| 直すこと | 得るもの | 失うもの |
| --- | --- | --- |
| リップルを止める | 押すたびの波紋（550ms）が無くなる。`focusVisible`を入れると、キーボードのフォーカスがどの部品でも同じ輪郭で見える | 押した場所と、押せたことを示す動き。ChipやMenuItemの、フォーカスしたときの半透明の地 |
| 動きを短くする | 開閉の待ち時間が短くなる（Dialogが開く動きは225msから150ms）。OSで動きを減らす設定にしている人には、動きを止める | 動きが見える時間。SnackbarとDrawerの出入り、ボタンの色の変化も一緒に短くなる |
| 文字を直す | ボタンとタブの文字が、書いたとおりの大文字と小文字で出る。Tooltipの文字が11pxから12pxになる | 大文字のボタンの見た目。ボタンとタブの幅が変わる |

リップルを止めると、Buttonを押した瞬間の表示は、`contained`のButtonの影の変化だけになります（`disableElevation`を付けていると、それも無くなります）。ポインターを乗せたときの地の色の変化は残ります。

## リップルを止める

### 止め方

リップルは、ButtonBaseの中の`TouchRipple`が描きます。Button、IconButton、Checkbox、Radio、Switch、Tab、ToggleButton、MenuItem、ListItemButton、クリックできるChipなど、ButtonBaseを使う部品のすべてに出ます。広がる動きの長さは、`TouchRipple`の中の定数で550msです。

公式の「FAQ」のページ（https://mui.com/material-ui/getting-started/faq/ ）にあるとおり、`MuiButtonBase`の`defaultProps`で`disableRipple`を既定にすると、アプリ全体のリップルが止まります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
});
```

### 止めると、キーボードのフォーカスの表示が無くなる

ButtonBaseは、自分のスタイルで`outline: 0`を指定し、ブラウザーのフォーカスの線を消しています。代わりに、キーボードでフォーカスしたとき（`.Mui-focusVisible`のクラスが付いたとき）に、リップルを脈打たせてフォーカスを表します。ButtonBaseの型の宣言にも、リップルを止めると`:focus-visible`のスタイルが無くなるので、`.Mui-focusVisible`のクラスで別に表示を付けるように、という注意があります。

v9.6.0の既定のテーマ（`focusVisible`を指定しないテーマ）でリップルを止めたとき、キーボードでフォーカスした部品は次のようになります。

| 部品 | フォーカスの表示 |
| --- | --- |
| Button（`contained`） | `shadows[6]`の影。`disableElevation`を付けていると無し |
| Button（`outlined`、`text`）、IconButton、Checkbox、Tab | 無し |
| Chip、MenuItem、ListItemButton、AccordionSummary、PaginationItem、CardActionArea、Autocompleteの選択肢、Sliderのつまみ | 自分のスタイルの半透明の地が残る |

「MUIリセット：影を輪郭に替え、角をそろえる」の章の設定でButtonに`disableElevation`を付けると、`contained`のButtonも表示が無くなります。マウスを使わずにキーボードで操作する人は、どこにフォーカスがあるか分からなくなります。リップルを止めるときは、次の節の表示を必ず入れます。

### テーマのfocusVisibleで輪郭を出す

v9.4から、テーマに`focusVisible: true`を指定すると、ButtonBaseを使う部品に、キーボードでフォーカスしたときの輪郭が付きます。公式の「Focus visible」のページ（https://mui.com/material-ui/customization/focus-visible/ ）の説明と、v9.6.0のソースで確かめた既定の輪郭は次のとおりです。

- `outline`の`2px solid`、色は`palette.primary.main`、`outlineOffset`は2px（部品の外側に描く）
- Tabのように、外に描くと切れてしまう部品は、内側に描く
- Chip、MenuItem、ListItemButtonなどの半透明の地のフォーカスのスタイルは取り除かれ、どの部品も同じ輪郭になる
- AppBar、Alert、SnackbarContentの中の部品には、色の付いた地の上でも見えるように、`box-shadow`の層が足される

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  focusVisible: true,
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
});
```

次の見本は、リップルを止めただけのテーマと、`focusVisible: true`を足したテーマです。すべての部品に、キーボードでフォーカスした状態のクラス（`Mui-focusVisible`）を最初から付けて描いています。左ではButtonとIconButtonとCheckboxとTabにフォーカスの表示が無く、Chipだけ地が濃くなっています。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">disableRipple only</code><div class="x9"><span class="Mui-focusVisible x0" role="button" style="text-align: center;">Save</span><span class="Mui-focusVisible x1" role="button" style="text-align: center;">Cancel</span><span class="Mui-focusVisible x2" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><div class="x9"><span class="Mui-checked Mui-focusVisible xb"><input data-indeterminate="false" aria-label="Done" class="xc" type="checkbox" checked="" style=""><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><div class="Mui-focusVisible xd" tabindex="0" role="button"><span class="xe">Open</span></div></div><div class="xf"><div class="xg" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xh"><span class="Mui-selected Mui-focusVisible xi" role="tab" aria-selected="true">All</span><span class="xi" role="tab" aria-selected="false">Mine</span></div><span class="xj" style="left: 0px; width: 90px;"></span></div></div></div><div class="x7"><code class="x8">disableRipple + focusVisible: true</code><div class="x9"><span class="Mui-focusVisible x3" role="button" style="text-align: center;">Save</span><span class="Mui-focusVisible x4" role="button" style="text-align: center;">Cancel</span><span class="Mui-focusVisible x5" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><div class="x9"><span class="Mui-checked Mui-focusVisible xk"><input data-indeterminate="false" aria-label="Done" class="xc" type="checkbox" checked="" style=""><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><div class="Mui-focusVisible xl" tabindex="0" role="button"><span class="xe">Open</span></div></div><div class="xf"><div class="xg" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xh"><span class="Mui-selected Mui-focusVisible xm" role="tab" aria-selected="true">All</span><span class="xm" role="tab" aria-selected="false">Mine</span></div><span class="xj" style="left: 0px; width: 90px;"></span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x3,.x1,.x4{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0,.x3{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:none}.x1,.x4{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);box-shadow:none}.x2,.x5,.xb,.xk,.xd,.xl,.xi,.xm{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x2,.x5{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:rgba(0,0,0,0.54)}.xb,.xk,.xd,.xl,.xi,.xm{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xb,.xk{padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.xd,.xl{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xi,.xm{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.mui-demo{justify-content:center;padding:24px;display:flex}.xh,.x6,.x9,.x7{display:flex}.x6,.x9{flex-direction:row}.x6{gap:calc(2 * var(--mui-spacing));width:100%}.x9{align-items:center}.x7{flex-direction:column;flex:1;min-width:0;align-items:flex-start;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x8{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc,.xj{position:absolute}.xc{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xj{height:2px;bottom:0;width:100%;background-color:#1976d2}.xe,.xf{overflow:hidden}.xe{text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xf{min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.xg{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:16px}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-left:16px}.x0.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.x0.Mui-focusVisible{box-shadow:none}.x1.Mui-focusVisible{box-shadow:none}.xb.Mui-checked{color:#1976d2}.xd.Mui-focusVisible{background-color:rgba(0,0,0,0.2)}.xi.Mui-selected{color:#1976d2}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{box-shadow:var(--_focusVisible-shadow,0 0)}.x4.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x4.Mui-focusVisible{box-shadow:var(--_focusVisible-shadow,0 0)}.x5.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xk.Mui-focusVisible svg:first-of-type{border-radius:4px;outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xk.Mui-checked{color:#1976d2}.xl.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xm.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xm.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:-6px;box-shadow:inset var(--_focusVisible-shadow,0 0)}.xm.Mui-selected{color:#1976d2}</style>
```

:::details FocusRing.tsx（コード、79行）
```tsx:FocusRing.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// どちらもリップルを止めている。左はそれだけ、右はテーマの focusVisible で輪郭を出す（ripple レシピ）。
// キーボードでフォーカスした状態（Mui-focusVisible）を、すべての部品に最初から付けて描く
const noRipple = {
  MuiButtonBase: { defaultProps: { disableRipple: true } },
  MuiButton: { defaultProps: { disableElevation: true } },
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'disableRipple only', theme: createTheme({ components: noRipple }) },
  { label: 'disableRipple + focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
];

const FOCUSED = 'Mui-focusVisible';

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品を、上下の中央をそろえて横に並べる
const PartRow = styled(Stack)({
  alignItems: 'center',
});

export default function FocusRing() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <PartRow direction="row" spacing={2}>
              <Button variant="contained" className={FOCUSED}>
                Save
              </Button>
              <Button variant="outlined" className={FOCUSED}>
                Cancel
              </Button>
              <IconButton aria-label="Delete task" className={FOCUSED}>
                <DeleteIcon />
              </IconButton>
            </PartRow>
            <PartRow direction="row" spacing={2}>
              <Checkbox defaultChecked className={FOCUSED} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Chip label="Open" onClick={() => {}} className={FOCUSED} />
            </PartRow>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" className={FOCUSED} />
              <Tab label="Mine" />
            </Tabs>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 輪郭の形を変える

`focusVisible`にオブジェクトを渡すと、既定の輪郭に合わせて変えられます。次の例は、公式のページの例と同じ形です（色は見本に合わせて変えています）。

```ts
import { createTheme } from '@mui/material/styles';

// 色だけを変える。幅と離す長さは2pxのまま
const recolored = createTheme({
  focusVisible: { outlineColor: '#7b1fa2' },
});

// 内側の白い線と、外側の濃い色の線の2色にする。どの地の上でも見える
const twoTone = createTheme({
  focusVisible: {
    outlineColor: '#ffffff',
    outlineOffset: 0,
    boxShadow: '0 0 0 4px #193146',
  },
});

// outline を見えなくして、box-shadow だけで描く
const shadowOnly = createTheme({
  focusVisible: {
    outlineColor: 'transparent',
    boxShadow: '0 0 0 3px #1976d2',
  },
});
```

`outline`を消すときは、`outline: 'none'`ではなく`outlineColor: 'transparent'`にします。公式のページは、強制カラーモード（Windowsのハイコントラストなど）ではブラウザーが`box-shadow`を消し、透明にした`outline`をシステムの色で描くので、フォーカスの表示が残る、と説明しています。`boxShadow`はコンマで区切った複数の値にしないでください。内側に描く部品では、最初の値だけが内側に向きます。

```html-embed
<div class="mui-demo"><div class="x8"><div class="x9"><code class="xa">focusVisible: true</code><div class="xb"><span class="Mui-focusVisible x0" role="button" style="text-align: center;">Save</span><span class="Mui-focusVisible x1" role="button" style="text-align: center;">Cancel</span><span class="Mui-checked Mui-focusVisible xc"><input data-indeterminate="false" aria-label="Done" class="xd" type="checkbox" checked="" style=""><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></div><div class="x9"><code class="xa">outlineColor: '#7b1fa2'</code><div class="xb"><span class="Mui-focusVisible x2" role="button" style="text-align: center;">Save</span><span class="Mui-focusVisible x3" role="button" style="text-align: center;">Cancel</span><span class="Mui-checked Mui-focusVisible xf"><input data-indeterminate="false" aria-label="Done" class="xd" type="checkbox" checked="" style=""><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></div><div class="x9"><code class="xa">outline + boxShadow</code><div class="xb"><span class="Mui-focusVisible x4" role="button" style="text-align: center;">Save</span><span class="Mui-focusVisible x5" role="button" style="text-align: center;">Cancel</span><span class="Mui-checked Mui-focusVisible xg"><input data-indeterminate="false" aria-label="Done" class="xd" type="checkbox" checked="" style=""><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></div><div class="x9"><code class="xa">boxShadow only</code><div class="xb"><span class="Mui-focusVisible x6" role="button" style="text-align: center;">Save</span><span class="Mui-focusVisible x7" role="button" style="text-align: center;">Cancel</span><span class="Mui-checked Mui-focusVisible xh"><input data-indeterminate="false" aria-label="Done" class="xd" type="checkbox" checked="" style=""><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x2,.x4,.x6,.x1,.x3,.x5,.x7{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0,.x2,.x4,.x6{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1,.x3,.x5,.x7{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x8{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mui-spacing)}.x9,.xb{display:flex}.x9{flex-direction:column;min-width:0;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.xb{flex-direction:row;align-items:center}.xa{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.xc,.xf,.xg,.xh{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.xd{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-top:12px}.xb>:not(style):not(style){margin:0}.xb>:not(style)~:not(style){margin-left:16px}.x0.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x0.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),var(--_focusVisible-shadow,0 0)}.x1.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xc.Mui-focusVisible svg:first-of-type{border-radius:4px;outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xc.Mui-checked{color:#1976d2}.x2.Mui-focusVisible{outline-style:solid;outline-color:#7b1fa2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x2.Mui-focusVisible{outline-style:solid;outline-color:#7b1fa2;outline-width:2px;outline-offset:2px;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{outline-style:solid;outline-color:#7b1fa2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xf.Mui-focusVisible svg:first-of-type{border-radius:4px;outline-style:solid;outline-color:#7b1fa2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xf.Mui-checked{color:#1976d2}.x4.Mui-focusVisible{outline-style:solid;outline-color:#ffffff;outline-width:2px;outline-offset:0;box-shadow:0 0 0 4px #193146}.x4.Mui-focusVisible{outline-style:solid;outline-color:#ffffff;outline-width:2px;outline-offset:0;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),0 0 0 4px #193146}.x5.Mui-focusVisible{outline-style:solid;outline-color:#ffffff;outline-width:2px;outline-offset:0;box-shadow:0 0 0 4px #193146}.xg.Mui-focusVisible svg:first-of-type{border-radius:4px;outline-style:solid;outline-color:#ffffff;outline-width:2px;outline-offset:0;box-shadow:0 0 0 4px #193146}.xg.Mui-checked{color:#1976d2}.x6.Mui-focusVisible{outline-style:solid;outline-color:transparent;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 3px #1976d2}.x6.Mui-focusVisible{outline-style:solid;outline-color:transparent;outline-width:2px;outline-offset:2px;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),0 0 0 3px #1976d2}.x7.Mui-focusVisible{outline-style:solid;outline-color:transparent;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 3px #1976d2}.xh.Mui-focusVisible svg:first-of-type{border-radius:4px;outline-style:solid;outline-color:transparent;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 3px #1976d2}.xh.Mui-checked{color:#1976d2}</style>
```

:::details FocusRingStyles.tsx（コード、81行）
```tsx:FocusRingStyles.tsx
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const noRipple = { MuiButtonBase: { defaultProps: { disableRipple: true } } };

// focusVisible に渡す値ごとの輪郭。どれもキーボードでフォーカスした状態を最初から描く
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
  {
    label: "outlineColor: '#7b1fa2'",
    theme: createTheme({ focusVisible: { outlineColor: '#7b1fa2' }, components: noRipple }),
  },
  {
    label: 'outline + boxShadow',
    theme: createTheme({
      focusVisible: { outlineColor: '#ffffff', outlineOffset: 0, boxShadow: '0 0 0 4px #193146' },
      components: noRipple,
    }),
  },
  {
    label: 'boxShadow only',
    theme: createTheme({
      focusVisible: { outlineColor: 'transparent', boxShadow: '0 0 0 3px #1976d2' },
      components: noRipple,
    }),
  },
];

// 輪郭の形を2列に並べる
const StyleGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品を、上下の中央をそろえて横に並べる
const PartRow = styled(Stack)({
  alignItems: 'center',
});

export default function FocusRingStyles() {
  return (
    <StyleGrid>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <PartRow direction="row" spacing={2}>
              <Button variant="contained" className="Mui-focusVisible">
                Save
              </Button>
              <Button variant="outlined" className="Mui-focusVisible">
                Cancel
              </Button>
              <Checkbox defaultChecked className="Mui-focusVisible" slotProps={{ input: { 'aria-label': 'Done' } }} />
            </PartRow>
          </Surface>
        </ThemeProvider>
      ))}
    </StyleGrid>
  );
}
```
:::

### v9.4より前のバージョン

テーマの`focusVisible`はv9.4からです。それより前のバージョンでは、`.Mui-focusVisible`のクラスに輪郭を書きます。道具の`mui-migrate modernize`は、プロジェクトに入っている`@mui/material`のバージョンを読み、v9.4より前か、バージョンが分からないときは、この書き方を出します（`--focus-ring css`）。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: ({ theme }) => ({
          '&.Mui-focusVisible': {
            outline: `2px solid ${(theme.vars || theme).palette.primary.main}`,
            outlineOffset: 2,
          },
        }),
      },
    },
  },
});
```

この書き方では、Checkboxの輪郭はアイコンではなく、まわりの余白を含む箱（38pxや42px）に付きます。Tabの輪郭は外側に描かれ、Tabsの`overflow`で切れることがあります。v9.4以降なら、テーマの`focusVisible`を使います。

## 動きを短くする

### 動きの長さを決めているところ

部品の動きの長さは、`theme.transitions.duration`の7つの値で決まります。

| キー | 既定値 | 使う部品の例 |
| --- | --- | --- |
| `shortest` | 150ms | IconButtonの地の色 |
| `shorter` | 200ms | InputLabelの移動、Tooltipの表示、フォーカスのリップルの脈打ち |
| `short` | 250ms | Buttonの地の色、影、枠の色 |
| `standard` | 300ms | `transitions.create()`の既定 |
| `complex` | 375ms | |
| `enteringScreen` | 225ms | Dialogが開くとき（Fade） |
| `leavingScreen` | 195ms | Dialogが閉じるとき（Fade） |

キーごとの使われ方は「テーマのキー：transitions」の章にあります。

MenuとPopoverの開閉は、この値を使いません。`transitionDuration`の既定値が`'auto'`で、中身の高さから`transitions.getAutoHeightDuration()`で長さを計算します（高さ200pxで281ms）。Accordionの開閉も同じ計算です。

### 短くする

`motion`のレシピは、`duration`の値を短くし、MenuとPopoverの開閉の長さを`defaultProps`で決めます。値は、既定の値のおよそ3分の2にしたものです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: {
      shortest: 100,
      shorter: 120,
      short: 150,
      standard: 200,
      complex: 250,
      enteringScreen: 150,
      leavingScreen: 120,
    },
  },
  components: {
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
});
```

`transitions`は、`createTheme()`の1つめの引数に書きます。`createTheme(base, { transitions: … })`のように2つめ以降に書くと、`theme.transitions.duration`の値は変わりますが、長さを渡さずに`transitions.create()`を呼ぶ部品（Paperの影、Chipの地の色の変化など）は300msのまま残ります。

`MuiMenu`と`MuiPopover`の両方に書くのは、MenuがPopoverを使うときに、自分の`transitionDuration`（既定は`'auto'`）をPopoverに渡すためです。Selectの一覧はMenuなので、`MuiMenu`の設定で短くなります。

`motion.reducedMotion`を`'system'`にすると、OSの設定で動きを減らすように求めている人（`prefers-reduced-motion: reduce`）には、部品の動きが止まります。開閉はすぐに切り替わり、リップルの動きも止まります。`motion.reducedMotion`はv9.1からです。くわしくは「テーマのキー：transitions」の章にあります。

### 止める

動きをすべて止めるときは、公式の「FAQ」のページにあるとおり、`transitions.create`を`'none'`を返す関数に置き換えます。部品のCSSの`transition`が`none`になります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  transitions: {
    create: () => 'none',
  },
});
```

FadeとGrowも、要素に付ける`transition`を`transitions.create()`で作るので、すぐに切り替わって見えます。ただし、閉じた要素を取り除くまでの待ち時間（`timeout`）は`duration`の値のままです。待ち時間も0にしたいときは、`motion: { reducedMotion: 'always' }`を使います。Fade、Grow、Slide、Zoom、Collapseの長さと遅れが0になります。

## ボタンの大文字をやめる

`typography.button`の既定値は、`textTransform: 'uppercase'`と`letterSpacing: '0.02857em'`です。v9.6.0でこのバリアントを読む部品は、Button、Tab、ToggleButton、Fabです。`text`のレシピは、大文字をやめ、字間を0にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
});
```

大文字は英語の文字の幅を広げます。日本語の文字は大文字にならないので、日本語のボタンの見た目は変わりませんが、英語と混ざったラベル（「CSVを出力」など）の英字が大文字になるのを止められます。大文字をやめるとボタンとタブの幅が少し狭くなるので、幅をそろえて並べている画面を確かめます。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">Default (uppercase)</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Add task</span><span class="x1" role="button" style="text-align: center;">Export CSV</span><span class="x2" role="button" style="text-align: center;">Show details</span></div><div class="xa"><div class="xb" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xc"><span class="Mui-selected xd" role="tab" aria-selected="true">All tasks</span><span class="xd" role="tab" aria-selected="false">Assigned to me</span></div><span class="xe" style="left: 0px; width: 108.516px;"></span></div></div><div role="group" class="xf" aria-label="View"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xg" aria-pressed="true" role="button" style="text-align: center;">List view</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xg" aria-pressed="false" role="button" style="text-align: center;">Board view</span></div><span class="xh" role="button" style="text-align: center;"><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg>New task</span></div><div class="x7"><code class="x8">textTransform: 'none'</code><div class="x9"><span class="x3" role="button" style="text-align: center;">Add task</span><span class="x4" role="button" style="text-align: center;">Export CSV</span><span class="x5" role="button" style="text-align: center;">Show details</span></div><div class="xa"><div class="xb" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xc"><span class="Mui-selected xj" role="tab" aria-selected="true">All tasks</span><span class="xj" role="tab" aria-selected="false">Assigned to me</span></div><span class="xe" style="left: 0px; width: 90px;"></span></div></div><div role="group" class="xf" aria-label="View"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xk" aria-pressed="true" role="button" style="text-align: center;">List view</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xk" aria-pressed="false" role="button" style="text-align: center;">Board view</span></div><span class="xl" role="button" style="text-align: center;"><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg>New task</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2,.x3,.x4,.x5{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none}.x0,.x1,.x2{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x3,.x4,.x5{text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;min-width:64px}.x3{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x4{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x5{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.xc,.x6,.x9,.x7{display:flex}.x6,.x9{flex-direction:row}.x6{gap:calc(2 * var(--mui-spacing));width:100%}.x9{gap:8px;flex-wrap:wrap}.x7{flex-direction:column;flex:1;min-width:0;align-items:flex-start;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x8{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.xa{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.xb{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.xd,.xg,.xh,.xj,.xk,.xl,.xf{display:inline-flex}.xd,.xg,.xh,.xj,.xk,.xl{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xd,.xg,.xh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem}.xd{line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.xg,.xh{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase}.xg{border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xh{min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#e0e0e0;width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:#fff;background-color:#1976d2}.xj,.xk,.xl{text-transform:none;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem}.xj{line-height:1.25;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.xk,.xl{line-height:1.75}.xk{border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xl{min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#e0e0e0;width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:#fff;background-color:#1976d2}.xf{border-radius:4px}.xe{position:absolute;height:2px;bottom:0;width:100%;background-color:#1976d2}.xi{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;margin-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:16px}.xd.Mui-selected{color:#1976d2}.xf .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xf .MuiToggleButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.xf .MuiToggleButtonGroup-lastButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xg.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xj.Mui-selected{color:#1976d2}.xk.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}</style>
```

:::details ButtonText.tsx（コード、77行）
```tsx:ButtonText.tsx
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// typography.button を読む部品（Button、Tab、ToggleButton、Fab）は、ここを変えるとまとめて変わる。text レシピと同じ値
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default (uppercase)', theme: createTheme() },
  {
    label: "textTransform: 'none'",
    theme: createTheme({ typography: { button: { textTransform: 'none', letterSpacing: 0 } } }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときに折り返すボタンの並び
const ButtonRow = styled(Stack)({
  flexWrap: 'wrap',
});

// Fabの文字の前に置くアイコン
const LeadingIcon = styled(AddIcon)(({ theme }) => ({
  marginRight: theme.spacing(1),
}));

export default function ButtonText() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <ButtonRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Export CSV</Button>
              <Button>Show details</Button>
            </ButtonRow>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All tasks" />
              <Tab label="Assigned to me" />
            </Tabs>
            <ToggleButtonGroup size="small" value="list" aria-label="View">
              <ToggleButton value="list">List view</ToggleButton>
              <ToggleButton value="board">Board view</ToggleButton>
            </ToggleButtonGroup>
            <Fab variant="extended" size="medium" color="primary">
              <LeadingIcon />
              New task
            </Fab>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## 文字の大きさと字間

### 全体の文字の大きさ

`typography.fontSize`（既定は14）を変えると、`typography`のすべてのバリアントが`fontSize / 14`の割合で変わります。13にするとcaptionが約11.1pxになり、12pxを下回ります。部品を小さくしたいときは、文字ではなく部品の大きさ（「MUIリセット：大きさを詰める」）で詰めます。

### 字間

`typography`のバリアントは、それぞれ`letterSpacing`を`em`で持っています（body1は`0.00938em`、body2は`0.01071em`、captionは`0.03333em`）。日本語の文字に字間を付けたくないときは、バリアントごとに`letterSpacing: 0`を書きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    body1: { letterSpacing: 0 },
    body2: { letterSpacing: 0 },
    caption: { letterSpacing: 0 },
    button: { textTransform: 'none', letterSpacing: 0 },
  },
});
```

### Tooltipの文字

Tooltipの吹き出しの文字は、`pxToRem(11)`（11px）で、`typography`のバリアントを使いません。タッチで開いたときだけ14pxになります。`text`のレシピは、`MuiTooltip`の`tooltip`のスロットを12px（`0.75rem`）にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiTooltip: {
      styleOverrides: { tooltip: { fontSize: '0.75rem' } },
    },
  },
});
```

Tooltipは別の場所に描かれる部品なので、この章には見本を入れていません。

## 確かめること

- マウスを使わずに、キーボードの`Tab`と矢印のキーだけで画面を操作して、どの部品にフォーカスがあるかが見えるか
- AppBarの中や、色の付いた地の上のボタンで、フォーカスの輪郭が見えるか
- OSの動きを減らす設定を切り替えて、`motion.reducedMotion: 'system'`のとおりに部品の動きが止まるか。Chromeの開発者ツールの「Rendering」のパネルの`prefers-reduced-motion`でも切り替えられる
- ボタンやタブの幅が変わって、折り返しやはみ出しが出ていないか

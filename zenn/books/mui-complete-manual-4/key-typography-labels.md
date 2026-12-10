---
title: "テーマのキー：typographyのbutton・caption・overline・inherit"
---

`typography.button`、`caption`、`overline`は、ボタンの文字、補足の小さい文字、項目名のような大文字の文字のスタイルです。`typography.inherit`は、親の文字のスタイルをそのまま受け継ぐための値です。この章では、この4つの下のキーを1つずつ説明し、最後に独自のバリアントの足し方を説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.button.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.button.fontWeight` | `500` | ライトと同じ | なし |
| `typography.button.fontSize` | `0.875rem` | ライトと同じ | なし |
| `typography.button.lineHeight` | `1.75` | ライトと同じ | なし |
| `typography.button.letterSpacing` | `0.02857em` | ライトと同じ | なし |
| `typography.button.textTransform` | `uppercase` | ライトと同じ | なし |
| `typography.caption.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.caption.fontWeight` | `400` | ライトと同じ | なし |
| `typography.caption.fontSize` | `0.75rem` | ライトと同じ | なし |
| `typography.caption.lineHeight` | `1.66` | ライトと同じ | なし |
| `typography.caption.letterSpacing` | `0.03333em` | ライトと同じ | なし |
| `typography.overline.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.overline.fontWeight` | `400` | ライトと同じ | なし |
| `typography.overline.fontSize` | `0.75rem` | ライトと同じ | なし |
| `typography.overline.lineHeight` | `2.66` | ライトと同じ | なし |
| `typography.overline.letterSpacing` | `0.08333em` | ライトと同じ | なし |
| `typography.overline.textTransform` | `uppercase` | ライトと同じ | なし |
| `typography.inherit.fontFamily` | `inherit` | ライトと同じ | なし |
| `typography.inherit.fontWeight` | `inherit` | ライトと同じ | なし |
| `typography.inherit.fontSize` | `inherit` | ライトと同じ | なし |
| `typography.inherit.lineHeight` | `inherit` | ライトと同じ | なし |
| `typography.inherit.letterSpacing` | `inherit` | ライトと同じ | なし |

```html-embed
<div class="tk"><div class="t"><span class="meta">button　0.875rem / 太さ 500 / 行の高さ 1.75 / 字間 0.02857em</span><span class="s" style="font-size:0.875rem;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase">Heading button 見出し</span></div><div class="t"><span class="meta">caption　0.75rem / 太さ 400 / 行の高さ 1.66 / 字間 0.03333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:1.66;letter-spacing:0.03333em">Heading caption 見出し</span></div><div class="t"><span class="meta">overline　0.75rem / 太さ 400 / 行の高さ 2.66 / 字間 0.08333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase">Heading overline 見出し</span></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme="dark"] .tk .t{border-color:#3a414b}.tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}.tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}</style>
```

`typography`はライトとダークで同じ値です。

## 既定値の決まり方

`button`、`caption`、`overline`は、`createTypography()`（`@mui/material/styles/createTypography.js`）が次の値から作ります。大きさと字間はMaterial Designの仕様のpxの値です。

| バリアント | 太さ | 大きさ（px） | 行の高さ | 字間（px） | 大文字 |
| --- | --- | --- | --- | --- | --- |
| `button` | `fontWeightMedium` | 14 | 1.75 | 0.4 | あり |
| `caption` | `fontWeightRegular` | 12 | 1.66 | 0.4 | なし |
| `overline` | `fontWeightRegular` | 12 | 2.66 | 1 | あり |

- `fontFamily`は`typography.fontFamily`の値
- `fontSize`は`pxToRem(大きさ)`。既定では「大きさ ÷ 16」のremです
- `letterSpacing`は「字間 ÷ 大きさ」を小数5桁に丸めたem。`typography.fontFamily`が既定値のときだけ付きます
- 大文字の「あり」は、`textTransform: 'uppercase'`が付くことを表します。`caption`には`textTransform`のキーがありません

`inherit`だけは計算されず、5つのキーがすべて`'inherit'`の文字列です。

## Typographyでの要素

| `variant` | 既定の要素（`variantMapping`） |
| --- | --- |
| `button` | `<span>` |
| `caption` | `<span>` |
| `overline` | `<span>` |
| `inherit` | `<p>` |

`button`、`caption`、`overline`はTypographyの`variantMapping`の既定値に無いので、`<span>`になります。`<span>`は行の中の要素なので、`caption`を段落として置くときは`component="p"`を渡すか、`display: 'block'`を当てます。

## `typography.button`

ボタンの文字のバリアントです。v9.6.0では、Button、Fab、Tab、ToggleButtonが、このバリアントのスタイルをそのまま根の要素に当てます。

- Buttonは、`size="small"`のとき`pxToRem(13)`、`size="large"`のとき`pxToRem(15)`で大きさを上書きします。`button.fontSize`が効くのは`size="medium"`（既定）のときだけです
- ToggleButtonも、`small`で13px、`large`で15pxに上書きします
- Tabは、`lineHeight`を`1.25`に上書きします。`wrapped`のときは大きさを`pxToRem(12)`に上書きします

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><p class="x8">Default theme</p><div class="x9"><span class="x0" role="button" style="text-align: center;">Add task</span><span class="x1" role="button" style="text-align: center;">Cancel</span><span class="x2" role="button" style="text-align: center;">Small</span><span class="xa" role="button" style="text-align: center;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg>New task</span></div><div class="xc"><div class="xd" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="xe"><span class="Mui-selected xf" role="tab" aria-selected="true">All tasks</span><span class="xf" role="tab" aria-selected="false">Mine</span></div><span class="xg" style="left: 0px; width: 108.516px;"></span></div></div><div role="group" class="xh" aria-label="Layout"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xi" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xi" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div><div class="x7"><p class="x8">button: textTransform 'none', fontWeight 600</p><div class="x9"><span class="x3" role="button" style="text-align: center;">Add task</span><span class="x4" role="button" style="text-align: center;">Cancel</span><span class="x5" role="button" style="text-align: center;">Small</span><span class="xj" role="button" style="text-align: center;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg>New task</span></div><div class="xc"><div class="xd" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="xe"><span class="Mui-selected xk" role="tab" aria-selected="true">All tasks</span><span class="xk" role="tab" aria-selected="false">Mine</span></div><span class="xg" style="left: 0px; width: 90px;"></span></div></div><div role="group" class="xh" aria-label="Layout"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xl" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xl" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2,.x3,.x4,.x5{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none}.x0,.x1,.x2{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0,.x1{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.x3,.x4,.x5{text-transform:none;font-weight:600;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif}.x3,.x4{font-size:0.875rem;line-height:1.75;min-width:64px}.x3{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x4{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x5{line-height:1.75;min-width:64px;border:0px;border-radius:4px;color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.xe,.x6,.x9{display:flex}.x6{flex-direction:column;width:100%;max-width:560px}.x9{flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.x7{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.xa,.xi,.xf,.xj,.xl,.xk,.xh{display:inline-flex}.xa,.xi,.xf,.xj,.xl,.xk{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xa,.xi,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem}.xa,.xi{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase}.xa{min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#e0e0e0;width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:#fff;background-color:#1976d2}.xi{border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xf{line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.xj,.xl,.xk{text-transform:none;font-weight:600;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.875rem}.xj,.xl{line-height:1.75}.xj{min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#e0e0e0;width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:#fff;background-color:#1976d2}.xl{border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54);padding:7px;font-size:0.8125rem}.xk{line-height:1.25;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.xh{border-radius:4px}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;margin-right:8px}.xc{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;margin-bottom:12px}.xd{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.xg{position:absolute;height:2px;bottom:0;width:100%;background-color:#1976d2}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.xf.Mui-selected{color:#1976d2}.xh .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xh .MuiToggleButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.xh .MuiToggleButtonGroup-lastButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xi.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xk.Mui-selected{color:#1976d2}.xl.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}</style>
```

:::details ButtonText.tsx（コード、80行）
```tsx:ButtonText.tsx
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// buttonのバリアントはButton・Fab・Tab・ToggleButtonの文字に使われる
const customTheme = createTheme({
  typography: {
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ["button: textTransform 'none', fontWeight 600", customTheme],
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const ButtonRow = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  alignItems: 'center',
  marginBottom: theme.spacing(1.5),
}));

// extendedのFabは、アイコンと文字の間をアイコンの側の余白で空ける
const FabIcon = styled(AddIcon)(({ theme }) => ({
  marginRight: theme.spacing(1),
}));

const FilterTabs = styled(Tabs)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
}));

export default function ButtonText() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <ButtonRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Cancel</Button>
              <Button size="small">Small</Button>
              <Fab variant="extended" size="medium" color="primary">
                <FabIcon />
                New task
              </Fab>
            </ButtonRow>
            <FilterTabs value={0} aria-label="Task filters">
              <Tab label="All tasks" />
              <Tab label="Mine" />
            </FilterTabs>
            <ToggleButtonGroup value="list" exclusive size="small" aria-label="Layout">
              <ToggleButton value="list">List</ToggleButton>
              <ToggleButton value="board">Board</ToggleButton>
            </ToggleButtonGroup>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### `typography.button.fontFamily`

`button`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.button.fontWeight`

`button`の太さです。既定値は`500`（`fontWeightMedium`）です。

### `typography.button.fontSize`

`button`の大きさです。既定値は`0.875rem`（14px）です。上のとおり、Buttonの`small`と`large`、ToggleButtonの`small`と`large`には効きません。

### `typography.button.lineHeight`

`button`の行の高さです。既定値は`1.75`です。Buttonの高さは、この値と上下の余白（`6px`）で決まります。既定の大きさでは24.5pxの行と12pxの余白で、36.5pxになります。

### `typography.button.letterSpacing`

`button`の字間です。既定値は`0.02857em`（0.4px ÷ 14px）です。`caption`と同じ0.4pxで、`body2`（0.15px）より広い値です。

### `typography.button.textTransform`

`button`の大文字への変換です。既定値は`'uppercase'`で、「Add task」は「ADD TASK」と出ます。CSSの`text-transform`で変えているので、HTMLの中の文字は「Add task」のままです。

英字を大文字にしたくないときは、`'none'`にします。

```ts
const theme = createTheme({
  typography: {
    button: { textTransform: 'none' },
  },
});
```

部品ごとに変えるときは、`components.MuiButton.styleOverrides.root`に`textTransform: 'none'`を書きます。テーマの`button`を変えると、Fab、Tab、ToggleButtonも一緒に変わります。

## `typography.caption`

補足の小さい文字のバリアントです。v9.6.0では、次の部品が使います。

- FormHelperText（TextFieldの`helperText`）が、このバリアントのスタイルをそのまま当てます
- StepIconの丸の中の数字が、`caption.fontSize`だけを使います（書体は`typography.fontFamily`です）

### `typography.caption.fontFamily`

`caption`の書体です。既定値は`typography.fontFamily`と同じです。StepIconの数字は、この値ではなく`typography.fontFamily`を読みます。

### `typography.caption.fontWeight`

`caption`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.caption.fontSize`

`caption`の大きさです。既定値は`0.75rem`（12px）です。FormHelperTextの文字と、StepIconの数字の大きさになります。`typography.fontSize`を小さくすると、この値も同じ割合で小さくなります（`fontSize: 13`で約11.1px）。

### `typography.caption.lineHeight`

`caption`の行の高さです。既定値は`1.66`です。

### `typography.caption.letterSpacing`

`caption`の字間です。既定値は`0.03333em`（0.4px ÷ 12px）です。

## `typography.overline`

項目名やカテゴリーの名前のような、小さい大文字の文字のバリアントです。v9.6.0の部品の中で、`overline`を使うところはありません。Typographyと`sx`の`typography: 'overline'`から使います。

### `typography.overline.fontFamily`

`overline`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.overline.fontWeight`

`overline`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.overline.fontSize`

`overline`の大きさです。既定値は`0.75rem`（12px）です。

### `typography.overline.lineHeight`

`overline`の行の高さです。既定値は`2.66`です。13のバリアントの中でいちばん大きく、1行の高さは約32pxになります。

### `typography.overline.letterSpacing`

`overline`の字間です。既定値は`0.08333em`（1px ÷ 12px）です。

### `typography.overline.textTransform`

`overline`の大文字への変換です。既定値は`'uppercase'`です。

次の見本は、`caption`と`overline`を変えたテーマです。入力欄の補足の文字（FormHelperText）、Stepperの数字、パネルの上の`overline`のラベルが変わります。入力欄は、ラベルを付けないOutlinedInputとFormHelperTextを、FormControlの中に並べて描いています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><p class="x2">Default theme</p><div class="x3"><div class="MuiInputBase-formControl x4"><span aria-invalid="false" aria-describedby="caption-overline-help-0" aria-label="Task name" class="x5" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Task name</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x6"><legend class="x7"><span aria-hidden="true">​</span></legend></fieldset></div><p class="x8" id="caption-overline-help-0">Use a short verb phrase.</p></div></div><ol class="x9"><li class="Mui-completed xa"><span class="xb"><span class="Mui-completed xc"><svg class="Mui-completed xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="xe"><span class="Mui-completed xf">Draft</span></span></span></li><li class="xg"><div class="Mui-active xh"><span class="xi"></span></div><span class="xb"><span class="Mui-active xc"><svg class="Mui-active xd" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xj" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="xe"><span class="Mui-active xf">Review</span></span></span></li><li class="xk"><div class="Mui-disabled xh"><span class="xi"></span></div><span class="Mui-disabled xb"><span class="Mui-disabled xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xj" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="xe"><span class="Mui-disabled xf">Done</span></span></span></li></ol><p class="xl">Updated 5 minutes ago</p></div><div class="x1"><div><p class="xm">caption: 13px, overline: 500</p><div class="x3"><div class="MuiInputBase-formControl x4"><span aria-invalid="false" aria-describedby="caption-overline-help-1" aria-label="Task name" class="x5" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Task name</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x6"><legend class="x7"><span aria-hidden="true">​</span></legend></fieldset></div><p class="xn" id="caption-overline-help-1">Use a short verb phrase.</p></div></div><ol class="x9"><li class="Mui-completed xa"><span class="xb"><span class="Mui-completed xc"><svg class="Mui-completed xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="xe"><span class="Mui-completed xf">Draft</span></span></span></li><li class="xg"><div class="Mui-active xh"><span class="xi"></span></div><span class="xb"><span class="Mui-active xc"><svg class="Mui-active xd" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xo" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="xe"><span class="Mui-active xf">Review</span></span></span></li><li class="xk"><div class="Mui-disabled xh"><span class="xi"></span></div><span class="Mui-disabled xb"><span class="Mui-disabled xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xo" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="xe"><span class="Mui-disabled xf">Done</span></span></span></li></ol><p class="xp">Updated 5 minutes ago</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1,.x9,.xb{display:flex}.x0,.x1{flex-direction:column}.x0{width:100%;max-width:560px}.x1{gap:16px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x9{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.xb{align-items:center}.x2,.xl,.xm,.xp{margin:0}.x2,.xl{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem}.x2{line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.xl{line-height:1.66;letter-spacing:0.03333em}.xm{font-weight:500;letter-spacing:0.12em;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.75rem;line-height:2.66;text-transform:uppercase;color:rgba(0,0,0,0.6)}.xp{font-size:0.8125rem;line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.03333em}.x3{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%;max-width:280px}.x4,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xf{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.x6{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x7{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.x8,.xn{color:rgba(0,0,0,0.6)}.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-top:4px;margin-left:14px;margin-right:14px}.xn{font-size:0.8125rem;line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-top:4px;margin-left:14px;margin-right:14px}.xa{padding-left:8px}.xc{flex-shrink:0;display:flex;padding-right:8px}.xd{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:rgba(0,0,0,0.38)}.xe{width:100%;color:rgba(0,0,0,0.6)}.xh,.xg{flex:1 1 auto}.xg{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xi{display:block;border-color:#bdbdbd;border-top-style:solid;border-top-width:1px}.xj{fill:#fff;font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xo{fill:#fff;font-size:0.8125rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xk{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x4.Mui-disabled{color:rgba(0,0,0,0.38)}.x4.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.x5::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit}.x8.Mui-disabled{color:rgba(0,0,0,0.38)}.xd.Mui-completed,.xd.Mui-active{color:#1976d2}.xf.Mui-active,.xf.Mui-completed{color:rgba(0,0,0,0.87);font-weight:500}.xn.Mui-disabled{color:rgba(0,0,0,0.38)}</style>
```

:::details CaptionOverline.tsx（コード、80行）
```tsx:CaptionOverline.tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// captionはFormHelperTextとStepIconの数字に、overlineはTypographyだけで使われる
const customTheme = createTheme({
  typography: {
    caption: { fontSize: '0.8125rem', lineHeight: 1.5 },
    overline: { fontWeight: 500, letterSpacing: '0.12em' },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['caption: 13px, overline: 500', customTheme],
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const FIELD_MAX_WIDTH = 280;

// 入力欄と、その下の補足の文字。箱の幅に合わせて縮み、広い箱では伸びすぎない
const NameField = styled(FormControl)({
  width: '100%',
  maxWidth: FIELD_MAX_WIDTH,
});

export default function CaptionOverline() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme], index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2} useFlexGap>
            <div>
              <Typography variant="overline" component="p" color="textSecondary">
                {label}
              </Typography>
              <NameField size="small">
                <OutlinedInput
                  placeholder="Task name"
                  inputProps={{ 'aria-label': 'Task name' }}
                  aria-describedby={`caption-overline-help-${index}`}
                />
                <FormHelperText id={`caption-overline-help-${index}`}>Use a short verb phrase.</FormHelperText>
              </NameField>
            </div>
            <Stepper activeStep={1}>
              <Step>
                <StepLabel>Draft</StepLabel>
              </Step>
              <Step>
                <StepLabel>Review</StepLabel>
              </Step>
              <Step>
                <StepLabel>Done</StepLabel>
              </Step>
            </Stepper>
            <Typography variant="caption" component="p">
              Updated 5 minutes ago
            </Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## `typography.inherit`

親の要素の文字のスタイルを受け継ぐための値です。5つのキーはすべて`'inherit'`です。

`createTypography.js`には、この値をテーマから取り除く予定のコメント（「Typographyの部品がすでに`inherit`を扱っているので、テーマの`inherit`は取り除く」という趣旨）があります。v9.6.0の時点で、この値を読む部品はありません。

- Typographyの`variant="inherit"`は、テーマの`typography.inherit`を読みません。Typographyは、テーマのバリアントからスタイルを作るときに`inherit`を除き、代わりに`font: inherit`、`lineHeight: inherit`、`letterSpacing: inherit`を自分で当てます
- `sx`の`typography: 'inherit'`も、テーマの値を読みません。`styleFunctionSx`が、この組み合わせだけ値をそのまま返します
- TypeScriptの型（`TypographyVariant`）に`inherit`は無いので、`theme.typography.inherit`は型のエラーになり、`createTheme()`に`typography.inherit`を渡すこともできません

そのため、この値を変えても画面は変わりません。親の文字を受け継ぐ文字には、`<Typography variant="inherit">`を使います。Linkの`variant`の既定値も`inherit`です。

### `typography.inherit.fontFamily`

既定値は`'inherit'`です。

### `typography.inherit.fontWeight`

既定値は`'inherit'`です。

### `typography.inherit.fontSize`

既定値は`'inherit'`です。

### `typography.inherit.lineHeight`

既定値は`'inherit'`です。

### `typography.inherit.letterSpacing`

既定値は`'inherit'`です。

:::message
`cssVariables: true`のテーマでは、`inherit`からも`--mui-font-inherit: inherit inherit/inherit inherit`という変数が作られます。CSSの`inherit`は、一括指定の中で値の一部としては書けないので、この変数を`font`に使っても効きません。
:::

## 独自のバリアントを足す

13のバリアントのほかに、自分のバリアントを足せます。手順は次の3つです。

1. `createTheme()`の`typography`に、新しい名前でスタイルを渡す
2. 必要なら、`components.MuiTypography.defaultProps.variantMapping`で、そのバリアントの要素を決める。決めなければ`<span>`になる
3. TypeScriptでは、テーマの型とTypographyの`variant`の型に、新しい名前を足す

型の宣言は3つです。

- `TypographyVariants`（`@mui/material/styles`）は、`theme.typography`の型です。ここに足すと`theme.typography.taskMeta`が読めます
- `TypographyVariantsOptions`（`@mui/material/styles`）は、`createTheme()`に渡す`typography`の型です。ここに足すと`createTheme()`に渡せます
- `TypographyPropsVariantOverrides`（`@mui/material/Typography`）は、Typographyの`variant`に使える名前を決めます。`taskMeta: true`で足し、`h3: false`のように書くと既定のバリアントを外せます

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><p class="x2">Write tests</p><p class="x3">Due 12/14 · 2 comments</p></div><div><p class="x2">Review the release notes</p><p class="x3">Due 12/18 · 0 comments</p></div><span class="x4">2 tasks</span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;max-width:560px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x1{display:flex;flex-direction:column}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3{margin:0;font-size:0.8125rem;font-weight:500;line-height:1.5;font-variant-numeric:tabular-nums;color:rgba(0,0,0,0.6)}.x4{font-size:0.8125rem;font-weight:500;line-height:1.5;font-variant-numeric:tabular-nums;color:#1976d2}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:12px}</style>
```

:::details CustomVariant.tsx（コード、80行）
```tsx:CustomVariant.tsx
import type { CSSProperties } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 独自のバリアントを、テーマの型とTypographyのvariantの型に足す
declare module '@mui/material/styles' {
  interface TypographyVariants {
    taskMeta: CSSProperties;
  }
  interface TypographyVariantsOptions {
    taskMeta?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    taskMeta: true;
  }
}

const theme = createTheme({
  typography: {
    taskMeta: {
      fontSize: '0.8125rem',
      fontWeight: 500,
      lineHeight: 1.5,
      fontVariantNumeric: 'tabular-nums',
    },
  },
  components: {
    MuiTypography: {
      defaultProps: {
        // variantMappingに無いバリアントは<span>になる。ここでは<p>にする
        variantMapping: { taskMeta: 'p' },
      },
    },
  },
});

const TASKS = [
  { title: 'Write tests', meta: 'Due 12/14 · 2 comments' },
  { title: 'Review the release notes', meta: 'Due 12/18 · 0 comments' },
];

const SURFACE_MAX_WIDTH = 560;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: SURFACE_MAX_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomVariant() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Stack spacing={1.5}>
          {TASKS.map((task) => (
            <div key={task.title}>
              <Typography>{task.title}</Typography>
              <Typography variant="taskMeta" color="textSecondary">
                {task.meta}
              </Typography>
            </div>
          ))}
          {/* sxのtypographyでも同じスタイルを当てられる。sxのキーの説明なので、ここだけsxで書く */}
          <Box component="span" sx={{ typography: 'taskMeta', color: 'primary.main' }}>
            2 tasks
          </Box>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

足したバリアントには、`typography.fontFamily`や`allVariants`は混ぜられません。`createTypography()`は、渡されたオブジェクトをそのまま`theme.typography`に入れるだけです。書体を書かなければ、親の要素の書体を受け継ぎます。

Typographyは、`theme.typography`の中のオブジェクトの値をすべてバリアントとして扱うので、足した名前の`variant`でスタイルが当たります。`sx`の`typography: 'taskMeta'`でも当たります。

既定のバリアントを使わないようにするときは、テーマで`undefined`を渡し、型で`false`にします。

```ts
const theme = createTheme({
  typography: {
    h3: undefined,
  },
});

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    h3: false;
  }
}
```

`h3: false`を宣言すると、`<Typography variant="h3">`が型のエラーになります。この宣言はプロジェクト全体に効くので、`h3`を使っている場所がないことを確かめてから書きます。

## 型

3つのバリアントの型は`TypographyStyle`（`CSSProperties`）です。Typographyの`variant`の型は次のとおりです。

```ts
interface TypographyPropsVariantOverrides {}

// TypographyOwnPropsの中
variant?: OverridableStringUnion<TypographyVariant | 'inherit', TypographyPropsVariantOverrides> | undefined;
variantMapping?: Partial<
  Record<OverridableStringUnion<TypographyVariant | 'inherit', TypographyPropsVariantOverrides>, string>
> | undefined;
```

`TypographyVariant`は13のバリアントの名前で、`inherit`は`variant`のpropにだけ足されています。

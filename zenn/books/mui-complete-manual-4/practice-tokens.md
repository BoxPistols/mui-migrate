---
title: "実践：独自の色と値をテーマに足す（1/2）"
---

Tailwind CSSでは、`@theme`に`--color-brand-500`のような変数を書くと、`bg-brand-500`や`text-brand-500`のクラスが使えるようになります。MUIで同じことをするには、テーマの`palette`に色を足し、TypeScriptの型に色の名前を足し、`color`のpropで使う部品ごとに名前を足します。この章を読むと、`palette.brand`のような独自の色と、角・重なりの順・独自のキーのような独自の値を、型が通る形でテーマに足せるようになります。

## 手続きの全体

独自の色を足して、`<Button color="brand">`と`sx={{ bgcolor: 'brand.main' }}`を書けるようにするまでの手続きは、次の4つです。

1. `createTheme()`の`palette`（ライトとダークを分けるときは`colorSchemes`の`light`と`dark`）に、`brand`の色のオブジェクトを書く
2. `main`から`light`・`dark`・`contrastText`を作る（`palette.augmentColor()`を使う）
3. TypeScriptの`Palette`と`PaletteOptions`に`brand`を足す
4. `color`のpropで`brand`を選びたい部品ごとに、`ButtonPropsColorOverrides`のような型に`brand`を足す

Tailwind CSSでは1の変数を書くだけでクラスが使えますが、MUIでは2〜4も要ります。2が要るのは、部品が`main`だけでなく`light`・`dark`・`contrastText`も読むためです。3と4は、TypeScriptを使わないプロジェクトでは要りません。

## `palette.brand`を足す

### `augmentColor`で4つの色を作る

既定の`primary`や`error`は、`main`だけを渡しても`light`・`dark`・`contrastText`が計算されます。独自の色は計算されず、渡したオブジェクトがそのまま`palette`に入ります（v9.6.0の`createPalette.js`では、`augmentColor`を通すのは既定の6つの色だけで、ほかのキーは`deepmerge`でそのまま混ぜます）。

そこで、テーマの`palette.augmentColor()`で4つの色を作ってから渡します。公式のドキュメント（https://mui.com/material-ui/customization/palette/#custom-colors ）の手順は、テーマを2回に分けて作る形です。

```tsx
import Button from '@mui/material/Button';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}

// 1回め: tonalOffsetとcontrastThresholdを決める（augmentColorはこの2つで計算する）
const base = createTheme();

// 2回め: 1回めのテーマのaugmentColorで、mainから4つの色を作って足す
export const theme = createTheme(base, {
  palette: {
    brand: base.palette.augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
  },
});

export function SaveButton() {
  return (
    <Button variant="contained" color="brand">
      Save
    </Button>
  );
}
```

`augmentColor`が作る色は次のとおりです。`main`に`#5b3cc4`を渡したときの値を、v9.6.0で出力して確かめました。

| キー | 作り方 | 値 |
| --- | --- | --- |
| `main` | 渡した色 | `#5b3cc4` |
| `light` | `main`を`tonalOffset`（既定値は`0.2`）のぶん明るくする | `rgb(123, 99, 207)` |
| `dark` | `main`を`tonalOffset`の1.5倍のぶん暗くする | `rgb(63, 42, 137)` |
| `contrastText` | `main`と白のコントラスト比が`contrastThreshold`（既定値は`3`）以上なら白 | `#fff` |

計算の決まりは「テーマのキー：paletteの設定と関数」で説明しています。

次の見本は、左が`color="primary"`、右が`color="brand"`です。同じ部品が、足した色で描かれます。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">color="primary"</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span><span class="x2" role="button" style="text-align: center;">Details</span></div><div class="xa"><div class="xb"><span class="xc">In progress</span></div><div class="xd"><span class="xe">Todo</span></div><span class="xf"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="xh" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></div><div class="xi"><span class="Mui-checked xj"><input data-indeterminate="false" aria-label="Done" class="xk" type="checkbox" checked="" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xm"><span class="Mui-checked xn"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xk" type="checkbox" checked="" style=""><span class="xo"></span></span><span class="MuiSwitch-track xp"></span></span></div><span class="xq" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Completed tasks"><span class="xr" style="transform: translateX(-40%);"></span></span><p class="xs">3 tasks due today</p></div><div class="x7"><code class="x8">color="brand"</code><div class="x9"><span class="x3" role="button" style="text-align: center;">Save</span><span class="x4" role="button" style="text-align: center;">Cancel</span><span class="x5" role="button" style="text-align: center;">Details</span></div><div class="xa"><div class="xt"><span class="xc">In progress</span></div><div class="xu"><span class="xe">Todo</span></div><span class="xf"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="xv" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></div><div class="xi"><span class="Mui-checked xw"><input data-indeterminate="false" aria-label="Done" class="xk" type="checkbox" checked="" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xm"><span class="Mui-checked xx"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xk" type="checkbox" checked="" style=""><span class="xo"></span></span><span class="MuiSwitch-track xp"></span></span></div><span class="xy" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Completed tasks"><span class="xz" style="transform: translateX(-40%);"></span></span><p class="x10">3 tasks due today</p></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x3,.x4,.x5{--variant-textColor:#5b3cc4;--variant-outlinedColor:#5b3cc4;--variant-outlinedBorder:rgba(91,60,196,0.5);--variant-containedColor:#fff;--variant-containedBg:#5b3cc4;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x3{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x4{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x5{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x6,.xr,.xz{width:100%}.x6{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.xr,.xz{position:absolute;left:0;bottom:0;top:0;transform-origin:left}.xr{background-color:#1976d2}.xz{background-color:#5b3cc4}.x7,.x9,.xa,.xh,.xv,.xi{display:flex}.x7{flex-direction:column}.x9,.xa,.xh,.xv,.xi{flex-direction:row}.x9{gap:8px;flex-wrap:wrap;align-items:center}.xa{gap:12px;flex-wrap:wrap;align-items:center}.xh,.xv{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1}.xh{background-color:#1976d2;color:#fff;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.xv{background-color:#5b3cc4;color:#fff;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.xi{align-items:center}.x8,.xs,.x10{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x8{font-family:monospace;font-size:13px}.xs{color:#1976d2}.x10{color:#5b3cc4}.xb,.xd,.xt,.xu{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xb,.xd{background-color:#1976d2;color:#fff}.xd{background-color:transparent;border:1px solid #bdbdbd;color:#1976d2;border:1px solid rgba(25,118,210,0.7)}.xt,.xu{background-color:#5b3cc4;color:#fff}.xu{background-color:transparent;border:1px solid #bdbdbd;color:#5b3cc4;border:1px solid rgba(91,60,196,0.7)}.xc,.xe{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xe{padding-left:11px;padding-right:11px}.xf,.xq,.xy{position:relative}.xf{display:inline-flex;vertical-align:middle;flex-shrink:0}.xq,.xy{overflow:hidden;display:block;height:4px;z-index:0}.xq{background-color:rgb(167,202,237)}.xy{background-color:rgb(192,180,232)}.xl,.xg{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xg{color:rgba(0,0,0,0.54)}.xj,.xw,.xn,.xx,.xm{display:inline-flex}.xj,.xw,.xn,.xx{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%}.xj,.xw{color:rgba(0,0,0,0.6)}.xn,.xx{position:absolute;top:0;left:0;z-index:1;color:#fff}.xm{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xk{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xo{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xp{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:#000;opacity:0.38}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:12px}@media (forced-colors: active){.xh{border:1px solid ButtonBorder}}.xi>:not(style):not(style){margin:0}.xi>:not(style)~:not(style){margin-left:8px}.xj.Mui-checked{color:#1976d2}.xn.Mui-checked{transform:translateX(20px)}.xn.Mui-checked+.MuiSwitch-track{opacity:0.5}.xn .MuiSwitch-input{left:-100%;width:300%}.xn.Mui-checked{color:#1976d2}.xn.Mui-checked+.MuiSwitch-track{background-color:#1976d2}@media (forced-colors: active){.xp{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.xv{border:1px solid ButtonBorder}}.xw.Mui-checked{color:#5b3cc4}.xx.Mui-checked{transform:translateX(20px)}.xx.Mui-checked+.MuiSwitch-track{opacity:0.5}.xx .MuiSwitch-input{left:-100%;width:300%}.xx.Mui-checked{color:#5b3cc4}.xx.Mui-checked+.MuiSwitch-track{background-color:#5b3cc4}</style>
```

```tsx:BrandColor.tsx
import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// テーマの型にbrandを足し、colorのpropでbrandを選べる部品にも足す
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    brand: true;
  }
}

// 1回めのテーマのaugmentColorで、mainからlight・dark・contrastTextを作る
const base = createTheme();
const theme = createTheme(base, {
  palette: {
    brand: base.palette.augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
  },
});

const COLORS = ['primary', 'brand'] as const;

export default function BrandColor() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 2,
          p: 2,
          borderRadius: 1,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        {COLORS.map((color) => (
          <Stack key={color} spacing={1.5}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              color=&quot;{color}&quot;
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" color={color}>
                Save
              </Button>
              <Button variant="outlined" color={color}>
                Cancel
              </Button>
              <Button color={color}>Details</Button>
            </Stack>
            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Chip label="In progress" color={color} />
              <Chip label="Todo" color={color} variant="outlined" />
              <Badge badgeContent={4} color={color}>
                <MailIcon color="action" />
              </Badge>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Checkbox defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Switch defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Notify me' } }} />
            </Stack>
            <LinearProgress variant="determinate" value={60} color={color} aria-label="Completed tasks" />
            <Typography color={color}>3 tasks due today</Typography>
          </Stack>
        ))}
      </Box>
    </ThemeProvider>
  );
}
```

### 部品が読む色のキー

`color`のpropを持つ部品は、`palette`の中で`main`が文字の値になっているものを順に読み、色ごとのスタイルを作ります。部品によっては、`main`のほかに`light`・`dark`・`contrastText`も文字の値で持っている色だけを読みます。足りない色は、`color`に渡しても何のスタイルも当たりません。`augmentColor`で作った色は4つとも持っているので、どの部品でも使えます。

v9.6.0のソースで、部品が求めるキーを確かめた結果です。

| 部品 | `main`のほかに要るキー |
| --- | --- |
| Alert | `standard`と`outlined`は`light`、`filled`は`dark` |
| AppBar | `contrastText` |
| Badge | `contrastText` |
| ButtonGroup | `variant="contained"`の区切りの線は`dark` |
| Chip | 地の色は`contrastText`、押せるものと消せるものは`dark` |
| Fab | `dark`と`contrastText` |
| PaginationItem | `variant="text"`は`dark`と`contrastText`、`variant="outlined"`は`light` |
| Switch | `light` |
| Button、Checkbox、CircularProgress、FilledInput、FormLabel、Icon、IconButton、Input、LinearProgress、Link、OutlinedInput、Radio、Slider、ToggleButton、Typography | `main`だけ |

### ライトとダークの両方に書く

CSSテーマ変数を有効にして、ライトとダークで別の色にするときは、`colorSchemes`の`light`と`dark`のそれぞれの`palette`に書きます。`augmentColor`は、どの配色のテーマから取り出しても同じ計算をします（v9.6.0の`createPalette.js`の`augmentColor`は`mode`を読みません）。既定のテーマから1つ取り出して、両方に使えます。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

// tonalOffsetやcontrastThresholdを変えているときは、同じ値を渡したテーマから取り出す
const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        brand: augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
      },
    },
    dark: {
      palette: {
        brand: augmentColor({ color: { main: '#b39ddb' }, name: 'brand' }),
      },
    },
  },
});
```

ダークの`contrastText`は`rgba(0, 0, 0, 0.87)`になります。`#b39ddb`は明るい色なので、白の文字とのコントラスト比が`3`に届かないためです。

次の見本は、同じ部品を、左はライトのテーマ、右はダークのテーマで描いたものです。下の表は、それぞれのテーマの`brand`の4つの値です。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">mode: light</code><div class="x7"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span><div class="x8"><span class="x9">In progress</span></div></div><dl class="xa"><div class="xb"><dt class="xc">brand.light</dt><dd class="xd"><div class="xe"></div>rgb(123, 99, 207)</dd></div><div class="xb"><dt class="xc">brand.main</dt><dd class="xd"><div class="xf"></div>#5b3cc4</dd></div><div class="xb"><dt class="xc">brand.dark</dt><dd class="xd"><div class="xg"></div>rgb(63, 42, 137)</dd></div><div class="xb"><dt class="xc">brand.contrastText</dt><dd class="xd"><div class="xh"></div>#fff</dd></div></dl></div><div class="xi"><code class="x6">mode: dark</code><div class="x7"><span class="x2" role="button" style="text-align: center;">Save</span><span class="x3" role="button" style="text-align: center;">Cancel</span><div class="xj"><span class="x9">In progress</span></div></div><dl class="xa"><div class="xb"><dt class="xc">brand.light</dt><dd class="xd"><div class="xk"></div>rgb(194, 176, 226)</dd></div><div class="xb"><dt class="xc">brand.main</dt><dd class="xd"><div class="xl"></div>#b39ddb</dd></div><div class="xb"><dt class="xc">brand.dark</dt><dd class="xd"><div class="xm"></div>rgb(125, 109, 153)</dd></div><div class="xb"><dt class="xc">brand.contrastText</dt><dd class="xd"><div class="xn"></div>rgba(0, 0, 0, 0.87)</dd></div></dl></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#5b3cc4;--variant-outlinedBorder:rgba(91,60,196,0.5);--variant-containedColor:#fff;--variant-containedBg:#5b3cc4;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2,.x3{--variant-outlinedColor:#b39ddb;--variant-outlinedBorder:rgba(179,157,219,0.5);--variant-containedColor:rgba(0,0,0,0.87);--variant-containedBg:#b39ddb;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x2{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x3{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x5,.xi,.x7{display:flex}.x5,.xi{flex-direction:column;padding:16px;border-radius:4px}.x5{background-color:#fff;color:rgba(0,0,0,0.87)}.xi{background-color:#121212;color:#fff}.x7{flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px}.x8,.xj{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.x8{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#5b3cc4;color:#fff}.xj{color:#fff;background-color:rgba(255,255,255,0.16);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#b39ddb;color:rgba(0,0,0,0.87)}.x9{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xa,.xd{margin:0px}.xa{display:grid;grid-template-columns:auto 1fr;column-gap:12px;row-gap:4px}.xd{display:flex;align-items:center;gap:8px;font-family:monospace;font-size:13px}.xb{display:contents}.xc{font-family:monospace;font-size:13px}.xe,.xf,.xg,.xh,.xk,.xl,.xm,.xn{width:16px;height:16px;border-radius:2px;border:1px solid}.xe,.xf,.xg,.xh{border-color:rgba(0,0,0,0.12)}.xe{background-color:rgb(123,99,207)}.xf{background-color:#5b3cc4}.xg{background-color:rgb(63,42,137)}.xh{background-color:#fff}.xk,.xl,.xm,.xn{border-color:rgba(255,255,255,0.12)}.xk{background-color:rgb(194,176,226)}.xl{background-color:#b39ddb}.xm{background-color:rgb(125,109,153)}.xn{background-color:rgba(0,0,0,0.87)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:12px}.xi>:not(style):not(style){margin:0}.xi>:not(style)~:not(style){margin-top:12px}</style>
```

```tsx:BrandLightDark.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// テーマの型にbrandを足す（同じ宣言は、ほかのデモにもある）
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}

// augmentColorは配色に関係なく同じ計算をするので、1つのテーマの関数を両方に使える
const { augmentColor } = createTheme().palette;

const light = createTheme({
  palette: { mode: 'light', brand: augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }) },
});
const dark = createTheme({
  palette: { mode: 'dark', brand: augmentColor({ color: { main: '#b39ddb' }, name: 'brand' }) },
});

const SHADES = ['light', 'main', 'dark', 'contrastText'] as const;

function Column({ theme }: { theme: Theme }) {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={1.5} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
          mode: {theme.palette.mode}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="brand">
            Save
          </Button>
          <Button variant="outlined" color="brand">
            Cancel
          </Button>
          <Chip label="In progress" color="brand" />
        </Stack>
        <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 1.5, rowGap: 0.5 }}>
          {SHADES.map((shade) => (
            <Box key={shade} sx={{ display: 'contents' }}>
              <Box component="dt" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
                brand.{shade}
              </Box>
              <Box component="dd" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: 1, fontFamily: 'monospace', fontSize: 13 }}>
                <Box sx={{ width: 16, height: 16, borderRadius: 0.5, border: 1, borderColor: 'divider', bgcolor: `brand.${shade}` }} />
                {theme.palette.brand[shade]}
              </Box>
            </Box>
          ))}
        </Box>
      </Stack>
    </ThemeProvider>
  );
}

export default function BrandLightDark() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      <Column theme={light} />
      <Column theme={dark} />
    </Box>
  );
}
```

`dark`の`palette`に`brand`を書かなかったときは、ダークの配色でもライトの値が使われます。v9.6.0で`colorSchemeSelector: 'class'`のテーマを出力すると、ライトの値は`:root, .light`のセレクターに、ダークの値は`.dark`のセレクターに書かれます。`.dark`に`--mui-palette-brand-main`が無いと、`:root`に書かれたライトの値がそのまま効きます。

`createTheme(base, { palette: { brand } })`のように、2つめ以降の引数に`palette`を渡したときは、その色は既定の配色（`defaultColorScheme`、既定値は`light`）にだけ入ります（v9.6.0の`createThemeWithVars.js`）。ダークにも足すときは、上のように`colorSchemes`に書きます。

### CSSテーマ変数がどう作られるか

CSSテーマ変数を有効にしたテーマでは、`palette`の中で値がオブジェクトのキーについて、`main`・`light`・`dark`・`contrastText`があればCSS変数が作られます。独自の色も同じです。`main`などの4つには、赤・緑・青の数を並べた`Channel`の変数も足されます。

| CSS変数 | ライトの値 | ダークの値 |
| --- | --- | --- |
| `--mui-palette-brand-main` | `#5b3cc4` | `#b39ddb` |
| `--mui-palette-brand-light` | `rgb(123, 99, 207)` | `rgb(194, 176, 226)` |
| `--mui-palette-brand-dark` | `rgb(63, 42, 137)` | `rgb(125, 109, 153)` |
| `--mui-palette-brand-contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` |
| `--mui-palette-brand-mainChannel` | `91 60 196` | `179 157 219` |
| `--mui-palette-brand-lightChannel` | `123 99 207` | `194 176 226` |
| `--mui-palette-brand-darkChannel` | `63 42 137` | `125 109 153` |
| `--mui-palette-brand-contrastTextChannel` | `255 255 255` | `0 0 0` |

テーマの`theme.vars.palette.brand.main`は、`'var(--mui-palette-brand-main, #5b3cc4)'`という文字です。`styled()`の中で`(theme.vars ?? theme).palette.brand.main`と書くと、CSSテーマ変数の有無にかかわらず同じ書き方で使えます。

### `sx`で`'brand.main'`と書ける理由

`sx`の`color`・`bgcolor`・`borderColor`は、`@mui/system`の`defaultSxConfig`で`themeKey: 'palette'`を持ちます。書いた文字を点で区切り、`palette`の中をたどって値を探します。CSSテーマ変数を有効にしたテーマでは、先に`theme.vars`の中を探します。

```tsx
import Box from '@mui/material/Box';

export function BrandBox() {
  // CSSテーマ変数なし: background-color: #5b3cc4
  // CSSテーマ変数あり: background-color: var(--mui-palette-brand-main, #5b3cc4)
  return <Box sx={{ bgcolor: 'brand.main', color: 'brand.contrastText' }} />;
}
```

`palette`に`brand`が無いテーマで`'brand.main'`と書くと、値が見つからず、`brand.main`という文字がそのままCSSになります（色にならないので当たりません）。`sx`の文字は型で確かめられないので、名前の書き違いに気をつけてください。

### CSSテーマ変数を有効にしたときに、部品ごとに足す色

CSSテーマ変数を有効にしたテーマでは、4つの部品が、`palette`の中の部品ごとの色（`palette.LinearProgress.primaryBg`など）を読みます。これらは既定の6つの色（`primary`・`secondary`・`error`・`warning`・`info`・`success`）の分しか作られません。独自の色では値が無く、次のスタイルが当たりません。

| 部品 | 読むキー | 当たらなくなるところ |
| --- | --- | --- |
| LinearProgress | `palette.LinearProgress.brandBg` | 進み具合のバーの地（まだ進んでいない部分） |
| Slider | `palette.Slider.brandTrack` | `track="inverted"`のときの線 |
| Switch | `palette.Switch.brandDisabledColor` | 押せない状態で入になっているつまみ |
| Alert | `palette.Alert.brandColor`、`brandStandardBg`、`brandIconColor`、`brandFilledBg`、`brandFilledColor` | 文字・地・アイコンの色 |

CSSテーマ変数を使わないテーマでは、これらの部品は`palette.brand`から色を計算するので、足す必要はありません。

足すときは、`colorSchemes`の各配色の`palette`に、既定の色と同じ計算で値を書きます。次の計算は、v9.6.0の`createThemeWithVars.js`が既定の色に使っているものと同じです。

```ts
import { createTheme, darken, lighten, type PaletteColor } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
  interface PaletteLinearProgress {
    brandBg: string;
  }
  interface PaletteSlider {
    brandTrack: string;
  }
  interface PaletteSwitch {
    brandDisabledColor: string;
  }
  interface PaletteAlert {
    brandColor: string;
    brandStandardBg: string;
    brandIconColor: string;
    brandFilledBg: string;
    brandFilledColor: string;
  }
}

const { augmentColor, getContrastText } = createTheme().palette;

const brandLight = augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' });
const brandDark = augmentColor({ color: { main: '#b39ddb' }, name: 'brand' });

// 既定の色と同じ計算で、部品ごとの色を作る
function lightTokens(color: PaletteColor) {
  return {
    LinearProgress: { brandBg: lighten(color.main, 0.62) },
    Slider: { brandTrack: lighten(color.main, 0.62) },
    Switch: { brandDisabledColor: lighten(color.main, 0.62) },
    Alert: {
      brandColor: darken(color.light, 0.6),
      brandStandardBg: lighten(color.light, 0.9),
      brandIconColor: color.main,
      brandFilledBg: color.main,
      brandFilledColor: getContrastText(color.main),
    },
  };
}

function darkTokens(color: PaletteColor) {
  return {
    LinearProgress: { brandBg: darken(color.main, 0.5) },
    Slider: { brandTrack: darken(color.main, 0.5) },
    Switch: { brandDisabledColor: darken(color.main, 0.55) },
    Alert: {
      brandColor: lighten(color.light, 0.6),
      brandStandardBg: darken(color.light, 0.9),
      brandIconColor: color.main,
      brandFilledBg: color.dark,
      brandFilledColor: getContrastText(color.dark),
    },
  };
}

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: { palette: { brand: brandLight, ...lightTokens(brandLight) } },
    dark: { palette: { brand: brandDark, ...darkTokens(brandDark) } },
  },
});
```

`palette.LinearProgress`などは、書いたキーだけが既定の値に混ぜられます。既定の`primaryBg`などは消えません。

## TypeScriptの宣言

### テーマの型

`palette`に足した色は、`Palette`（作られたテーマの型）と`PaletteOptions`（`createTheme()`に渡す型）の両方に足します。`Palette`に足さないと`theme.palette.brand`が型の誤りになり、`PaletteOptions`に足さないと`createTheme()`に渡すところで型の誤りになります。

```ts
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
```

`Palette['primary']`は`PaletteColor`（`light`・`main`・`dark`・`contrastText`）で、`PaletteOptions['primary']`は`PaletteColorOptions`（`main`だけが必須の形か、`50`〜`A700`の段を持つ形）です。

### 部品ごとの宣言

`color`のpropで独自の色を選べるようにするには、部品ごとに`PropsColorOverrides`の型に色の名前を足します。名前は部品ごとに違い、宣言する場所（`declare module`の後ろの文字）も部品ごとに違います。

| `color`のprop | 広げる型 | `declare module` |
| --- | --- | --- |
| Alert | `AlertPropsColorOverrides` | `'@mui/material/Alert'` |
| AppBar | `AppBarPropsColorOverrides` | `'@mui/material/AppBar'` |
| Badge | `BadgePropsColorOverrides` | `'@mui/material/Badge'` |
| Button | `ButtonPropsColorOverrides` | `'@mui/material/Button'` |
| ButtonGroup | `ButtonGroupPropsColorOverrides` | `'@mui/material/ButtonGroup'` |
| Checkbox | `CheckboxPropsColorOverrides` | `'@mui/material/Checkbox'` |
| Chip | `ChipPropsColorOverrides` | `'@mui/material/Chip'` |
| CircularProgress | `CircularProgressPropsColorOverrides` | `'@mui/material/CircularProgress'` |
| Fab | `FabPropsColorOverrides` | `'@mui/material/Fab'` |
| FormControl | `FormControlPropsColorOverrides` | `'@mui/material/FormControl'` |
| FormLabel | `FormLabelPropsColorOverrides` | `'@mui/material/FormLabel'` |
| Icon | `IconPropsColorOverrides` | `'@mui/material/Icon'` |
| IconButton | `IconButtonPropsColorOverrides` | `'@mui/material/IconButton'` |
| InputBase、Input、FilledInput、OutlinedInput | `InputBasePropsColorOverrides` | `'@mui/material/InputBase'` |
| LinearProgress | `LinearProgressPropsColorOverrides` | `'@mui/material/LinearProgress'` |
| Pagination | `PaginationPropsColorOverrides` | `'@mui/material/Pagination'` |
| PaginationItem | `PaginationItemPropsColorOverrides` | `'@mui/material/PaginationItem'` |
| Radio | `RadioPropsColorOverrides` | `'@mui/material/Radio'` |
| Slider | `SliderPropsColorOverrides` | `'@mui/material/Slider'` |
| SvgIcon（`@mui/icons-material`のアイコンを含む） | `SvgIconPropsColorOverrides` | `'@mui/material/SvgIcon'` |
| Switch | `SwitchPropsColorOverrides` | `'@mui/material/Switch'` |
| TextField | `TextFieldPropsColorOverrides` | `'@mui/material/TextField'` |
| ToggleButton | `ToggleButtonPropsColorOverrides` | `'@mui/material/ToggleButton'` |
| ToggleButtonGroup | `ToggleButtonGroupPropsColorOverrides` | `'@mui/material/ToggleButtonGroup'` |
| Typography、Link | `TypographyPropsColorOverrides` | `'@mui/material/Typography'` |

v9.6.0の型には`CardPropsColorOverrides`もありますが、宣言の上に「使われていない」というコメントがあり、Cardに`color`のpropはありません。

Typographyの`color`の型は、色の名前のほかに任意の文字も受け取ります（`string & {}`）。そのため`<Typography color="brand">`は、宣言しなくても型が通ります。色が当たるのは、Typographyのスタイルが`palette`の色ごとに作る`color`の値（`main`を持つ色の名前）と、`textPrimary`・`textSecondary`・`textDisabled`だけです。`color="brand.dark"`のような点つきの値は、型は通りますが色は当たりません。`brand`の`dark`を使うときは`sx={{ color: 'brand.dark' }}`と書きます。

### 全部をまとめた宣言

よく使う部品に`brand`を足す宣言をまとめると、次のようになります。プロジェクトに1つ、`theme.d.ts`のような名前のファイルを作って置きます。先頭の`import '@mui/material/styles';`は2つの役割を持ちます。1つは、このファイルをモジュールにすることです。`import`か`export`の文が1つも無いファイルでは、`declare module`がモジュールの拡張でなく新しいモジュールの宣言になり、MUIの型が見えなくなります。もう1つは、拡張する先のモジュールを型の確かめの対象に入れることです。プロジェクトのどのファイルからも読み込まれていないモジュールを拡張すると、TypeScript 5.9では「Invalid module name in augmentation」という誤りになります（この本の確かめで、宣言のファイルだけを型の確かめにかけたときに出ました）。`@mui/material/Button`などは、部品を使うファイルが読み込んでいれば足りますが、まだ使っていない部品の宣言を書くときは、同じように`import '@mui/material/Button';`も書きます。

```ts
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/IconButton' {
  interface IconButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Radio' {
  interface RadioPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/TextField' {
  interface TextFieldPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/CircularProgress' {
  interface CircularProgressPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/SvgIcon' {
  interface SvgIconPropsColorOverrides {
    brand: true;
  }
}
```

## 色の段を持たせる

Tailwind CSSの色は、`brand-50`から`brand-950`までの段で選びます。MUIの色のオブジェクトにも、`50`〜`900`のキーを持たせられます（MUIの`@mui/material/colors`の色は、`50`〜`900`と`A100`・`A200`・`A400`・`A700`を持ちます）。

段を持つオブジェクトを`augmentColor`に渡すと、`main`が無ければ`500`が`main`に、`light`が無ければ`300`が`light`に、`dark`が無ければ`700`が`dark`になります（`augmentColor`の引数の`mainShade`・`lightShade`・`darkShade`の既定値）。段から計算せずに、そのまま使われます。

```ts
import { createTheme, type Color } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    // 段のキーも型で読めるようにする
    brand: Palette['primary'] & Partial<Color>;
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

const BRAND = {
  50: '#f3f0fc',
  100: '#e2dbf8',
  200: '#c6b7f1',
  300: '#a68fe8',
  400: '#8565dc',
  500: '#6a45d0',
  600: '#5b3cc4',
  700: '#4a30a3',
  800: '#3a2680',
  900: '#2b1c5e',
};

const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  palette: {
    // mainを600にする。lightは300、darkは700になる
    brand: augmentColor({ color: { ...BRAND, main: BRAND[600] }, name: 'brand' }),
  },
});

theme.palette.brand[100]; // '#e2dbf8'
```

`sx`では、`'brand.100'`のように段の名前をそのまま書けます。CSSテーマ変数を有効にしたテーマでは、段ごとに`--mui-palette-brand-100`のような変数も作られます。段には`Channel`の変数は作られません。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><div class="x2"></div><p class="x3">50</p></div><div><div class="x4"></div><p class="x3">100</p></div><div><div class="x5"></div><p class="x3">200</p></div><div><div class="x6"></div><p class="x3">300</p></div><div><div class="x7"></div><p class="x3">400</p></div><div><div class="x8"></div><p class="x3">500</p></div><div><div class="x9"></div><p class="x3">600</p></div><div><div class="xa"></div><p class="x3">700</p></div><div><div class="xb"></div><p class="x3">800</p></div><div><div class="xc"></div><p class="x3">900</p></div></div><div class="xd"><div class="xe">Todo</div><div class="xf">In progress</div><div class="xg">Done</div><div class="xh">Blocked</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xd{display:flex}.x0{flex-direction:column;width:100%;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.xd{flex-direction:row;gap:8px;flex-wrap:wrap}.x1{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px}.x2,.x4,.x5,.x6,.x7,.x8,.x9,.xa,.xb,.xc{height:40px;border-radius:2px}.x2{background-color:#f3f0fc}.x4{background-color:#e2dbf8}.x5{background-color:#c6b7f1}.x6{background-color:#a68fe8}.x7{background-color:#8565dc}.x8{background-color:#6a45d0}.x9{background-color:#5b3cc4}.xa{background-color:#4a30a3}.xb{background-color:#3a2680}.xc{background-color:#2b1c5e}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-top:4px;font-family:monospace;font-size:12px;text-align:center}.xe,.xf,.xg,.xh{padding-left:8px;padding-right:8px;padding-top:2px;padding-bottom:2px;border-radius:4px;font-size:13px}.xe{background-color:#f3f0fc;color:#3a2680}.xf{background-color:#e2dbf8;color:#2b1c5e}.xg{background-color:#5b3cc4;color:#fff}.xh{border:1px solid;border-color:#a68fe8;color:#4a30a3}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:16px}</style>
```

```tsx:BrandShades.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// テーマの型にbrandを足す（同じ宣言は、ほかのデモにもある）
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

// Tailwind CSSのbrand-50〜brand-900のような段を、palette.brandの50〜900に置く
const BRAND = {
  50: '#f3f0fc',
  100: '#e2dbf8',
  200: '#c6b7f1',
  300: '#a68fe8',
  400: '#8565dc',
  500: '#6a45d0',
  600: '#5b3cc4',
  700: '#4a30a3',
  800: '#3a2680',
  900: '#2b1c5e',
};

// mainが無いときは500がmainに、300がlightに、700がdarkになる。ここではmainを600にする
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    brand: augmentColor({ color: { ...BRAND, main: BRAND[600] }, name: 'brand' }),
  },
});

const STEPS = Object.keys(BRAND);

export default function BrandShades() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: 0.5 }}>
          {STEPS.map((step) => (
            <Box key={step}>
              {/* sxでは'brand.500'のように、段の名前をそのまま書ける */}
              <Box sx={{ height: 40, borderRadius: 0.5, bgcolor: `brand.${step}` }} />
              <Typography sx={{ mt: 0.5, fontFamily: 'monospace', fontSize: 12, textAlign: 'center' }}>{step}</Typography>
            </Box>
          ))}
        </Box>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, bgcolor: 'brand.50', color: 'brand.800' }}>Todo</Box>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, bgcolor: 'brand.100', color: 'brand.900' }}>In progress</Box>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, bgcolor: 'brand.main', color: 'brand.contrastText' }}>Done</Box>
          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, fontSize: 13, border: 1, borderColor: 'brand.300', color: 'brand.700' }}>
            Blocked
          </Box>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```

`Partial<Color>`の`Color`は`A100`〜`A700`も持つ型です。段を自分で決めた名前だけにしたいときは、`{ 50: string; 100: string; … }`のように型を書きます。

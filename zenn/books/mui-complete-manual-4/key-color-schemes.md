---
title: "テーマのキー：colorSchemes・opacity・overlays"
---

CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）は、ライトとダークのように、複数の配色を1つのテーマに持てます。配色ごとの値を入れておくのが`colorSchemes`で、配色によって変わる値は`palette`、`opacity`、`overlays`の3つです。この章では、`colorSchemes`と、`opacity`、`overlays`、`defaultColorScheme`を説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

この本のキーの値は、`createTheme({ cssVariables: { colorSchemeSelector: 'data-theme' }, colorSchemes: { light: true, dark: true } })`で作ったテーマから取っています。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `colorSchemes` | `light`と`dark`の2つの配色 | ライトと同じ | なし |
| `opacity.inputPlaceholder` | `0.42` | `0.5` | `--mui-opacity-inputPlaceholder` |
| `opacity.inputUnderline` | `0.42` | `0.7` | `--mui-opacity-inputUnderline` |
| `opacity.switchTrack` | `0.38` | `0.3` | `--mui-opacity-switchTrack` |
| `opacity.switchTrackDisabled` | `0.12` | `0.2` | `--mui-opacity-switchTrackDisabled` |
| `overlays` | `[]` | 25個のグラデーション | `--mui-overlays-0`から`--mui-overlays-24` |
| `defaultColorScheme` | `light` | ライトと同じ | なし |

どのキーも、`cssVariables`を有効にしたときだけ作られます（`colorSchemes`と`defaultColorScheme`は、`cssVariables`を付けずに`colorSchemes`を渡したときも作られます）。ダークの値は、`colorSchemes.dark`の下の同じ名前のキーの値です。

## `colorSchemes`

配色の名前（`light`、`dark`）ごとに、その配色の`palette`、`opacity`、`overlays`を入れたオブジェクトです。

```js
theme.colorSchemes.light; // { palette, opacity, overlays }
theme.colorSchemes.dark; // { palette, opacity, overlays }
```

`createTheme()`には、作りたい配色を`colorSchemes`で渡します。`true`を渡すと、その配色の既定の値で作られます。オブジェクトを渡すと、その中の値が既定の値に重なります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: true,
  },
});
```

`colorSchemes`を渡さず、`palette`も渡さないときは、`{ light: true }`として扱われ、ライトだけのテーマになります。`palette`を渡したときは、その`palette`が`defaultColorScheme`の配色になります。

`colorSchemes`の`palette`は、配色ごとに`createPalette()`で作り直されます。そのため、`palette.primary.light`や部品ごとの色（`palette.Alert.errorColor`など）は、配色ごとに、その配色の`mode`に合わせて計算されます。

### 中身は`palette`・`opacity`・`overlays`の写し

`colorSchemes.light`と`colorSchemes.dark`の下のキーは、テーマの`palette`、`opacity`、`overlays`と同じ形です。`createTheme()`は最後に、`defaultColorScheme`の配色の中身を、テーマの直下にそのまま置きます。既定の`defaultColorScheme`は`light`なので、次の関係になります。

- `theme.palette`は`theme.colorSchemes.light.palette`と同じオブジェクトです。`theme.opacity`と`theme.overlays`も同じです
- `theme.colorSchemes.dark`の下のキーの値は、ほかの章の表の「既定値（ダーク）」の列の値です。たとえば`colorSchemes.dark.palette.primary.main`は`#90caf9`です

キーの意味は、`palette`の各キーの章と、この章の`opacity`と`overlays`の説明を見てください。ここでは、写しにならないキーだけを説明します。

次の見本は、`theme.colorSchemes`の`light`と`dark`から、`palette.mode`と`palette.primary.main`を読んで描いたものです。

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">defaultColorScheme: <code>light</code></p><div class="x2"><div class="x3" style="--scheme-divider: rgba(0, 0, 0, 0.12); --scheme-background: #fff; --scheme-text: rgba(0, 0, 0, 0.87); --scheme-primary: #1976d2;"><h6 class="x4">colorSchemes.light</h6><p class="x1">palette.mode: light</p><div class="x5"><div class="x6"></div><p class="x1">primary.main #1976d2</p></div></div><div class="x3" style="--scheme-divider: rgba(255, 255, 255, 0.12); --scheme-background: #121212; --scheme-text: #fff; --scheme-primary: #90caf9;"><h6 class="x4">colorSchemes.dark</h6><p class="x1">palette.mode: dark</p><div class="x5"><div class="x6"></div><p class="x1">primary.main #90caf9</p></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x5{display:flex}.x0{flex-direction:column;width:100%;max-width:520px}.x2,.x5{flex-direction:row}.x2{gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x5{align-items:center;margin-top:var(--mui-spacing)}.x1,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x1{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x4{font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.x3{flex:1 1 200px;padding:calc(2 * var(--mui-spacing));border-radius:4px;border:1px solid;border-color:var(--scheme-divider);background-color:var(--scheme-background);color:var(--scheme-text)}.x6{width:24px;height:24px;border-radius:calc(var(--mui-shape-borderRadius) * 0.5);background-color:var(--scheme-primary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

:::details SchemeValues.tsx（コード、76行）
```tsx:SchemeValues.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled, useTheme, type CssVarsTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const SCHEMES = ['light', 'dark'] as const;

// primary.mainの色を見せる四角の1辺
const SWATCH_SIZE = 24;

// 配色ごとの値を見せる面。地・文字・枠の色は、その配色の値をCSS変数で受け取る。
// テーマの色（theme.vars）で書くと、読んでいる画面の配色に合わせて両方が同じ色になってしまう
const SchemeCard = styled('div')(({ theme }) => ({
  flex: '1 1 200px',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: '1px solid',
  borderColor: 'var(--scheme-divider)',
  backgroundColor: 'var(--scheme-background)',
  color: 'var(--scheme-text)',
}));

// 色の四角と値を横に並べる行。縦の中心をそろえる
const PrimaryRow = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  marginTop: theme.spacing(1),
}));

// 角は基準の値（shape.borderRadius）の半分。theme.varsの値はvar()の文字なので、calc()で半分にする
const PrimarySwatch = styled('div')(({ theme }) => ({
  width: SWATCH_SIZE,
  height: SWATCH_SIZE,
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 0.5)`,
  backgroundColor: 'var(--scheme-primary)',
}));

export default function SchemeValues() {
  // CSSテーマ変数を有効にしたテーマ。colorSchemesの型はCssVarsThemeにある
  const theme = useTheme<CssVarsTheme>();
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Typography variant="body2">
        defaultColorScheme: <code>{theme.defaultColorScheme}</code>
      </Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {SCHEMES.map((scheme) => {
          const palette = theme.colorSchemes[scheme]?.palette;
          if (!palette) return null;
          return (
            // 見本の地と文字は、その配色の値をそのまま使う（読んでいる画面の配色に関係なく同じに見える）
            <SchemeCard
              key={scheme}
              style={
                {
                  '--scheme-divider': palette.divider,
                  '--scheme-background': palette.background.default,
                  '--scheme-text': palette.text.primary,
                  '--scheme-primary': palette.primary.main,
                } as CSSProperties
              }
            >
              <Typography variant="subtitle2">colorSchemes.{scheme}</Typography>
              <Typography variant="body2">palette.mode: {palette.mode}</Typography>
              <PrimaryRow direction="row" spacing={1}>
                <PrimarySwatch />
                <Typography variant="body2">primary.main {palette.primary.main}</Typography>
              </PrimaryRow>
            </SchemeCard>
          );
        })}
      </Stack>
    </Stack>
  );
}
```
:::

:::message
CSSテーマ変数を使うテーマでは、画面をダークに切り替えても、`ThemeProvider`はテーマを作り直しません（`forceThemeRerender`を付けた場合を除く）。部品の`sx`や`styled`で受け取る`theme.palette`は、`defaultColorScheme`の配色（既定ではライト）の値のままです。`theme.palette.mode === 'dark'`で分けるスタイルはダークで働かないので、`theme.applyStyles('dark', { … })`か`theme.vars`を使います。
:::

### `colorSchemes.light.palette.mode`

ライトの配色の`palette.mode`で、値は`light`です。`colorSchemes.dark.palette.mode`は`dark`です。

`mode`はその配色の`palette`を作るときに、どちらの既定の色（`text`、`background`、`action`など）を使うかと、部品ごとの色をどちらの計算で作るかを決めます。CSS変数にはなりません（`shouldSkipGeneratingVar`が`palette.mode`を外します）。代わりに、配色ごとのCSSの規則にCSSの`color-scheme`（`color-scheme: dark`など）が入ります。`cssVariables`の`disableCssColorScheme`を`true`にすると、`color-scheme`は入りません。

### `colorSchemes.dark.palette.mode`

ダークの配色の`palette.mode`で、値は`dark`です。決めることは`colorSchemes.light.palette.mode`と同じです。

### `colorSchemes.dark.palette.text.icon`

ダークの配色だけにあるキーで、値は`rgba(255, 255, 255, 0.5)`です。ダークの既定の色（`@mui/material/styles/createPalette.js`）に入っていて、ライトの既定の色には無いので、ライトの配色にはありません。CSS変数`--mui-palette-text-icon`は、ダークの配色の規則にだけ書き出されます。v9.6.0の部品のソースに、このキーを読むところはありません。型（`TypeText`）にも入っていません。

### `colorSchemes.dark.palette.AppBar.darkBg`

ダークの配色だけにあるキーで、値は`var(--mui-palette-background-paper, #121212)`です。CSS変数は`--mui-palette-AppBar-darkBg`です。

AppBarの`enableColorOnDark`が`false`（既定値）のとき、ダークではAppBarの地がこの色になります。`color="primary"`などの指定より優先されるので、ダークのAppBarは既定では`palette.background.paper`の暗い地になります。`enableColorOnDark`を付けると使われず、`color`の色で描かれます。`color="inherit"`と`color="transparent"`のAppBarでも使われません。

ライトの配色にはこの変数が無いので、ライトではAppBarの`color`の色がそのまま出ます。

### `colorSchemes.dark.palette.AppBar.darkColor`

ダークの配色だけにあるキーで、値は`var(--mui-palette-text-primary, #fff)`です。CSS変数は`--mui-palette-AppBar-darkColor`です。`darkBg`と同じ条件で、ダークのAppBarの文字の色になります。

:::message
`defaultColorScheme`を`dark`にすると、`--mui-palette-AppBar-darkBg`、`--mui-palette-AppBar-darkColor`と、`--mui-overlays-0`から`--mui-overlays-24`までの変数は、`:root`の規則には書かれず、ダークの規則（`[data-theme="dark"]`など）にだけ書かれます（`@mui/material/styles/excludeVariablesFromRoot.js`）。ライトの配色はこれらの変数を持たないので、`:root`に書くと、ライトの範囲にも値が受け継がれてしまうためです。
:::

### `colorSchemes.light.overlays`

ライトの配色の`overlays`で、既定値は空の配列（`[]`）です。ライトのPaperには、重ねる色がありません。

### `colorSchemes.dark.overlays`

ダークの配色の`overlays`で、既定値は25個の値の配列です。0番目が`none`、1番目からは`linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051))`のように、白をごく薄く重ねるグラデーションです。番号が大きいほど白が濃くなり、24番目は`0.165`です。意味は下の`overlays`の説明を見てください。

## `opacity`

部品の一部を半透明にするときの濃さです。CSSテーマ変数を使うテーマだけが持つキーで、配色ごとに値が違います。部品はCSS変数（`--mui-opacity-switchTrack`など）として読みます。

| キー | ライト | ダーク | CSS変数 |
| --- | --- | --- | --- |
| `opacity.inputPlaceholder` | `0.42` | `0.5` | `--mui-opacity-inputPlaceholder` |
| `opacity.inputUnderline` | `0.42` | `0.7` | `--mui-opacity-inputUnderline` |
| `opacity.switchTrack` | `0.38` | `0.3` | `--mui-opacity-switchTrack` |
| `opacity.switchTrackDisabled` | `0.12` | `0.2` | `--mui-opacity-switchTrackDisabled` |

CSSテーマ変数を使わないテーマでは、部品は同じ値をスタイルの中に直接書いています。

次の見本の左は既定の値、右は囲んだ要素で4つの変数を上書きしたものです。下線を持つ入力欄は`variant="standard"`と`variant="filled"`だけなので、見本の入力欄は`standard`で、ラベルを付けずに描いています。`standard`と`filled`は、この本の勧める形（ラベルを枠の外の上に置いた`outlined`。「MUIリセット：入力欄のラベルを枠の外に置く」）ではなく、キーの説明のために描いたものです。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3"><h6 class="x4">Default</h6><div class="x5"><div class="MuiInputBase-formControl x6"><span aria-invalid="false" aria-label="Default new task" id="_r_1_" class="x7" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Add a task</span></span></div></div><div class="x8"><span class="x9"><span class="xa"><input role="switch" aria-label="Default off" class="MuiSwitch-input xb" type="checkbox" style=""><span class="xc"></span></span><span class="MuiSwitch-track xd"></span></span><span class="x9"><span class="Mui-disabled Mui-disabled Mui-disabled xa"><input disabled="" role="switch" aria-label="Default off and disabled" class="MuiSwitch-input xb" type="checkbox" style=""><span class="xc"></span></span><span class="MuiSwitch-track xd"></span></span><span class="x9"><span class="Mui-disabled Mui-disabled Mui-checked Mui-disabled xa"><input disabled="" role="switch" aria-label="Default on and disabled" class="MuiSwitch-input xb" type="checkbox" checked="" style=""><span class="xc"></span></span><span class="MuiSwitch-track xd"></span></span></div></div></div><div class="x0"><div class="x3"><h6 class="x4">Stronger</h6><div class="x5"><div class="MuiInputBase-formControl x6"><span aria-invalid="false" aria-label="Stronger new task" id="_r_2_" class="x7" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.7;">Add a task</span></span></div></div><div class="x8"><span class="x9"><span class="xa"><input role="switch" aria-label="Stronger off" class="MuiSwitch-input xb" type="checkbox" style=""><span class="xc"></span></span><span class="MuiSwitch-track xd"></span></span><span class="x9"><span class="Mui-disabled Mui-disabled Mui-disabled xa"><input disabled="" role="switch" aria-label="Stronger off and disabled" class="MuiSwitch-input xb" type="checkbox" style=""><span class="xc"></span></span><span class="MuiSwitch-track xd"></span></span><span class="x9"><span class="Mui-disabled Mui-disabled Mui-checked Mui-disabled xa"><input disabled="" role="switch" aria-label="Stronger on and disabled" class="MuiSwitch-input xb" type="checkbox" checked="" style=""><span class="xc"></span></span><span class="MuiSwitch-track xd"></span></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167,202,237);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-palette-Switch-primaryDisabledColor:rgb(64,90,112);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.x0{--mui-opacity-inputPlaceholder:0.7;--mui-opacity-inputUnderline:0.9;--mui-opacity-switchTrack:0.6;--mui-opacity-switchTrackDisabled:0.3;display:flex;flex-direction:column;flex:1 1 220px}.mui-demo{justify-content:center;padding:24px;display:flex}.x8,.x1,.x3,.x2{display:flex}.x8,.x1{flex-direction:row}.x1{gap:calc(4 * var(--mui-spacing));flex-wrap:wrap;width:100%}.x3,.x2{flex-direction:column}.x2{flex:1 1 220px}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.x5,.x9,.xa{display:inline-flex}.x5{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x9{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xa{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x6{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x7{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xb{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xc{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xd{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.x6.Mui-disabled{color:var(--mui-palette-text-disabled)}label+.x6{margin-top:16px}.x6::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x6::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x6.Mui-disabled:before{border-bottom-style:dotted}.x6::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x7::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-left:var(--mui-spacing)}.xa.Mui-checked{transform:translateX(20px)}.xa.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.xa.Mui-checked+.MuiSwitch-track{opacity:0.5}.xa.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.xa .MuiSwitch-input{left:-100%;width:300%}.xa.Mui-checked{color:var(--mui-palette-primary-main)}.xa.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.xa.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xd{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

:::details OpacityTokens.tsx（コード、55行）
```tsx:OpacityTokens.tsx
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 220;

// 既定の側と上書きした側を、同じ幅で左右に並べる
const Column = styled(Stack)({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
});

// opacityの値もCSS変数なので、囲んだ要素で上書きできる
const StrongerOpacity = styled(Column)({
  '--mui-opacity-inputPlaceholder': '0.7',
  '--mui-opacity-inputUnderline': '0.9',
  '--mui-opacity-switchTrack': '0.6',
  '--mui-opacity-switchTrackDisabled': '0.3',
});

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2">{title}</Typography>
      {/* プレースホルダーの濃さがopacity.inputPlaceholder、下線の濃さがopacity.inputUnderline */}
      {/* 下線を持つのはstandardとfilledだけなので、この欄だけstandardで描く。ラベルは付けない */}
      <TextField
        variant="standard"
        placeholder="Add a task"
        slotProps={{ htmlInput: { 'aria-label': `${title} new task` } }}
      />
      {/* 溝の濃さがopacity.switchTrack、無効のときがopacity.switchTrackDisabled */}
      <Stack direction="row" spacing={1}>
        <Switch slotProps={{ input: { 'aria-label': `${title} off` } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': `${title} off and disabled` } }} />
        <Switch disabled defaultChecked slotProps={{ input: { 'aria-label': `${title} on and disabled` } }} />
      </Stack>
    </Stack>
  );
}

export default function OpacityTokens() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Column>
        <Sample title="Default" />
      </Column>
      <StrongerOpacity>
        <Sample title="Stronger" />
      </StrongerOpacity>
    </Stack>
  );
}
```
:::

### `opacity.inputPlaceholder`

入力欄のプレースホルダーの濃さです。TextFieldのどの`variant`でも使われます（InputBaseの`::placeholder`の`opacity`）。既定値は、ライトが`0.42`、ダークが`0.5`です。

既定のテーマのTextFieldは、ラベルが入力欄の中から浮き上がります。ラベルが入力欄の中に重なっている（浮き上がる前の）ときは、プレースホルダーは隠れ、フォーカスしたときにこの濃さで出ます。ラベルを枠の外の上に置く形（「MUIリセット：入力欄のラベルを枠の外に置く」）では、ラベルが入力欄の中に入らないので、プレースホルダーは空の欄でいつもこの濃さで見えます。

### `opacity.inputUnderline`

`variant="standard"`と`variant="filled"`の入力欄の、下線の濃さです。下線は`palette.common.onBackground`（ライトは黒、ダークは白）をこの濃さにした色の、1pxの線です。既定値は、ライトが`0.42`、ダークが`0.7`です。ポインターを乗せたときの2pxの線と、フォーカスしたときの線は、この値を使いません。

### `opacity.switchTrack`

Switchの溝（track）の濃さです。既定値は、ライトが`0.38`、ダークが`0.3`です。選んでいないときの溝は、`palette.common.onBackground`をこの濃さで描きます。

既定では、溝の`opacity`にこの値を入れます。テーマの`focusVisible`を有効にしたときは、`opacity`を使わず、溝の色にこの濃さを掛けます。

### `opacity.switchTrackDisabled`

無効にしたSwitchの溝の濃さです。既定値は、ライトが`0.12`、ダークが`0.2`です。選んだ状態で無効にしたときも、この濃さです。

### 変え方

`colorSchemes`の配色ごとに、`opacity`を渡します。渡したキーだけが置き換わります。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { opacity: { inputPlaceholder: 0.6, switchTrack: 0.5 } },
    dark: { opacity: { inputPlaceholder: 0.7 } },
  },
});
```

## `overlays`

Paperに重ねる色の配列です。番号はPaperの`elevation`（0から24）です。CSSテーマ変数を使うテーマだけが持つキーで、既定値は、ライトが空の配列、ダークが25個のグラデーションです（上の`colorSchemes.dark.overlays`）。CSS変数は`--mui-overlays-0`から`--mui-overlays-24`です。

Paperは、`variant="elevation"`（既定値）のとき、`theme.vars.overlays[elevation]`をCSS変数`--Paper-overlay`に入れ、`background-image`に使います。ダークでは、`elevation`が高いPaperほど白が多く重なり、明るく見えます。Paperを土台にした部品（Card、AppBar、Menuの面、Dialogの面など）も同じです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><p class="x2">elevation 0</p></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><p class="x2">elevation 1</p></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><p class="x2">elevation 4</p></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-8); --Paper-overlay: var(--mui-overlays-8);"><p class="x2">elevation 8</p></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-16); --Paper-overlay: var(--mui-overlays-16);"><p class="x2">elevation 16</p></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-24); --Paper-overlay: var(--mui-overlays-24);"><p class="x2">elevation 24</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);--mui-shadows-16:0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12);--mui-shadows-24:0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-0:none;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));--mui-overlays-8:linear-gradient(rgba(255 255 255 / 0.119),rgba(255 255 255 / 0.119));--mui-overlays-16:linear-gradient(rgba(255 255 255 / 0.147),rgba(255 255 255 / 0.147));--mui-overlays-24:linear-gradient(rgba(255 255 255 / 0.165),rgba(255 255 255 / 0.165));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;padding:var(--mui-spacing)}.x1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:120px;padding:calc(2 * var(--mui-spacing))}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:Overlays.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const ELEVATIONS = [0, 1, 4, 8, 16, 24];

// 6つの見本を同じ幅で並べる
const SAMPLE_WIDTH = 120;

// 高さ（elevation）ごとのPaper。地の色と影はPaperのelevationが決めるので、ここでは大きさだけを決める
const ElevationSample = styled(Paper)(({ theme }) => ({
  width: SAMPLE_WIDTH,
  padding: theme.spacing(2),
}));

export default function Overlays() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', p: 1 }}>
      {/* ダークではoverlays[elevation]が地に重なり、高いPaperほど明るくなる */}
      {ELEVATIONS.map((elevation) => (
        <ElevationSample key={elevation} elevation={elevation}>
          <Typography variant="body2">elevation {elevation}</Typography>
        </ElevationSample>
      ))}
    </Stack>
  );
}
```

ライトの見本では、どの`elevation`でも地は白で、影だけが変わります。ダークの見本では、地の明るさも変わります。

グラデーションの濃さは、`elevation`から次の式で計算されます（`@mui/material/styles/getOverlayAlpha.js`）。`elevation`が1以上なら`4.5 × ln(elevation + 1) + 2`（`ln`は自然対数）を100で割り、小数第3位で丸めた値です。

### 変え方

配列を丸ごと渡します。型（`Overlays`）は、25個の要素の組です。

```ts
import { createTheme, type Overlays } from '@mui/material/styles';

// ダークでもPaperに色を重ねない
const noOverlays = Array.from({ length: 25 }, () => 'none') as Overlays;

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: true,
    dark: { overlays: noOverlays },
  },
});
```

ライトの配色に`overlays`を渡すと、ライトのPaperにもその色が重なります。

## `defaultColorScheme`

既定の配色の名前です。既定値は`light`です。

`createTheme()`は、この配色の`palette`、`opacity`、`overlays`をテーマの直下に置きます。CSSの規則では、この配色の変数が`:root`（`rootSelector`）にも書かれ、配色を示す属性やクラスが無い要素にも効きます。ほかの配色の変数は、その配色のセレクター（`[data-theme="dark"]`など）にだけ書かれます。

次のように決まります。

- `defaultColorScheme`を渡したときは、その値です
- 渡さず、`palette.mode`を渡したときは、その値です。`createTheme({ cssVariables: true, palette: { mode: 'dark' } })`は、ダークだけのテーマになります
- どちらも渡さないときは`light`です

```ts
const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: { light: true, dark: true },
  defaultColorScheme: 'dark',
});

theme.palette.mode; // 'dark'
```

`defaultColorScheme`に渡した配色が`colorSchemes`に無いときは、`light`と`dark`ならその既定の値で作られます。

## CSSテーマ変数を使わないテーマの`colorSchemes`

`cssVariables`を付けずに`colorSchemes`を渡すと、テーマは`colorSchemes`と`defaultColorScheme`を持ちますが、中身は`palette`だけで、`opacity`と`overlays`はありません。部品ごとの色（`palette.Alert`など）も作られません。CSS変数も作られないので、配色が変わると、`ThemeProvider`がその配色の`palette`をテーマに重ねて、部品を描き直します。

## 型

```ts
interface ColorSystem {
  palette: Palette & CssVarsPalette;
  opacity: Opacity;
  overlays: Overlays;
}

interface Opacity {
  inputPlaceholder: number;
  inputUnderline: number;
  switchTrackDisabled: number;
  switchTrack: number;
}

// string | undefinedを25個並べた組（elevationの0から24）
type Overlays = [string | undefined, string | undefined, string | undefined, /* … */];

interface CssVarsTheme extends ColorSystem {
  colorSchemes: Partial<Record<SupportedColorScheme, ColorSystem>>;
  defaultColorScheme: SupportedColorScheme;
  // …
}
```

`createTheme()`の`colorSchemes`に渡す型は`ColorSystemOptions`で、`palette`、`opacity`、`overlays`のどれも省けます。`opacity`は`Partial<Opacity>`なので、キーを1つだけ渡せます。

`theme.colorSchemes`や`theme.vars`を型のうえで読むには、`CssThemeVariables`を広げて、CSSテーマ変数を使うことを宣言します。`opacity`と`overlays`は、広げても`Theme`の型の直下には入りません。`theme.vars.opacity`か`theme.colorSchemes.light?.opacity`で読みます。

```ts
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}
```

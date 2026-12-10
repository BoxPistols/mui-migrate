---
title: "テーマのキー：typographyの基本の値"
---

`typography`は文字の書体、大きさ、太さを決めるキーです。この章では、`h1`や`body1`のようなバリアントの元になる8つのキー（書体、基準の大きさ、4つの太さ、remへの換算）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.fontSize` | `14` | ライトと同じ | なし |
| `typography.htmlFontSize` | `16` | ライトと同じ | なし |
| `typography.fontWeightLight` | `300` | ライトと同じ | なし |
| `typography.fontWeightRegular` | `400` | ライトと同じ | なし |
| `typography.fontWeightMedium` | `500` | ライトと同じ | なし |
| `typography.fontWeightBold` | `700` | ライトと同じ | なし |
| `typography.pxToRem` | 関数 | 関数 | なし |

`typography`はライトとダークで同じ値です。`palette`のように配色ごとに分かれていません。

## バリアントはこの8つのキーから作られる

`createTheme()`は、渡された`typography`を`createTypography()`（`@mui/material/styles/createTypography.js`）に渡して、13のバリアント（`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`）と`inherit`を作ります。各バリアントは、次の5つの値から作られます。

- `fontFamily`は`typography.fontFamily`の値
- `fontWeight`は`fontWeightLight`、`fontWeightRegular`、`fontWeightMedium`のどれか
- `fontSize`は、Material Designの仕様のpxの値を`pxToRem()`でremにした値
- `lineHeight`は単位の無い数
- `letterSpacing`は、仕様のpxの字間をpxの大きさで割ったem。`fontFamily`が既定値のときだけ付きます

この計算は`createTheme()`を呼んだときに1回だけ行われます。そのため、基本のキーとバリアントの関係には次の決まりがあります。

- 同じ`createTheme()`の呼び出しで基本のキーを渡すと、バリアントもその値で作られます。`fontWeightMedium: 600`を渡すと、`h6`、`subtitle2`、`button`の太さも600になります
- 作ったテーマを`createTheme(theme, { typography: { fontSize: 13 } })`のように2つ目の引数で変えても、バリアントは作り直されません。`typography.fontSize`は13になりますが、`body1.fontSize`は`1rem`のままで、`pxToRem()`も14を基準にしたままです
- 作ったテーマの`theme.typography.fontFamily`を書き換えても、バリアントは変わりません

すべてのバリアントに同じスタイルを足すときは、`allVariants`を渡します。`allVariants`は各バリアントの既定値の後に混ぜられるので、既定値より優先されます。バリアントごとに渡した値（`button: { ... }`など）は、さらにその後に混ぜられるので、`allVariants`より優先されます。渡した`allVariants`は、`theme.typography.allVariants`としても残ります。既定のテーマには、このキーはありません。

```ts
const theme = createTheme({
  typography: {
    allVariants: { fontFeatureSettings: '"palt"' },
  },
});
```

`typography`には、`palette`を受け取ってオブジェクトを返す関数も渡せます。

```ts
const theme = createTheme({
  typography: (palette) => ({
    caption: { color: palette.text.secondary },
  }),
});
```

## `typography.fontFamily`

すべての文字の書体です。既定値は`"Roboto", "Helvetica", "Arial", sans-serif`です。CSSの`font-family`にそのまま入る文字列です。

この値は、13のバリアントすべての`fontFamily`に写されます。バリアントを通さずに、この値を直接読む部品もあります。v9.6.0では、Avatar、Badge、BottomNavigationAction、Chip、ImageListItemBar、ListSubheader、StepIcon（丸の中の数字）、Tooltipです。

`sx`では`fontFamily: 'fontFamily'`と書くと、この値になります（`fontFamily`は`typography`の下のキーを探します）。

変えると、Typography、Button、TextField、Chipなど、文字を持つほぼすべての部品の書体が変わります。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><p class="x4">Default theme</p><h6 class="x5">Today's tasks</h6><p class="x6">3 tasks left. Review the release notes before Friday.</p><div class="x7"><span class="x0" role="button" style="text-align: center;">Add task</span><div class="x8"><span class="x9">In progress</span></div><div class="xa"><label class="xb" data-shrink="true" for="_r_3_" id="_r_3_-label">Task name</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_3_" class="xd" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write tests</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Task name</span></legend></fieldset></div></div></div><p class="xg">button.letterSpacing: 0.02857em</p></div><div class="x3"><p class="xh">fontFamily: Georgia, serif</p><h6 class="xi">Today's tasks</h6><p class="xj">3 tasks left. Review the release notes before Friday.</p><div class="x7"><span class="x1" role="button" style="letter-spacing: normal; text-align: center;">Add task</span><div class="xk"><span class="x9">In progress</span></div><div class="xa"><label class="xl" data-shrink="true" for="_r_6_" id="_r_6_-label">Task name</label><div class="MuiInputBase-formControl xm"><span aria-invalid="false" id="_r_6_" class="xd" style="overflow: hidden; white-space: nowrap; width: 169px; max-width: 100%;">Write tests</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Task name</span></legend></fieldset></div></div></div><p class="xn">button.letterSpacing: not set</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none}.x0{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{font-family:Georgia,"Times New Roman",serif;font-weight:500;font-size:0.875rem;line-height:1.75;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x7{display:flex}.x2{flex-direction:column;width:100%;max-width:560px}.x7{flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:16px}.x3{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x4,.xg,.x6,.x5,.xh,.xn,.xj,.xi{margin:0}.x4,.xg,.x6,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif}.x4,.xg,.x6{font-weight:400}.x4,.xg{font-size:0.75rem}.x4{line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.xg{line-height:1.66;letter-spacing:0.03333em}.x6{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6);margin-bottom:16px}.x5{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.xh,.xn,.xj,.xi{font-family:Georgia,"Times New Roman",serif}.xh,.xn,.xj{font-weight:400}.xh,.xn{font-size:0.75rem}.xh{line-height:2.66;text-transform:uppercase;color:rgba(0,0,0,0.6)}.xn{line-height:1.66}.xj{font-size:0.875rem;line-height:1.43;color:rgba(0,0,0,0.6);margin-bottom:16px}.xi{font-weight:500;font-size:1.25rem;line-height:1.6}.x8,.xk{max-width:100%}.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#1976d2;color:#fff}.xk{font-family:Georgia,"Times New Roman",serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#1976d2;color:#fff}.x9{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xa{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xb,.xl{color:rgba(0,0,0,0.6)}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xl{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:1rem;line-height:1.4375em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xe{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xm{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:1rem;line-height:1.4375em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:FontFamily.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const defaultTheme = createTheme();

// fontFamilyを変えると、すべてのバリアントと、fontFamilyを直接読む部品（Chipなど）が変わる
const serifTheme = createTheme({
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', defaultTheme],
  ['fontFamily: Georgia, serif', serifTheme],
];

export default function FontFamily() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              3 tasks left. Review the release notes before Friday.
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" />
              <TextField size="small" label="Task name" defaultValue="Write tests" />
            </Stack>
            <Typography variant="caption" component="p">
              button.letterSpacing: {theme.typography.button.letterSpacing ?? 'not set'}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

:::message
`fontFamily`を既定値から変えると、すべてのバリアントから`letterSpacing`が無くなります。`createTypography()`が、字間はRobotoに合わせて決めた値なので、ほかの書体では付けないようにしているためです。上の見本の下の行で、Georgiaに変えたテーマの`button.letterSpacing`が無いことを確かめられます。字間が要るときは、バリアントごとに`letterSpacing`を渡します。
:::

### 日本語の書体を指定するとき

`fontFamily`はCSSの`font-family`の文字列なので、CSSと同じ書き方の決まりがあります。

- 名前に空白を含む書体は、引用符で囲みます。`'"Noto Sans JP", sans-serif'`のように、JavaScriptの文字列の中に`"`を入れます。配列で書いて`join(',')`でつなげる書き方もあります
- 最後に`sans-serif`や`serif`などの総称の名前を置きます。指定した書体が無い環境では、これが使われます
- ブラウザは、文字ごとに先頭から順に、その文字を持つ書体を探します。英数字をRobotoで、かなと漢字を日本語の書体で出したいときは、Robotoを先に、日本語の書体を後に書きます。日本語の書体を先に書くと、英数字も日本語の書体で出ます
- テーマに名前を書くだけでは、書体は読み込まれません。Webフォントを使うときは、`<link>`や`@font-face`で読み込む必要があります。自分で配信するフォントは、`components.MuiCssBaseline.styleOverrides`に`@font-face`を書く方法が公式のページで案内されています
- 書体が持っていない太さは、ブラウザが近い太さで代用します。`h1`と`h2`は`fontWeightLight`（300）を使うので、300を持たない書体では400などで出ます

```ts
const theme = createTheme({
  typography: {
    fontFamily: [
      'Roboto',
      '"Noto Sans JP"',
      '"Hiragino Sans"',
      'sans-serif',
    ].join(','),
  },
});
```

この書き方でも、文字列が既定値と違うので、上の決まりのとおり`letterSpacing`は付きません。

公式のTypographyのページの例には、「中国語と日本語では文字がふつう大きめなので、小さめのフォントサイズが合うことがある」というコメントとともに`fontSize: 12`を渡す例があります。大きさの変え方は次の「`typography.fontSize`」を見てください。

## `typography.fontSize`

基準の文字の大きさ（px）です。既定値は`14`です。数で渡します（数でないと、開発中にコンソールにエラーが出ます）。

この値は、そのまま文字の大きさになるわけではありません。`pxToRem()`の計算に`fontSize / 14`の係数として入ります。既定の14のときは係数が1で、各バリアントは仕様どおりの大きさ（`body1`は16px、`body2`は14px）になります。13にすると、すべてのバリアントと、`pxToRem()`で大きさを決める部品の文字が13/14倍になります。

- `fontSize: 13`のとき、`body1`は`0.92857rem`（約14.9px）、`body2`は13px、`caption`は約11.1pxになります
- `fontSize: 16`のとき、`body1`は約18.3px、`body2`は16pxになります

```html-embed
<div class="mui-demo"><div class="x3"><div class="x4"><p class="x5">fontSize: 14 (default)</p><p class="x6">Review the release notes before Friday.</p><div class="x7"><div class="x8">TL</div><span class="x0" role="button" style="text-align: center;">Add task</span><div class="x9"><span class="xa">In progress</span></div><div class="xb"><label class="xc" data-shrink="false" for="_r_3_" id="_r_3_-label">Task name</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_3_" class="xe" style="overflow: hidden; white-space: nowrap; width: 144.66px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xf"><legend class="xg"><span>Task name</span></legend></fieldset></div></div></div><p class="xh">body1: 1rem / pxToRem(16): 1rem</p></div><div class="x4"><p class="xi">fontSize: 13</p><p class="xj">Review the release notes before Friday.</p><div class="x7"><div class="xk">TL</div><span class="x1" role="button" style="text-align: center;">Add task</span><div class="xl"><span class="xa">In progress</span></div><div class="xb"><label class="xm" data-shrink="false" for="_r_6_" id="_r_6_-label">Task name</label><div class="MuiInputBase-formControl xn"><span aria-invalid="false" id="_r_6_" class="xe" style="overflow: hidden; white-space: nowrap; width: 144.67px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xf"><legend class="xg"><span>Task name</span></legend></fieldset></div></div></div><p class="xo">body1: 0.9285714285714286rem / pxToRem(16): 0.9285714285714286rem</p></div><div class="x4"><p class="xp">fontSize: 16</p><p class="xq">Review the release notes before Friday.</p><div class="x7"><div class="xr">TL</div><span class="x2" role="button" style="text-align: center;">Add task</span><div class="xs"><span class="xa">In progress</span></div><div class="xb"><label class="xt" data-shrink="false" for="_r_9_" id="_r_9_-label">Task name</label><div class="MuiInputBase-formControl xu"><span aria-invalid="false" id="_r_9_" class="xe" style="overflow: hidden; white-space: nowrap; width: 144.67px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xf"><legend class="xg"><span>Task name</span></legend></fieldset></div></div></div><p class="xv">body1: 1.1428571428571428rem / pxToRem(16): 1.1428571428571428rem</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{font-size:0.8125rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2{font-size:1rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.x4{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x5,.xi,.xp,.x6,.xv,.xh,.xj,.xo,.xq{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x5,.xi,.xp{font-weight:500}.x5{font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;color:rgba(0,0,0,0.6)}.xi{font-size:0.8125rem;line-height:1.57;letter-spacing:0.00714em;color:rgba(0,0,0,0.6)}.xp{font-size:1rem;line-height:1.57;letter-spacing:0.00714em;color:rgba(0,0,0,0.6)}.x6,.xv,.xh,.xj,.xo,.xq{font-weight:400}.x6,.xv{font-size:1rem}.x6{line-height:1.5;letter-spacing:0.00938em;margin-bottom:12px}.xv{line-height:1.43;letter-spacing:0.01071em;overflow-wrap:anywhere}.xh{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;overflow-wrap:anywhere}.xj{font-size:0.9285714285714286rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:12px}.xo{font-size:0.8125rem;line-height:1.43;letter-spacing:0.01071em;overflow-wrap:anywhere}.xq{font-size:1.1428571428571428rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:12px}.x7{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.x8,.xk,.xr{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif}.x8{font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:#fff;background-color:#bdbdbd}.xk{font-size:1.1607142857142858rem;line-height:1;border-radius:50%;overflow:hidden;color:#fff;background-color:#bdbdbd}.xr{font-size:1.4285714285714284rem;line-height:1;border-radius:50%;overflow:hidden;color:#fff;background-color:#bdbdbd}.x9,.xl,.xs{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif}.x9{font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xl{font-size:0.7544642857142857rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xs{font-size:0.9285714285714285rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xa{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xb{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xc,.xm,.xt{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xc{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xm{font-size:0.9285714285714286rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xt{font-size:1.1428571428571428rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xd,.xn,.xu{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xd{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xn{font-size:0.9285714285714286rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xu{font-size:1.1428571428571428rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xe{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xf{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xg{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (forced-colors: active){.x8{box-sizing:border-box;border:1px solid ButtonBorder}}.xe::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe:-webkit-autofill{border-radius:inherit}.xg>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@media (forced-colors: active){.xk{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.xr{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:FontSize.tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontSize: 14 (default)', createTheme()],
  // 14を基準に、すべてのremの値が13/14倍になる
  ['fontSize: 13', createTheme({ typography: { fontSize: 13 } })],
  ['fontSize: 16', createTheme({ typography: { fontSize: 16 } })],
];

export default function FontSize() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            {/* fontSize: 13ではcaptionとoverlineが12pxを下回るので、subtitle2とbody2で書く */}
            <Typography variant="subtitle2" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography sx={{ mb: 1.5 }}>Review the release notes before Friday.</Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 1.5 }}>
              <Avatar>TL</Avatar>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" />
              {/* 値を入れるとラベルが0.75倍に縮み、fontSize: 13では12pxを下回る */}
              <TextField size="small" label="Task name" />
            </Stack>
            {/* remの値は桁が長いので、幅の狭い箱でも折り返す */}
            <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
              body1: {theme.typography.body1.fontSize} / pxToRem(16): {theme.typography.pxToRem(16)}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

部品のスタイルで`theme.typography.fontSize`を直接読むところは、v9.6.0にはありません。変わるのは、`pxToRem()`を通る値だけです。

```ts
const theme = createTheme({
  typography: {
    fontSize: 13,
  },
});
```

:::message
`fontSize`を小さくすると、`caption`と`overline`（既定で12px）も同じ割合で小さくなります。`fontSize: 13`では約11.1pxです。小さい文字の下限を決めているときは、`caption`と`overline`の`fontSize`を別に渡します。
:::

## `typography.htmlFontSize`

`<html>`要素の文字の大きさ（px）を、Material UIに伝える値です。既定値は`16`です。ブラウザの既定の文字の大きさが16pxなので、この値になっています。

`pxToRem()`はpxの値をこの数で割ってremにします。`<html>`の文字の大きさをCSSで変えたときに、remで書いた大きさがpxで見て仕様どおりになるように合わせるための値です。この値を変えても、`<html>`の文字の大きさは変わりません。CSSは自分で書きます。

```ts
const theme = createTheme({
  typography: {
    // html { font-size: 62.5%; } で 10px にしたとき
    htmlFontSize: 10,
  },
});
```

`htmlFontSize: 10`にすると、`h1`は`9.6rem`、`caption`は`1.2rem`になります。`<html>`を10pxにしていれば、どちらもpxでは既定と同じ96pxと12pxです。`<html>`を16pxのままにして`htmlFontSize`だけを10にすると、すべての文字が1.6倍になります。

`responsiveFontSizes()`も、remとpxの換算にこの値を使います。

## `typography.fontWeightLight`

細い文字の太さです。既定値は`300`です。

`h1`と`h2`の`fontWeight`になります。v9.6.0の部品のスタイルで、この値を直接読むところはありません。

## `typography.fontWeightRegular`

通常の文字の太さです。既定値は`400`です。

`h3`、`h4`、`h5`、`subtitle1`、`body1`、`body2`、`caption`、`overline`の`fontWeight`になります。部品のスタイルで直接読むのは、タッチで開いたTooltip（`touch`のとき）の文字だけです。

## `typography.fontWeightMedium`

少し太い文字の太さです。既定値は`500`です。

`h6`、`subtitle2`、`button`の`fontWeight`になります。Button、Fab、Tab、ToggleButtonの文字は`button`を使うので、この値で決まります。

直接読む部品もあります。v9.6.0では次のとおりです。

- `variant="filled"`のAlertの文字
- AlertTitleの文字
- Badgeの数字
- ListSubheaderの文字
- 見出しの行（`variant="head"`）のTableCellの文字
- Tooltipの文字

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><p class="x4">fontWeightMedium: 500 (default)</p><h6 class="x5">Today's tasks</h6><div class="x6"><span class="x0" role="button" style="text-align: center;">Add task</span><span class="x7"><p class="x8">Inbox</p><span aria-hidden="true" class="x9" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></div><table class="xa" aria-label="Tasks"><thead class="xb"><tr class="xc"><th class="xd" scope="col">Task</th><th class="xd" scope="col">Status</th></tr></thead><tbody class="xe"><tr class="xc"><td class="xf">Write tests</td><td class="xf">Open</td></tr></tbody></table><div class="xg" role="alert" style="--Paper-shadow: none;"><div class="xh"><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="xj">2 tasks completed today.</div></div></div><div class="x3"><p class="x4">fontWeightMedium: 700</p><h6 class="xk">Today's tasks</h6><div class="x6"><span class="x1" role="button" style="text-align: center;">Add task</span><span class="x7"><p class="x8">Inbox</p><span aria-hidden="true" class="xl" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></div><table class="xa" aria-label="Tasks"><thead class="xb"><tr class="xc"><th class="xm" scope="col">Task</th><th class="xm" scope="col">Status</th></tr></thead><tbody class="xe"><tr class="xc"><td class="xf">Write tests</td><td class="xf">Open</td></tr></tbody></table><div class="xn" role="alert" style="--Paper-shadow: none;"><div class="xh"><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="xj">2 tasks completed today.</div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif}.x0{font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{font-weight:700;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.x3{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x4,.x8,.x5,.xk{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x4,.x8{font-weight:400}.x4{font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.x8{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.xk{font-weight:700;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x6,.x9,.xl{display:flex;flex-direction:row}.x6{gap:24px;flex-wrap:wrap;align-items:center;margin-top:12px;margin-bottom:12px}.x9,.xl{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif}.x9{font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:#1976d2;color:#fff;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.xl{font-weight:700;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:#1976d2;color:#fff;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x7{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.xa{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xb{display:table-header-group}.xc{color:inherit;display:table-row;vertical-align:middle}.xd,.xm,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87)}.xd,.xm{line-height:1.5rem}.xd{font-weight:500;padding:6px 16px}.xm{font-weight:700;padding:6px 16px}.xf{padding:6px 16px}.xe{display:table-row-group}.xg,.xn{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.xg{font-weight:500;background-color:#2e7d32;color:#fff;margin-top:12px}.xn{font-weight:700;background-color:#2e7d32;color:#fff;margin-top:12px}.xh{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.xi{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.xj{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.xa caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}@media (forced-colors: active){.xl{border:1px solid ButtonBorder}}</style>
```

```tsx:FontWeights.tsx
import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontWeightMedium: 500 (default)', createTheme()],
  // h6・subtitle2・buttonの太さと、fontWeightMediumを直接読む部品が変わる
  ['fontWeightMedium: 700', createTheme({ typography: { fontWeightMedium: 700 } })],
];

export default function FontWeights() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', my: 1.5 }}>
              <Button variant="contained">Add task</Button>
              <Badge badgeContent={4} color="primary">
                <Typography>Inbox</Typography>
              </Badge>
            </Stack>
            <Table size="small" aria-label="Tasks">
              <TableHead>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>Write tests</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <Alert variant="filled" severity="success" sx={{ mt: 1.5 }}>
              2 tasks completed today.
            </Alert>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

```ts
const theme = createTheme({
  typography: {
    fontWeightMedium: 600,
  },
});
```

## `typography.fontWeightBold`

太字の太さです。既定値は`700`です。

バリアントには使われません。CssBaselineとScopedCssBaselineが、`<strong>`と`<b>`の`font-weight`にこの値を使います。CssBaselineを入れていない画面では、この値を変えても何も変わりません。

`sx`では`fontWeight: 'fontWeightBold'`と書くと、この値になります。`fontWeightLight`、`fontWeightRegular`、`fontWeightMedium`も同じように書けます。

## `typography.pxToRem`

pxの数を受け取り、remの文字列を返す関数です。既定の計算は次のとおりです。

```ts
const coef = fontSize / 14;
const pxToRem = (size: number) => `${(size / htmlFontSize) * coef}rem`;
```

既定のテーマでは`theme.typography.pxToRem(16)`が`1rem`、`pxToRem(13)`が`0.8125rem`です。

13のバリアントの`fontSize`はこの関数で作られます。部品のスタイルでも、決まった大きさをremにするのに使われています。v9.6.0でこの関数を呼ぶ部品は、Avatar、Badge、BottomNavigationAction、Button（`small`と`large`の文字）、Chip、Icon、IconButton、ImageListItemBar、ListSubheader、PaginationItem、Rating、Slider、SvgIcon（`fontSize`の`small`、`medium`、`large`）、Tab、TableCell、TablePagination、ToggleButton、Tooltipです。たとえばChipの文字は`pxToRem(13)`、Tooltipの文字は`pxToRem(11)`です。

自分のスタイルでも、`fontSize`と`htmlFontSize`に合わせた大きさにしたいときに使えます。

```tsx
import { styled } from '@mui/material/styles';

const TaskCount = styled('span')(({ theme }) => ({
  fontSize: theme.typography.pxToRem(13),
}));
```

`createTypography()`は、`typography`に`pxToRem`の関数が渡されると、上の計算の代わりにそれを使います。ただし、v9.6.0の型（`TypographyVariantsOptions`）には`pxToRem`が無いので、TypeScriptでは`createTheme({ typography: { pxToRem } })`は型のエラーになります。

## CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、各バリアントが`--mui-font-<バリアント>`の変数になります。値は`font`の一括指定の形（`400 1rem/1.5 "Roboto", "Helvetica", "Arial", sans-serif`）で、`letterSpacing`と`textTransform`は入りません。この章の8つのキーは、変数になりません。

## 型

`theme.typography`の型は`TypographyVariants`です。基本のキーは`FontStyle`、`pxToRem`は`TypographyUtils`で宣言されています。

```ts
interface FontStyle {
  fontFamily: React.CSSProperties['fontFamily'];
  fontSize: number;
  fontWeightLight: React.CSSProperties['fontWeight'];
  fontWeightRegular: React.CSSProperties['fontWeight'];
  fontWeightMedium: React.CSSProperties['fontWeight'];
  fontWeightBold: React.CSSProperties['fontWeight'];
  htmlFontSize: number;
}

interface FontStyleOptions extends Partial<FontStyle> {
  allVariants?: React.CSSProperties | undefined;
}

interface TypographyUtils {
  pxToRem: (px: number) => string;
}
```

`createTheme()`に渡すときの型は`TypographyVariantsOptions`で、`FontStyleOptions`のキーとバリアントのキーをすべて省略できます。

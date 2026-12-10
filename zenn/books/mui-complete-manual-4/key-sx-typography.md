---
title: "テーマのキー：sxの文字"
---

`unstable_sxConfig`のうち、文字のキー（`typography`・`font`・`fontFamily`・`fontSize`・`fontStyle`・`fontWeight`）を説明します。`font`以外はどれも`theme.typography`を読み、`font`はCSSテーマ変数を有効にしたときだけある`theme.font`を読みます。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `unstable_sxConfig.typography.cssProperty` | `false` | ライトと同じ | なし |
| `unstable_sxConfig.typography.themeKey` | `typography` | ライトと同じ | なし |
| `unstable_sxConfig.font.themeKey` | `font` | ライトと同じ | なし |
| `unstable_sxConfig.fontFamily.themeKey` | `typography` | ライトと同じ | なし |
| `unstable_sxConfig.fontSize.themeKey` | `typography` | ライトと同じ | なし |
| `unstable_sxConfig.fontStyle.themeKey` | `typography` | ライトと同じ | なし |
| `unstable_sxConfig.fontWeight.themeKey` | `typography` | ライトと同じ | なし |

`fontFamily`・`fontSize`・`fontStyle`・`fontWeight`は、値の名前で`theme.typography`を2回探します。最初に`typography.名前`を探し、無ければ「キーの名前＋名前の先頭を大文字にしたもの」を探します。`fontWeight: 'bold'`は、`typography.bold`が無いので`typography.fontWeightBold`（`700`）になります。名前が`'default'`のときは、キーの名前そのもの（`fontFamily: 'default'`なら`typography.fontFamily`）を探します。どちらにも無ければ、書いた値がそのままCSSになります。

値が`'inherit'`のときは、テーマを探さずに`inherit`をそのまま出します。

次の見本は、左が`sx`にテーマの名前を書いた文字、右が既定のテーマでの結果をCSSで書いた文字です。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><span class="x3">sx: typography: 'h6'</span><div class="x4">Write release notes</div></div><div class="x2"><span class="x5">CSS: font: 500 1.25rem/1.6 Roboto; letter-spacing: 0.0075em</span><div style="font-family: Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 1.25rem; line-height: 1.6; letter-spacing: 0.0075em;">Write release notes</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: font: 'h6'</span><div class="x6">Write release notes</div></div><div class="x2"><span class="x5">CSS: font: var(--mui-font-h6)</span><div style="font: 500 1.25rem / 1.6 Roboto, Helvetica, Arial, sans-serif;">Write release notes</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: fontWeight: 'bold'</span><div class="x7">Write release notes</div></div><div class="x2"><span class="x5">CSS: font-weight: 700</span><div style="font-family: Roboto, Helvetica, Arial, sans-serif; font-size: 1rem; line-height: 1.5; font-weight: 700;">Write release notes</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: fontSize: 'fontSize'</span><div class="x8">Write release notes</div></div><div class="x2"><span class="x5">CSS: font-size: 14px</span><div style="font-family: Roboto, Helvetica, Arial, sans-serif; font-size: 14px;">Write release notes</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-font-h6:500 1.25rem/1.6 "Roboto","Helvetica","Arial",sans-serif}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x1{display:flex}.x0,.x2{flex-direction:column}.x2{width:300px;max-width:100%}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:flex-start}.x3,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x5{overflow-wrap:anywhere}.x4,.x7,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif}.x4{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x7{font-weight:700;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x8{font-size:14px}.x6{font:var(--mui-font-h6)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}</style>
```

:::details TypographyEquals.tsx（コード、80行）
```tsx:TypographyEquals.tsx
// このデモはsxのキー（typography・font・fontWeight・fontSize・fontFamily）の説明なので、左の文字の指定だけはsxで書いている
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const ROBOTO = '"Roboto", "Helvetica", "Arial", sans-serif';
const SIDE_WIDTH = 300;

const ComparisonRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'flex-start',
});

const Side = styled(Stack)({
  width: SIDE_WIDTH,
  maxWidth: '100%',
});

const SxCode = styled(Typography)({
  fontFamily: 'monospace',
});

// CSSの側は値が長くなるので、幅に収まらないときは語の途中でも折り返す
const CssCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
});

// 左はsxにテーマの名前を書いた文字、右は既定のテーマでの結果をCSSで書いた文字
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={0.5}>
        <SxCode variant="caption">sx: {sxCode}</SxCode>
        {left}
      </Side>
      <Side spacing={0.5}>
        <CssCode variant="caption">CSS: {cssCode}</CssCode>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function TypographyEquals() {
  return (
    <Stack spacing={2}>
      <Comparison
        sxCode="typography: 'h6'"
        cssCode="font: 500 1.25rem/1.6 Roboto; letter-spacing: 0.0075em"
        left={<Box sx={{ typography: 'h6' }}>Write release notes</Box>}
        right={
          <div style={{ fontFamily: ROBOTO, fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.6, letterSpacing: '0.0075em' }}>
            Write release notes
          </div>
        }
      />
      <Comparison
        sxCode="font: 'h6'"
        cssCode="font: var(--mui-font-h6)"
        left={<Box sx={{ font: 'h6' }}>Write release notes</Box>}
        right={<div style={{ font: `500 1.25rem/1.6 ${ROBOTO}` }}>Write release notes</div>}
      />
      <Comparison
        sxCode="fontWeight: 'bold'"
        cssCode="font-weight: 700"
        left={<Box sx={{ typography: 'body1', fontWeight: 'bold' }}>Write release notes</Box>}
        right={<div style={{ fontFamily: ROBOTO, fontSize: '1rem', lineHeight: 1.5, fontWeight: 700 }}>Write release notes</div>}
      />
      <Comparison
        sxCode="fontSize: 'fontSize'"
        cssCode="font-size: 14px"
        left={<Box sx={{ fontFamily: 'default', fontSize: 'fontSize' }}>Write release notes</Box>}
        right={<div style={{ fontFamily: ROBOTO, fontSize: 14 }}>Write release notes</div>}
      />
    </Stack>
  );
}
```
:::

## `unstable_sxConfig.typography.themeKey` `unstable_sxConfig.typography.cssProperty`

`typography`はCSSにないキーです。`Typography`の`variant`と同じ名前で、文字の大きさ・太さ・行の高さ・字間・書体をまとめて決めます。

- `themeKey`は`typography`です。`typography: 'body2'`は`theme.typography.body2`のオブジェクトになります
- `cssProperty`は`false`です。キーの名前をCSSのプロパティにせず、読んだオブジェクトの中身をそのままスタイルに混ぜます

`typography: 'h6'`は、既定のテーマでは次のCSSになります。

```css
font-family: "Roboto", "Helvetica", "Arial", sans-serif;
font-weight: 500;
font-size: 1.25rem;
line-height: 1.6;
letter-spacing: 0.0075em;
```

使える名前は`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`と、テーマに足したバリアントです。`typography`に無い名前を書くと、何も出ません。`typography: { xs: 'body2', md: 'h6' }`のように画面の幅ごとに変えられます。

```html-embed
<div class="tk"><div class="t"><span class="meta">h6　1.25rem / 太さ 500 / 行の高さ 1.6 / 字間 0.0075em</span><span class="s" style="font-size:1.25rem;font-weight:500;line-height:1.6;letter-spacing:0.0075em">Heading h6 見出し</span></div><div class="t"><span class="meta">body2　0.875rem / 太さ 400 / 行の高さ 1.43 / 字間 0.01071em</span><span class="s" style="font-size:0.875rem;font-weight:400;line-height:1.43;letter-spacing:0.01071em">Heading body2 見出し</span></div><div class="t"><span class="meta">caption　0.75rem / 太さ 400 / 行の高さ 1.66 / 字間 0.03333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:1.66;letter-spacing:0.03333em">Heading caption 見出し</span></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme="dark"] .tk .t{border-color:#3a414b}.tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}.tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}</style>
```

## `unstable_sxConfig.font.themeKey`

`font`（まとめ書き）になります。`themeKey`は`font`です。

`theme.font`はCSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られるキーで、バリアントごとに`font`のまとめ書きの値を持ちます。このときの`font: 'h6'`は`font: var(--mui-font-h6, 500 1.25rem/1.6 "Roboto", "Helvetica", "Arial", sans-serif)`になります。`typography: 'h6'`と比べて、`letter-spacing`は含みません。

CSSテーマ変数を使わないテーマには`theme.font`が無いので、`font: 'h6'`は`font: h6`という無効なCSSになります。そのテーマでは`typography: 'h6'`を使います。

## `unstable_sxConfig.fontFamily.themeKey`

`font-family`になります。`themeKey`は`typography`です。

- `fontFamily: 'default'`は`typography.fontFamily`（既定では`"Roboto", "Helvetica", "Arial", sans-serif`）になります
- `fontFamily: 'code'`は`typography.fontFamilyCode`を探します。既定のテーマには無いので、`font-family: code`になります。テーマに`fontFamilyCode`を足すと、等幅の書体を名前で選べます（下の「変え方」）
- `'monospace'`や`'"Noto Sans JP", sans-serif'`のように、テーマに無い値はそのままCSSになります

## `unstable_sxConfig.fontSize.themeKey`

`font-size`になります。`themeKey`は`typography`です。

- `fontSize: 'default'`と`fontSize: 'fontSize'`は`typography.fontSize`（`14`）になり、`font-size: 14px`です
- `fontSize: 'htmlFontSize'`は`typography.htmlFontSize`（`16`）になり、`font-size: 16px`です
- 数はそのまま渡り、Emotionが`px`を付けます。`fontSize: 20`は`font-size: 20px`です
- `'1.25rem'`のような文字は、そのままCSSになります

`fontSize: 'h6'`は、`typography.h6`のオブジェクトを読んでしまい、大きさの値になりません。バリアントの大きさにするときは`typography: 'h6'`を使います。

## `unstable_sxConfig.fontStyle.themeKey`

`font-style`になります。`themeKey`は`typography`ですが、既定のテーマの`typography`には`fontStyle`で始まるキーが無いので、`fontStyle: 'italic'`は`font-style: italic`のまま出ます。テーマに`typography.fontStyleItalic`のようなキーを足したときだけ、名前で読み替えられます。

## `unstable_sxConfig.fontWeight.themeKey`

`font-weight`になります。`themeKey`は`typography`です。名前は`fontWeight`で始まるキーに読み替えられます。

| `sx`の値 | 読むキー | 既定値 |
| --- | --- | --- |
| `'light'` | `typography.fontWeightLight` | `300` |
| `'regular'` | `typography.fontWeightRegular` | `400` |
| `'medium'` | `typography.fontWeightMedium` | `500` |
| `'bold'` | `typography.fontWeightBold` | `700` |

`fontWeight: 'bold'`はCSSの`bold`ではなく、テーマの`fontWeightBold`の値です。テーマで`fontWeightBold: 600`にすると、`sx`の`'bold'`も`600`になります。`700`のような数や、`'normal'`、`'bolder'`のようにテーマに無い名前は、そのままCSSになります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">fontWeight: 'light'  →  300</span><p class="x3">Ship version 2.0</p></div><div class="x1"><span class="x2">fontWeight: 'regular'  →  400</span><p class="x4">Ship version 2.0</p></div><div class="x1"><span class="x2">fontWeight: 'medium'  →  500</span><p class="x5">Ship version 2.0</p></div><div class="x1"><span class="x2">fontWeight: 'bold'  →  700</span><p class="x6">Ship version 2.0</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:baseline}.x2,.x3,.x4,.x5,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;width:260px}.x3,.x4,.x5,.x6{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-size:18px}.x3{font-weight:300}.x4{font-weight:400}.x5{font-weight:500}.x6{font-weight:700}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}</style>
```

:::details WeightNames.tsx（コード、51行）
```tsx:WeightNames.tsx
// このデモはsxのキー（fontWeight）の説明なので、文字の太さだけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const CODE_WIDTH = 260;

const WeightRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'baseline',
});

const WeightCode = styled(Typography)({
  fontFamily: 'monospace',
  width: CODE_WIDTH,
});

// 太さの違いが見分けられる大きさにする。18pxに当たるvariantが無いので、大きさをここで決める
const SampleText = styled(Typography)({
  fontSize: 18,
});

function WeightExample({ code, children }: { code: string; children: ReactNode }) {
  return (
    <WeightRow direction="row" spacing={2} useFlexGap>
      <WeightCode variant="caption">{code}</WeightCode>
      {children}
    </WeightRow>
  );
}

// fontWeightに書いた名前は、typographyのfontWeightLightなどに読み替えられる
export default function WeightNames() {
  return (
    <Stack spacing={1.5}>
      <WeightExample code="fontWeight: 'light'  →  300">
        <SampleText sx={{ fontWeight: 'light' }}>Ship version 2.0</SampleText>
      </WeightExample>
      <WeightExample code="fontWeight: 'regular'  →  400">
        <SampleText sx={{ fontWeight: 'regular' }}>Ship version 2.0</SampleText>
      </WeightExample>
      <WeightExample code="fontWeight: 'medium'  →  500">
        <SampleText sx={{ fontWeight: 'medium' }}>Ship version 2.0</SampleText>
      </WeightExample>
      <WeightExample code="fontWeight: 'bold'  →  700">
        <SampleText sx={{ fontWeight: 'bold' }}>Ship version 2.0</SampleText>
      </WeightExample>
    </Stack>
  );
}
```
:::

## 表に中身の無い文字のキー

`lineHeight`、`letterSpacing`、`textTransform`、`textAlign`は、表に中身の無い項目（`{}`）として載っています。テーマの値は読まず、書いた値がそのままCSSになります。`lineHeight: 1.5`は`line-height: 1.5`で、`letterSpacing: 1`は`letter-spacing: 1px`です。

## 変え方

文字のキーで読まれる値は`theme.typography`です。`createTheme()`の`typography`を変えると、`sx`の結果も変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    // fontFamily: 'default'とtypography: 'body1'などの書体が変わる
    fontFamily: '"Noto Sans JP", sans-serif',
    // fontWeight: 'bold'は600になる
    fontWeightBold: 600,
  },
});
```

`fontFamily: 'code'`で等幅の書体を選べるようにするには、`typography.fontFamilyCode`を足します。TypeScriptでは、`TypographyVariants`と`TypographyVariantsOptions`に宣言を足します。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    fontFamilyCode: string;
  }
  interface TypographyVariantsOptions {
    fontFamilyCode?: string;
  }
}

// fontFamily: 'code'はfont-family: ui-monospace, monospaceになる
const theme = createTheme({
  typography: { fontFamilyCode: 'ui-monospace, monospace' },
});
```

## 型

`typography`の型は`AliasesCSSProperties`に、文字の名前を受け取れるように広げた`fontWeight`の型は`OverwriteCSSProperties`にあります（どちらも`@mui/system`）。

```ts
interface AliasesCSSProperties {
  typography?: string | undefined;
}

interface OverwriteCSSProperties {
  fontWeight?: CSS.Property.FontWeight | string | undefined;
}
```

`typography`の型は`string`なので、バリアントに無い名前を書いても型の検査では見つかりません。`font`、`fontFamily`、`fontSize`、`fontStyle`は、CSSのプロパティの型（`csstype`）のままです。

---
title: "ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く"
---

CSS変数のテーマではpalette.modeの分岐がダークで効かないので、theme.applyStyles('dark')に直します。

## 何が問題か

`bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff')`のように、テーマの`palette.mode`で色を分ける書き方は、CSS変数を使うテーマ（`cssVariables: true`）では正しく動きません。CSS変数のテーマでは、ライトとダークの切り替えをCSSが行い、JavaScriptから見えるテーマはライトのままだからです。MUIの公式ドキュメントにも"Do not use theme.palette.mode to switch between light and dark styles"とあります。

mui-migrateの見本では、変換前の`StatusPanel`がダークで白いパネルのままになり、文字も白くなって読めませんでした。

## どう直すか

明るいときの値を普通に書き、ダークのときの値を`theme.applyStyles('dark', { ... })`に分けます。sxでは配列の形で書きます。sxは`[{ ... }, (theme) => ({ ... })]`のように配列も受け取り、前から順に重ねて当てます。テーマを使う部分だけを関数にして、配列の2つ目に置きます。

自分のプロジェクトがCSS変数のテーマかどうかは、テーマを作るコード（`createTheme`）に`cssVariables: true`があるかで分かります。ブラウザの開発者ツールで`<html>`の要素に`--mui-palette-`で始まる変数が並んでいれば、CSS変数のテーマです。

`theme.applyStyles`で当てた見た目は、外で書いた見た目より強く当たります（公式ドキュメントに記載）。あとから上書きしたいときは、上書きする側も`theme.applyStyles`で書いてください。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
<Paper sx={{ p: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }} />
```

## 正解例

```tsx
<Paper
  sx={[
    // 明るいときの見た目
    { p: 2, bgcolor: 'common.white' },
    // ダークのときだけ上書きする見た目
    (theme) => theme.applyStyles('dark', { bgcolor: '#1c2320' }),
  ]}
/>
```

styledで書くときは、明るいときの見た目のあとに`...theme.applyStyles('dark', { ... })`を広げて置きます。

```tsx
const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.vars.palette.common.white,
  ...theme.applyStyles('dark', { backgroundColor: '#1c2320' }),
}));
```

ダークの`#1c2320`は直書きの色のままです。どのテーマの色に当てるかは人が決めます（「直書きの色はテーマの色にする」を参照）。

```html-embed
<div class="mui-demo"><div class="x0"><div data-theme="dark" class="x1"><span class="x2">Dark / palette.mode branch</span><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><p class="x4">Review the pull request</p></div></div><div data-theme="dark" class="x1"><span class="x2">Dark / theme.applyStyles</span><div class="x5" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><p class="x4">Review the pull request</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{padding:calc(2 * var(--mui-spacing));border-radius:4px;background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x2,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:calc(1.5 * var(--mui-spacing));font-family:monospace;color:var(--mui-palette-text-secondary)}.x4{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x3,.x5{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:calc(2 * var(--mui-spacing))}.x3{background-color:#ffffff}.x5{background-color:var(--mui-palette-common-white)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x5{background-color:#1c2320}</style>
```

:::details DarkPanel.tsx（コード、59行）
```tsx:DarkPanel.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 2つの書き方を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// data-theme="dark"を付けて、中をダークの変数で描く面
const DarkSurface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// この見本の外側のテーマはcssVariables: { colorSchemeSelector: 'data-theme' }（CSS変数のテーマ）。
// data-theme="dark"を付けた箱の中はダークの変数で描かれるが、JavaScriptから見えるpalette.modeは'light'のまま
export default function DarkPanel() {
  return (
    <Columns>
      <DarkSurface data-theme="dark">
        <Caption variant="caption">Dark / palette.mode branch</Caption>
        {/* 直す前の書き方。palette.modeが'light'のままなので'#ffffff'が当たり、ダークの白い文字が読めない */}
        <Paper sx={{ p: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }}>
          <Typography variant="body2">Review the pull request</Typography>
        </Paper>
      </DarkSurface>
      <DarkSurface data-theme="dark">
        <Caption variant="caption">Dark / theme.applyStyles</Caption>
        {/* 正解例の書き方 */}
        <Paper
          sx={[
            // 明るいときの見た目
            { p: 2, bgcolor: 'common.white' },
            // ダークのときだけ上書きする見た目
            (theme) => theme.applyStyles('dark', { bgcolor: '#1c2320' }),
          ]}
        >
          <Typography variant="body2">Review the pull request</Typography>
        </Paper>
      </DarkSurface>
    </Columns>
  );
}
```
:::

## 確かめ方

`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）では、この直しをした手順のダークだけに差が出ます。これは直したことによる「意図した差」で、画面でも分けて表示します。ダークで文字が読めるようになったことを画面で確かめてください。

## MUI公式のページ

- [CSS theme variables: Applying dark styles](https://mui.com/material-ui/customization/css-theme-variables/usage/#applying-dark-styles)
- [Dark mode: Styling in dark mode](https://mui.com/material-ui/customization/dark-mode/#styling-in-dark-mode)

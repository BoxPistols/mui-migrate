---
title: "早わかり：テーマ（2/2）"
---

`colorSchemes`を使うと、利用者のOSやブラウザの設定に合わせた自動の切り替え、ブラウザのタブの間での同期、切り替えのときのトランジションを止める設定が使えるようになります。これらは`palette`の書き方では使えないため、公式は`colorSchemes`を勧めています。`palette`と`colorSchemes`の両方を書くと、既定の配色（`palette.mode`と同じ側。指定が無ければライト）では`palette`が優先され、`colorSchemes`の中の同じ値は使われません。もう一方の配色には、`colorSchemes`の値がそのまま使われます。

## cssVariablesを有効にすると何が変わるか

`createTheme({ cssVariables: true })`にすると、テーマの値がCSS変数として`:root`のスタイルシートに書き出されます。変数の名前は、テーマの中の道筋を`-`でつなぎ、前に`--mui`を付けたものです（`palette.primary.main`は`--mui-palette-primary-main`）。部品は色の値をそのまま持たず、`var(--mui-palette-primary-main)`のように変数を参照します。前に付く`--mui`は`cssVariables: { cssVarPrefix: 'app' }`で変えられ、空の文字列にすると付かなくなります。

公式が挙げる利点は、ダークで最初の表示がちらつくのを防げること、`light`と`dark`のほかにも配色を作れること、開発者ツールでどのテーマの値が使われているかが分かること、配色がブラウザのタブの間で同期されること、変数がページ全体から見えるのでMUIの外のCSSや道具からも使えること、画面の一部だけをダークにするためにテーマを入れ子にする必要が減ることです。

サーバーで描画するアプリでは、ライトとダークの両方の変数を書き出すぶんHTMLが大きくなり、最初の内容が出るまで（FCP）が少し長くなります。一方で、切り替えのときにスタイルシートを作り直さないため、ダークに切り替えたあとの操作できるまでの時間（TTI）は短くなります。`cssVariables: true`のテーマでは、ライトとダークを切り替えても`ThemeProvider`は描き直しをしません。描き直しが要るときは`<ThemeProvider forceThemeRerender>`にします。

### theme.varsで変数を参照する

CSS変数を有効にすると、テーマに`vars`が加わります。`theme.vars`はテーマと同じ形をしていて、それぞれの値が対応するCSS変数を指します。styledでは`theme.palette`の代わりに`theme.vars.palette`を使うのが公式の勧めです。

```tsx
import { styled } from '@mui/material/styles';

export const TaskRow = styled('li')(({ theme }) => ({
  padding: theme.spacing(1, 2),
  backgroundColor: theme.vars.palette.background.paper, // var(--mui-palette-background-paper)
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
}));
```

TypeScriptで`theme.vars`を使うには型の宣言が要ります。書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。`ThemeProvider`の外でも描かれる部品では、`(theme.vars || theme).palette.primary.main`のように、`vars`が無いときの値を用意します。MUIの外のCSSファイルからは`var(--mui-palette-primary-main)`のように直接参照できます。

半透明の色を作るために、`mainChannel`のような名前で、透明度を除いた色の数値だけを持つ値も書き出されます。使うときは`` `rgba(${theme.vars.palette.primary.mainChannel} / 0.12)` ``のように区切りを`/`にします。`,`で区切ると効きません。

## 利用者が切り替えられるようにする

`cssVariables`と`colorSchemes`の両方を有効にしただけでは、ライトとダークはCSSの`prefers-color-scheme`のメディアクエリで切り替わります。この形はサーバーでの描画でも追加の設定なしで動きますが、利用者が画面から切り替えることはできません。切り替えられるようにするには、`colorSchemeSelector`を指定します。

| 値 | `<html>`に付くもの | 書き出されるCSS |
| --- | --- | --- |
| `'class'` | クラス | `.light { ... }`、`.dark { ... }` |
| `'data'` | data属性 | `[data-light] { ... }`、`[data-dark] { ... }` |
| `'.theme-%s'`など | 指定した形のクラスか属性（`.`か`[]`で始める） | `.theme-light { ... }`、`.theme-dark { ... }` |

切り替えは`useColorScheme`の`mode`と`setMode`で行います。`mode`は`'light'`、`'dark'`、`'system'`のどれかです。

```tsx
import { createTheme, useColorScheme } from '@mui/material/styles';

export const theme = createTheme({
  colorSchemes: { light: true, dark: true },
  cssVariables: { colorSchemeSelector: 'class' },
});

export function TaskListModeSwitch() {
  const { mode, setMode } = useColorScheme();
  // 最初の描画ではmodeがundefinedになる。そのまま描くとサーバーとの描画の不一致が起きる
  if (!mode) {
    return null;
  }
  return (
    <select value={mode} onChange={(event) => setMode(event.target.value as 'light' | 'dark' | 'system')}>
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
```

Reactが画面を引き継いだあと（hydrationのあと）、`mode`は`'system'`になり、利用者の設定に従います。`mode`が`'system'`のときは、`systemMode`で実際にライトとダークのどちらになっているかが分かります。`'system'`以外のときの`systemMode`は`undefined`です。

### 保存先と既定のモード

`colorSchemes`を使うと、利用者が選んだモードはブラウザの`localStorage`に保存されます。ほかの場所に保存するときは、`get`、`set`、`subscribe`を持つ関数を`ThemeProvider`の`storageManager`に渡します。`storageManager={null}`にすると保存しなくなり、ページを読み込み直すたびに既定のモードに戻ります。

既定のモードは`'system'`で、初めて開いた利用者にはOSやブラウザの設定が使われます。変えるときは`<ThemeProvider theme={theme} defaultMode="dark">`のように`'light'`、`'dark'`、`'system'`のどれかを渡します。切り替えのときのトランジションを止めるには`disableTransitionOnChange`を付けます。ライトとダークの両方を持つテーマでは、サーバーとの描画の不一致を防ぐため`ThemeProvider`が2回描画します。ブラウザだけで動くアプリでは`noSsr`を付けると、この2回目の描画をしなくなります。

## 最初の表示で一瞬明るくなるのを防ぐ

サーバーで描画するアプリでは、サーバーは利用者が選んだモードを知りません。ダークを選んでいる利用者がページを読み込み直すと、一瞬ライトで描かれ、そのあとダークに変わります。これを防ぐ手順は次のとおりです。

1. コードから`theme.palette.mode === 'dark'`の分岐を無くし、`theme.applyStyles`に直す（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章）
2. `colorSchemeSelector`をメディアクエリ以外（`'class'`や`'data'`）にしているときは、`InitColorSchemeScript`を`<body>`の最初の子に置く。このスクリプトはReactより先に動き、利用者の設定に合うクラスや属性を`<html>`に付ける
3. `InitColorSchemeScript`の`attribute`を`colorSchemeSelector`と同じ値にし、`defaultMode`を変えたときは`ThemeProvider`と同じ値にする

Next.jsのApp Routerでは、ルートの`layout`に置きます。`<html>`に`suppressHydrationWarning`を付けないと、スクリプトが`<html>`を書き換えたことへの警告が出ます。

```tsx
// app/layout.tsx
import type { ReactNode } from 'react';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" />
        {props.children}
      </body>
    </html>
  );
}
```

Next.jsで使うときの全体の手順は「早わかり：アプリに組み込んで運用する」の章の「Next.jsで使う」にあります。`storageManager`で保存先を変えているときは、`InitColorSchemeScript`が読むため、`localStorage`への保存も残す必要があります。

画面の一部だけを常にダークにしたいときは、`colorSchemeSelector`で決めたクラスや属性をその要素に付けます。`'.mode-%s'`にしているなら、`mode-dark`のクラスを付けた要素の中の部品はダークで描かれます。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2" data-theme="light"><span class="x3">data-theme="light"</span><p class="x4">Review the pull request</p><div class="x5"><span class="x0" role="button" style="text-align: center;">Add task</span><div class="x6"><span class="x7">In progress</span></div></div></div><div class="x2" data-theme="dark"><span class="x3">data-theme="dark"</span><p class="x4">Review the pull request</p><div class="x5"><span class="x0" role="button" style="text-align: center;">Add task</span><div class="x6"><span class="x7">In progress</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x2,.x5{display:flex}.x2{flex-direction:column;padding:calc(2 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:4px;background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x5{flex-direction:row;align-items:center}.x3,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x3{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;color:var(--mui-palette-text-secondary)}.x4{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);color:var(--mui-palette-primary-main);border:1px solid rgba(var(--mui-palette-primary-mainChannel) / 0.7)}.x7{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

:::details PartDark.tsx（コード、56行）
```tsx:PartDark.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// この見本の外側のテーマは cssVariables: { colorSchemeSelector: 'data-theme' }。
// 要素に data-theme="dark" を付けると、その中の部品はダークの変数で描かれる
// （'.mode-%s' にしているなら className="mode-dark" を付ける）
const PARTS = ['light', 'dark'] as const;

// 2つの配色を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 色はCSS変数で参照する。data-themeを付けた要素の中では、その配色の値になる
const SchemeCard = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// ボタンとChipの並び
const Actions = styled(Stack)({ alignItems: 'center' });

export default function PartDark() {
  return (
    <Columns>
      {PARTS.map((scheme) => (
        <SchemeCard key={scheme} data-theme={scheme} spacing={1.5}>
          <Caption variant="caption">data-theme=&quot;{scheme}&quot;</Caption>
          <Typography variant="body1">Review the pull request</Typography>
          <Actions direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Chip label="In progress" color="primary" variant="outlined" />
          </Actions>
        </SchemeCard>
      ))}
    </Columns>
  );
}
```
:::

## native color

`cssVariables: { nativeColor: true }`にすると、テーマの色の計算をJavaScriptでなく、CSSの`color-mix()`と相対色で行うようになります。パレットに`oklch`、`oklab`、`display-p3`などの色空間の値や、`var(--colors-brand-primary)`のような外のCSS変数を書けるようになり、`theme.alpha()`、`theme.lighten()`、`theme.darken()`もCSSの式を返します。`main`から文字の色（`contrastText`）も自動で計算されます。新しいブラウザでしか動かない機能で、CSSとJavaScriptでは計算の方法が違うため、文字の色が以前の値と完全には一致しないことがあります。

## つまずきやすい点

- `cssVariables: true`のテーマで`theme.palette.mode`を見て色を分けると、JavaScriptから見えるテーマが切り替わらないため、ダークに切り替えてもライトの色のまま描かれます。サーバーで描画するアプリでは、ちらつきの原因にもなります
- `cssVariables`と`colorSchemes`だけを有効にし、`colorSchemeSelector`を指定しないままだと、配色はメディアクエリで決まり、利用者が画面から切り替える部品を置いても切り替えられません
- `useColorScheme`の`mode`が`undefined`の場合を扱わずに描くと、サーバーとの描画の不一致のエラーが出ることがあります
- `InitColorSchemeScript`の`attribute`や`defaultMode`が、テーマや`ThemeProvider`の値と違うと、スクリプトが付けたクラスにCSSが当たらず、ちらつきが残ります
- 色のチャンネルの値を`rgba(${...mainChannel}, 0.12)`のように`,`で区切ると、色になりません
- `createTheme`に`vars`を渡すとエラーになります。`vars`はMUIが作る値なので、自分の値には別の名前を使います

## 確かめ方

- ブラウザの開発者ツールで`<html>`の要素を選び、`--mui-palette-`で始まる変数が並んでいるかを見ます。切り替えたときに`<html>`のクラスかdata属性が変わることも確かめます
- Chromeの開発者ツールのRenderingで`prefers-color-scheme`を切り替え、`'system'`のときに配色が追従するかを見ます
- ダークを選んだ状態でページを読み込み直し、一瞬ライトで描かれないかを見ます。開発者ツールのApplicationで`localStorage`に選んだモードが残っていることも確かめます

## MUI公式のページ

- [Dark mode](https://mui.com/material-ui/customization/dark-mode/)
- [CSS theme variables - Overview](https://mui.com/material-ui/customization/css-theme-variables/overview/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [CSS theme variables - Configuration](https://mui.com/material-ui/customization/css-theme-variables/configuration/)
- [InitColorSchemeScript](https://mui.com/material-ui/react-init-color-scheme-script/)
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Theming](https://mui.com/material-ui/customization/theming/)

# テーマの型を広げる

## 何を扱うか

テーマに自分の色やvariantを足すと、JavaScriptでは動いても、TypeScriptでは型のエラーになります。MUIの型が、既定の値しか知らないためです。この章では、足した値を型に知らせる宣言を、場面ごとに説明します。テーマの値の決め方そのものは「早わかり：テーマ」の章の「テーマを作る」と「早わかり：テーマ」の章の「部品の既定値と見た目をテーマで決める」にあります。

## module augmentationとは何をすることか

TypeScriptでは、ほかのモジュールが公開しているinterfaceに、外からメンバーを足せます。これをmodule augmentationと呼びます。`declare module '@mui/material/styles' { interface ... }`と書くと、MUIの型定義の同じ名前のinterfaceに、書いたメンバーが加わります。MUIは、利用者が広げることを前提にしたinterface（名前が`Overrides`で終わるものなど）を用意していて、そこに足すと`createTheme`の引数や部品のpropsで新しい名前が使えるようになります。

MUIの型は、TypeScript 5以降で動きます。公式は`tsconfig.json`で少なくとも`noImplicitAny`、`noImplicitThis`、`strictNullChecks`、`allowSyntheticDefaultImports`を有効にし、できれば`"strict": true`にすることを勧めています。

## 場面ごとに広げるinterface

| 場面 | 宣言するモジュール | 広げるinterface |
| --- | --- | --- |
| paletteに色を足す | `@mui/material/styles` | `Palette`と`PaletteOptions` |
| 足した色をButtonの`color`に使う | `@mui/material/Button` | `ButtonPropsColorOverrides` |
| 既存の色に段階（`darker`など）を足す | `@mui/material/styles` | `PaletteColor`と`SimplePaletteColorOptions` |
| typographyにvariantを足す | `@mui/material/styles`と`@mui/material/Typography` | `TypographyVariants`と`TypographyVariantsOptions`、`TypographyPropsVariantOverrides` |
| 部品のvariantを足す | `@mui/material/Button`など | `ButtonPropsVariantOverrides`など |
| ブレークポイントを足す、替える | `@mui/material/styles` | `BreakpointOverrides` |
| テーマに自分の値を足す | `@mui/material/styles` | `Theme`と`ThemeOptions` |
| `theme.vars`を型で使う | `@mui/material/themeCssVarsAugmentation`をimportする | なし（importだけで有効になる） |
| `slotProps`に`data-*`属性を渡す | `@mui/material/utils` | `DataAttributesOverrides` |

`Theme`と`ThemeOptions`のように対になっているものは、両方に足します。`ThemeOptions`などの`Options`が付く側は`createTheme`に渡すときの型で、付かない側は作られたテーマ（`useTheme`やstyledで受け取る`theme`）の型です。

## 場面ごとの宣言

### paletteに色を足し、Buttonの`color`で使う

完了を表す色`done`を足し、`<Button color="done">`で使えるようにします。自分で足した色は、`light`、`dark`、`contrastText`が自動では作られません。すべて書くか、`augmentColor`で`main`から作ります。

```tsx
// theme.ts
import { green } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette { done: Palette['primary'] }
  interface PaletteOptions { done?: PaletteOptions['primary'] }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides { done: true }
}

const base = createTheme();
export const theme = createTheme(base, {
  palette: { done: base.palette.augmentColor({ color: { main: green[700] }, name: 'done' }) },
});
```

使う側は`<Button color="done" variant="contained">Mark as done</Button>`と書けます。`Palette`だけを広げると、`theme.palette.done`は使えても、Buttonの`color`には渡せません。部品ごとの`...PropsColorOverrides`も広げます。既存の色に段階を足すときは、`PaletteColor`と`SimplePaletteColorOptions`に`darker?: string`のように足します。

### typographyにvariantを足す

タスクの名前に使うvariant`taskTitle`を足します。テーマ側の型（`TypographyVariants`）と、Typographyの`variant`に渡せる値（`TypographyPropsVariantOverrides`）の両方を宣言します。`TypographyPropsVariantOverrides`で既定のvariantを`false`にすると、そのvariantを型の上で使えなくできます。variantを使う理由は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章にあります。

```tsx
// theme.ts
import type { CSSProperties } from 'react';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants { taskTitle: CSSProperties }
  interface TypographyVariantsOptions { taskTitle?: CSSProperties }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides { taskTitle: true }
}

export const theme = createTheme({
  typography: { taskTitle: { fontSize: '1rem', fontWeight: 600 } },
  components: { MuiTypography: { defaultProps: { variantMapping: { taskTitle: 'h3' } } } },
});
```

### 部品のvariantを足す

テーマの`components`に新しい`variant`の見た目を登録したら、その名前を部品の`...PropsVariantOverrides`に足します。Buttonなら`ButtonPropsVariantOverrides`に`taskAction: true`のように書きます。テーマ側の書き方と、Chipでの例は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「何度も出てくる見た目は、テーマのvariantsにまとめる」の章にあります。

### ブレークポイントを足す、替える

ブレークポイントの値を変えるときは、すべてのキーを書きます。名前を替えるときは、`BreakpointOverrides`で使わない既定の名前を`false`にし、新しい名前を`true`にします。

```tsx
// theme.ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false; sm: false; md: false; lg: false; xl: false;
    phone: true; tablet: true; desktop: true;
  }
}

export const theme = createTheme({
  breakpoints: { values: { phone: 0, tablet: 640, desktop: 1024 } },
});
```

### テーマに自分の値を足す

`palette`の外に自分の値を置くときは、`Theme`と`ThemeOptions`を広げます。`vars`はMUIが使う名前なので、自分の値には使えません。styledなどでは`theme.taskStatus.overdue`のように読めます。

```tsx
// theme.ts
import { red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme { taskStatus: { overdue: string } }
  interface ThemeOptions { taskStatus?: { overdue?: string } }
}

export const theme = createTheme({ taskStatus: { overdue: red[700] } });
```

### theme.varsを型で使う

`cssVariables: true`のテーマで`theme.vars`を使うには、次のimportを書きます。公式は、このimportを`tsconfig.json`に含まれるどのファイルに書いてもよいとしています。`colorSchemes`の`palette`に自分の値を足したときは、上の`Palette`と`PaletteOptions`を同じように広げます。`theme.vars`がどういう値かは「早わかり：テーマ」の章の「ダークモードとCSS変数のテーマ」にあります。

```tsx
import type {} from '@mui/material/themeCssVarsAugmentation';
import { styled } from '@mui/material/styles';

export const TaskRow = styled('li')(({ theme }) => ({
  backgroundColor: theme.vars.palette.background.paper,
}));
```

宣言を置くファイルについて、公式のページに書かれているのは、`themeCssVarsAugmentation`のimportは`tsconfig.json`に含まれるファイルならどこでもよい、という点だけです。`declare module`の宣言を置くファイルの決まりは書かれていません。この章では、値と型を並べて見られるよう、`theme.ts`に`createTheme`とまとめています。

## componentを替えたときの型

`styled()`でMUIの部品を包むと、TypeScriptの制限で、作った部品に`component`を渡したときの型がうまく推論されないことがあります。公式は、作った部品を元の部品の型にキャストする書き方を示しています。

```tsx
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

export const TaskLinkButton = styled(Button)(({ theme }) => ({
  gap: theme.spacing(1),
})) as typeof Button;
```

キャストしたあとは`<TaskLinkButton component="a" href="/tasks">Tasks</TaskLinkButton>`のように書けます。MUIの部品を自分の部品で包む方法は「早わかり：画面を作る」の章の「部品を組み合わせる」にあります。styledで新しいpropsを足すときの型は、公式のTypeScriptのページには書かれていません。

## つまずきやすい点

- `Palette`だけを広げて`PaletteOptions`を広げないと、`createTheme`に新しい色を渡すところで型のエラーになります。逆に`PaletteOptions`だけだと、`theme.palette.done`を読むところでエラーになります。部品の`color`に渡すには、部品ごとの`...PropsColorOverrides`も要ります
- 自分で足した色は`light`や`dark`が自動では作られません。型の上では`Palette['primary']`なので`theme.palette.done.dark`と書けますが、`main`だけを渡していると値がありません。`augmentColor`を使うか、すべて書きます
- 公式は、ブレークポイントの値を変えるときはすべてのキーを書くよう求めています。名前を替えたときに既定の名前を`false`にし忘れると、使わない`xs`などが型の上で使えるまま残ります
- `theme.vars`の型は既定では有効になっていません。`themeCssVarsAugmentation`をimportしないと、`theme.vars`は省略可能な型のままなので、`theme.vars.palette`と書くところで`undefined`かもしれないというエラーになります

## 確かめ方

- `tsc --noEmit`で型の検査を通します。宣言が効いていることは、わざと使えない名前を書いて確かめられます。`// @ts-expect-error`を付けた行で`<Button color="notDefined">`と書き、検査が通れば、型が既定にない名前を拒んでいることが分かります。足した名前（`done`など）には付けずに通ることを確かめます
- 宣言を消して`tsc --noEmit`を実行すると、足した名前を使っている箇所がエラーになり、宣言がどこに効いているかが分かります

## MUI公式のページ

- [TypeScript](https://mui.com/material-ui/guides/typescript/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Typography](https://mui.com/material-ui/customization/typography/)
- [Themed components](https://mui.com/material-ui/customization/theme-components/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [Breakpoints](https://mui.com/material-ui/customization/breakpoints/)
- [Theming](https://mui.com/material-ui/customization/theming/)

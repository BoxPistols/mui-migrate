---
title: ダークモードとCSS変数のテーマ
---

## 何を扱うか

MUIのテーマにダークの配色を用意する方法と、利用者がライトとダークを切り替えられるようにする方法を説明します。あわせて、テーマの値をCSS変数として書き出す`cssVariables`の設定で何が変わるかを扱います。ダークのときだけ部品の見た目を変える書き方は、[ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く](palette-mode-apply-styles.md)にあります。

## ダークを用意する2つの方法

### palette.modeでダークだけのテーマにする

`palette.mode`を`'dark'`にすると、利用者の設定に関係なくダークのテーマになります。文字・背景・区切り線などの色がダーク向けの値に変わり、`ThemeProvider`の中に`CssBaseline`を置くとページの背景もダークになります。

```tsx
import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({ palette: { mode: 'dark' } });
```

この方法でダーク向けに変わるのは、既定のパレットの色だけです。`primary`などを自分で決めているときは、ダーク向けの値も自分で書きます。

### colorSchemesでライトとダークの両方を持つ

`colorSchemes`に`dark: true`を書くと、ライトとダークの2つの配色を持つテーマになります。ライトは最初から有効なので、ダークだけを足せば足ります。配色ごとに色を変えるときは、`true`の代わりに`palette`を持つオブジェクトを渡します。

```tsx
import { blue } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  colorSchemes: {
    light: { palette: { primary: { main: blue[700] } } },
    dark: { palette: { primary: { main: blue[300] } } },
  },
});
```

{{demo tour-dark-mode-css-variables/LightAndDark}}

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

TypeScriptで`theme.vars`を使うには型の宣言が要ります。書き方は[テーマの型を広げる](theme-typescript.md)にあります。`ThemeProvider`の外でも描かれる部品では、`(theme.vars || theme).palette.primary.main`のように、`vars`が無いときの値を用意します。MUIの外のCSSファイルからは`var(--mui-palette-primary-main)`のように直接参照できます。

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

1. コードから`theme.palette.mode === 'dark'`の分岐を無くし、`theme.applyStyles`に直す（[ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く](palette-mode-apply-styles.md)）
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

Next.jsで使うときの全体の手順は[Next.jsで使う](nextjs.md)にあります。`storageManager`で保存先を変えているときは、`InitColorSchemeScript`が読むため、`localStorage`への保存も残す必要があります。

画面の一部だけを常にダークにしたいときは、`colorSchemeSelector`で決めたクラスや属性をその要素に付けます。`'.mode-%s'`にしているなら、`mode-dark`のクラスを付けた要素の中の部品はダークで描かれます。

{{demo tour-dark-mode-css-variables/PartDark}}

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

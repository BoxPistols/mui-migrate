---
title: テーマの型を広げる
---

## 何を扱うか

テーマに自分の色やvariantを足すと、JavaScriptでは動いても、TypeScriptでは型のエラーになります。MUIの型が、既定の値しか知らないためです。この章では、足した値を型に知らせる宣言を、場面ごとに説明します。テーマの値の決め方そのものは[テーマを作る](theme-basics.md)と[部品の既定値と見た目をテーマで決める](theme-components.md)にあります。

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

{{demo tour-theme-typescript/PaletteDeclarations}}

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

タスクの名前に使うvariant`taskTitle`を足します。テーマ側の型（`TypographyVariants`）と、Typographyの`variant`に渡せる値（`TypographyPropsVariantOverrides`）の両方を宣言します。`TypographyPropsVariantOverrides`で既定のvariantを`false`にすると、そのvariantを型の上で使えなくできます。variantを使う理由は[文字の大きさはsxで上書きせず、Typographyのvariantで指定する](typography-variant.md)にあります。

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

テーマの`components`に新しい`variant`の見た目を登録したら、その名前を部品の`...PropsVariantOverrides`に足します。Buttonなら`ButtonPropsVariantOverrides`に`taskAction: true`のように書きます。テーマ側の書き方と、Chipでの例は[何度も出てくる見た目は、テーマのvariantsにまとめる](theme-variants.md)にあります。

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

`cssVariables: true`のテーマで`theme.vars`を使うには、次のimportを書きます。公式は、このimportを`tsconfig.json`に含まれるどのファイルに書いてもよいとしています。`colorSchemes`の`palette`に自分の値を足したときは、上の`Palette`と`PaletteOptions`を同じように広げます。`theme.vars`がどういう値かは[ダークモードとCSS変数のテーマ](dark-mode-css-variables.md)にあります。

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

キャストしたあとは`<TaskLinkButton component="a" href="/tasks">Tasks</TaskLinkButton>`のように書けます。MUIの部品を自分の部品で包む方法は[部品を組み合わせる](composition.md)にあります。styledで新しいpropsを足すときの型は、公式のTypeScriptのページには書かれていません。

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

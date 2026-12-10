---
title: "テーマのキー：palette.commonとpalette.grey（2/2）型"
---

## 型

`palette.common`の型は`CommonColors`、`palette.grey`の型は`Color`です。`createTheme()`に渡すときは、それぞれ`Partial<CommonColors>`と`ColorPartial`（`Partial<Color>`）で、どのキーも省けます。CSSテーマ変数で増える4つのキーは、CSSテーマ変数のテーマの型（`PaletteCommonChannel`）にあります。

```ts
interface CommonColors {
  black: string;
  white: string;
}

interface Color {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  A100: string;
  A200: string;
  A400: string;
  A700: string;
}

interface PaletteCommonChannel {
  background: string;
  backgroundChannel: string;
  onBackground: string;
  onBackgroundChannel: string;
}
```

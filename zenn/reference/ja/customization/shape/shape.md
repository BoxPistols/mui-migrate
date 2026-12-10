---
title: "Shape（形）"
original: "Shape"
---

# 形（Shape）

<p class="description">shapeは、コンポーネントの角丸の半径を制御するためのデザイントークンです。</p>

`shape`には`borderRadius`というプロパティが1つだけあり、既定値は`4px`です。いくつかのコンポーネントがこの値を使い、ライブラリ全体で角丸の半径をそろえています。

:::annot
このページの要点
- `theme.shape`の既定のプロパティは`borderRadius`だけで、既定値は`4px`です
- テーマの`shape`に、`borderRadiusSm`のような独自のプロパティを足せます
- TypeScriptで独自のプロパティを足すときは、`Shape`と`ShapeOptions`のインターフェースをモジュール拡張で広げます
:::

## 独自の形（Custom shape）

独自の形を足すには、`shape`のキーを持つテーマを作ります。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: {
    borderRadius: 8,
    borderRadiusSm: 4, // new property
    borderRadiusMd: 8, // new property
    borderRadiusLg: 16, // new property
    borderRadiusXl: 24, // new property
  },
});
```

:::annot
補足：`borderRadius`の型は`number | string`です。既定のテーマでは数の`4`が入っており、本文の`4px`はこの値を指します（根拠：MUI v9.6.0の`@mui/system`の`createTheme/shape`の型と既定値）。
:::

### TypeScript

TypeScriptを使っているときは、[モジュール拡張](/material-ui/guides/typescript/#customization-of-theme)を使い、「新しい」形のプロパティをテーマに足す必要があります。

```ts
declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusSm: number;
    borderRadiusMd: number;
    borderRadiusLg: number;
    borderRadiusXl: number;
  }

  interface ShapeOptions {
    borderRadiusSm?: number;
    borderRadiusMd?: number;
    borderRadiusLg?: number;
    borderRadiusXl?: number;
  }
}
```

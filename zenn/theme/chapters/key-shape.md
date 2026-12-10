---
title: "テーマのキー：shape"
---

`shape`は部品の角の丸みを決めるキーです。v9.6.0の既定のテーマでは、`shape`の下のキーは`borderRadius`の1つだけです。Button、TextField、Paperのように四角い部品の角が、この値で丸くなります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys shape}}

## `shape.borderRadius`

### 何を決める値か

部品の角の半径です。既定値は`4`（4px）で、ライトとダークで同じです。数を渡すと`px`の値として使われます。`'0.5rem'`のように単位の付いた文字も渡せます（型は`number | string`）。

### どの部品の角がこの値で決まるか

v9.6.0の部品のソースで`shape.borderRadius`を読んでいるところは次のとおりです。

| 部品 | 角が丸くなる場所と条件 |
| --- | --- |
| Paper | 外側の角（`square`でないとき）。Paperの上に作られたCard、Alert、Accordion、Menu、Popover、Dialog、SnackbarContent、Autocompleteの候補の一覧も、この角になる |
| Accordion | 最初のAccordionの上の2つの角と、最後のAccordionの下の2つの角。間のAccordionの角は0 |
| Button | 外側の角 |
| ButtonGroup | 外側の角 |
| ToggleButton、ToggleButtonGroup | 外側の角 |
| OutlinedInput | 外側の角と、その枠（`notchedOutline`）。`variant="outlined"`のTextFieldとSelectがこれを使う |
| FilledInput | 上の2つの角。`variant="filled"`のTextFieldとSelectがこれを使う |
| NativeSelect | `variant="outlined"`のときの選択欄の角 |
| Avatar | `variant="rounded"`のときの角 |
| PaginationItem | `shape="rounded"`のときの角 |
| Skeleton | `variant="rounded"`のときの角と、`variant="text"`のときの角（縦に縮めるぶん、縦の半径を`borderRadius / 0.6`にする） |
| Tooltip | 吹き出しの角 |
| SpeedDialAction | `tooltipOpen`のときに並ぶラベルの角 |
| Checkbox、StepButton | `focusVisible`を有効にしたテーマで、キーボードのフォーカスの線を引くときの角 |

AppBar、Drawerの面、`fullScreen`のDialogは`square`か`borderRadius: 0`なので、角は丸くなりません。Chipの角は`32 / 2`（16px）、Badgeの角は固定の値で、`shape.borderRadius`を変えても変わりません。

次の見本は、既定の`4`と、`12`に変えたテーマで同じ部品を描いたものです。

{{demo key-shape/Corners}}

### `sx`の`borderRadius`は、この値の倍になる

`sx`の`borderRadius`に数を書くと、`shape.borderRadius`を掛けた値になります。既定のテーマでは`borderRadius: 1`が4px、`borderRadius: 2`が8pxです。文字を書くと、そのままCSSの値として使われます。pxで書きたいときは`'4px'`のように文字で書きます。

この倍の計算は`sx`だけのものです。`styled()`の中の`borderRadius: 2`は2pxになります。CSSテーマ変数を有効にしたテーマの`styled()`の中で同じ倍の角にするときは、`` `calc(${theme.vars.shape.borderRadius} * 2)` ``のように、基準の値に`calc()`で掛けます。

{{demo key-shape/SxMultiples}}

`shape.borderRadius`を文字にしたときは、`calc()`で掛け算をした文字になります。

| テーマ | `sx={{ borderRadius: 2 }}`の結果 |
| --- | --- |
| 既定（`4`） | `8`（8px） |
| `shape: { borderRadius: 8 }` | `16`（16px） |
| `shape: { borderRadius: '0.5rem' }` | `calc(2 * 0.5rem)` |
| `cssVariables: true` | `calc(2 * var(--mui-shape-borderRadius, 4px))` |

:::message
`shape.borderRadius`を大きくすると、`sx`で`borderRadius: 2`のように数で書いた角も、同じ割合で大きくなります。角の丸みをテーマから外して固定したいところは、`'8px'`のように文字で書きます。
:::

### 変え方

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: {
    borderRadius: 8,
  },
});
```

特定の部品だけ角を変えるときは、`shape`ではなく`components`で、その部品のスタイルを書きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 20 },
      },
    },
  },
});
```

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、`--mui-shape-borderRadius`というCSS変数が作られます。既定値は`4px`です。部品のスタイルは`theme.vars.shape.borderRadius`（`'var(--mui-shape-borderRadius, 4px)'`）を読むので、CSSの側でこの変数を書き換えると、その要素の中の部品の角がまとめて変わります。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ '--mui-shape-borderRadius': '12px' }}>
  {/* この中の Button や Paper の角は 12px になる */}
</Box>
```

## 型

`@mui/system`で`Shape`と`ShapeOptions`が宣言され、`@mui/material/styles`はそれを広げた同じ名前の型を出しています。

```ts
// @mui/system
interface Shape {
  borderRadius: number | string;
}
type ShapeOptions = Partial<Shape>;

// @mui/material/styles
interface Shape extends SystemShape {}
interface ShapeOptions extends SystemShapeOptions {}
```

ほかのキーを足すときは、`Shape`と`ShapeOptions`の両方の型を広げます。`ShapeOptions`を広げないと、`createTheme()`に渡すところで型の誤りになります。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusLarge: number;
  }
  interface ShapeOptions {
    borderRadiusLarge?: number;
  }
}

const theme = createTheme({
  shape: { borderRadius: 8, borderRadiusLarge: 16 },
});
```

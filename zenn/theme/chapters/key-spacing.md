---
title: "テーマのキー：spacing"
---

`spacing`は余白の大きさの単位を決めるキーです。`sx`の`p`・`m`・`gap`などに数を書くと、その数に`spacing`を掛けた大きさになります。Stackの`spacing`、Gridの`spacing`、いくつかの部品の内側の余白も、この値から計算されます。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys spacing}}

`createTheme()`に渡すときは数・配列・関数・文字のどれかですが、作られたテーマの`theme.spacing`は関数です。

## `spacing`

### 何を決める値か

`theme.spacing()`は、渡した数を余白の大きさの文字に変える関数です。既定の単位は`8`で、ライトとダークで同じです。`spacing(2)`は`'16px'`、`spacing(0.5)`は`'4px'`、`spacing(-1)`は`'-8px'`を返します。

{{demo key-spacing/Scale}}

### 引数の数と戻り値

引数は0〜4個です。2個以上のときは、それぞれを変えた値を空白でつないだ文字を返します。CSSの`padding`や`margin`の、まとめて書く形と同じ並びです。

| 呼び方 | 戻り値 | 意味 |
| --- | --- | --- |
| `spacing()` | `'8px'` | 引数が無いときは`spacing(1)`と同じ |
| `spacing(2)` | `'16px'` | 4辺 |
| `spacing(1, 2)` | `'8px 16px'` | 上下、左右 |
| `spacing(1, 2, 3)` | `'8px 16px 24px'` | 上、左右、下 |
| `spacing(1, 2, 3, 4)` | `'8px 16px 24px 32px'` | 上、右、下、左 |
| `spacing('auto', 2)` | `'auto 16px'` | 文字はそのまま使われる |

5個以上を渡すと、開発用のビルドで`MUI: Too many arguments provided`という誤りが出ます。

{{demo key-spacing/Arguments}}

### 部品のどこに出るか

`sx`で次のキーに数を書くと、`theme.spacing`で変えられます。文字を書いたときは、そのままCSSの値になります。

- `m`、`mt`、`mr`、`mb`、`ml`、`mx`、`my`と、`margin`から始まるキー（`marginInline`などを含む）
- `p`、`pt`、`pr`、`pb`、`pl`、`px`、`py`と、`padding`から始まるキー（`paddingBlock`などを含む）
- `gap`、`rowGap`、`columnGap`

Stackの`spacing`とGridの`spacing`・`rowSpacing`・`columnSpacing`も、数を書くと`theme.spacing`で変えられます。

v9.6.0の部品のスタイルで`theme.spacing()`を呼んでいるところは次のとおりです。

| 部品 | 使っているところ | 既定値での大きさ |
| --- | --- | --- |
| AccordionSummary | 内側の余白`theme.spacing(0, 2)` | 上下0、左右16px |
| AccordionDetails | 内側の余白`theme.spacing(1, 2, 2)` | 上8px、左右16px、下16px |
| Toolbar | 左右の余白（`disableGutters`でないとき） | 16px。幅600px以上で24px |
| Container | 左右の余白（`disableGutters`でないとき）。実装は`@mui/system`の側にあります | 16px。幅600px以上で24px |
| ListItemIcon | 最小の幅`theme.spacing(4.5)` | 36px |
| MenuItem | 直後に置いた`Divider`の上下の外側の余白 | 8px |
| Tab | アイコンと文字の間（`iconPosition`が`start`・`end`のとき） | 8px |
| Table | `caption`の内側の余白 | 16px |
| Divider | `variant="middle"`の左右と、縦の`middle`の上下の外側の余白、文字を挟んだときの文字の左右 | 16px、8px、`8px * 1.2` |
| Breadcrumbs | 省略の印（`…`）の左右の外側の余白 | `8px * 0.5` |

`spacing`を変えると、これらの余白と、`sx`やStackで数で書いた余白が、すべて同じ割合で変わります。Buttonの内側の余白やTextFieldの高さのように、数を直接書いているスタイルは変わりません。

### 変え方

数を渡すと、単位が変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: 4,
});

theme.spacing(2); // '8px'
```

配列を渡すと、引数を配列の添字として使います。負の数は符号を付けた値を返します。添字は整数でなければならず、配列の長さを超えると開発用のビルドで誤りが出ます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: [0, 4, 8, 16, 32, 64],
});

theme.spacing(3); // '16px'
theme.spacing(-2); // '-8px'
```

関数を渡すと、引数を受け取って値を返すその関数が使われます。数を返せば`px`が付き、文字を返せばそのまま使われます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: (factor: number) => `${0.25 * factor}rem`,
});

theme.spacing(2); // '0.5rem'
```

文字を渡すと、`calc()`で掛け算をした文字になります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: '0.5rem',
});

theme.spacing(2); // 'calc(2 * 0.5rem)'
```

次の見本は、同じ`theme.spacing(2)`の内側の余白と、同じ`<Stack spacing={2}>`を、`spacing`の違う3つのテーマで描いたものです。箱の余白は`styled()`の中で`padding: theme.spacing(2)`と書いています。`sx`の`p: 2`も同じ値になるので、見本のラベルには`p: 2 = …`と出しています。

{{demo key-spacing/CustomSpacing}}

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、単位が`--mui-spacing`というCSS変数になります。既定値は`8px`です。`theme.spacing()`の戻り値も、この変数を使う形に変わります。

| 呼び方 | 戻り値 |
| --- | --- |
| `spacing()`、`spacing(1)` | `'var(--mui-spacing, 8px)'` |
| `spacing(2)` | `'calc(2 * var(--mui-spacing, 8px))'` |
| `spacing(0)` | `'0px'` |
| `sx`の`mt: -1` | `'calc(-1 * var(--mui-spacing, 8px))'` |

`theme.vars.spacing`は`'var(--mui-spacing, 8px)'`という文字です。関数ではありません。`createTheme()`に数を渡したときは、`--mui-spacing`の値が`4px`のように`px`の付いた値になります。

CSSの側で`--mui-spacing`を書き換えると、その要素の中の余白がまとめて変わります。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ '--mui-spacing': '4px' }}>
  {/* この中の p: 2 は 8px になる */}
</Box>
```

## 型

`createTheme()`に渡すときの型は`SpacingOptions`、作られたテーマの`theme.spacing`の型は`Spacing`です。どちらも`@mui/system`で宣言されています。

```ts
type SpacingOptions =
  | number
  | string
  | Spacing
  | ((abs: number) => number | string)
  | ((abs: number | string) => number | string)
  | ReadonlyArray<string | number>;

type SpacingArgument = number | SpacingKey | (string & {});

interface Spacing {
  (): string;
  (value: SpacingArgument): string;
  (topBottom: SpacingArgument, rightLeft: SpacingArgument): string;
  (top: SpacingArgument, rightLeft: SpacingArgument, bottom: SpacingArgument): string;
  (top: SpacingArgument, right: SpacingArgument, bottom: SpacingArgument, left: SpacingArgument): string;
}
```

---
title: "テーマのキー：spacing"
---

`spacing`は余白の大きさの単位を決めるキーです。`sx`の`p`・`m`・`gap`などに数を書くと、その数に`spacing`を掛けた大きさになります。Stackの`spacing`、Gridの`spacing`、いくつかの部品の内側の余白も、この値から計算されます。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `spacing` | 関数 | 関数 | `--mui-spacing` |

`createTheme()`に渡すときは数・配列・関数・文字のどれかですが、作られたテーマの`theme.spacing`は関数です。

## `spacing`

### 何を決める値か

`theme.spacing()`は、渡した数を余白の大きさの文字に変える関数です。既定の単位は`8`で、ライトとダークで同じです。`spacing(2)`は`'16px'`、`spacing(0.5)`は`'4px'`、`spacing(-1)`は`'-8px'`を返します。

![見本「Scale」の画面](/images/mui-complete-manual/book/key-spacing/Scale.png =700x)

:::details Scale.tsx（コード、49行）
```tsx:Scale.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled, useTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 表示する文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const FACTORS = [0.5, 1, 2, 3, 4, 6, 8, 12];

const LABEL_WIDTH = 150;
const BAR_HEIGHT = 16;

const ScaleRow = styled(Stack)({
  alignItems: 'center',
});

// 呼び方と戻り値は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const ScaleLabel = styled(Typography)({
  width: LABEL_WIDTH,
  flex: 'none',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

// 棒の幅は行ごとに違うので、CSS変数で受け取る
const ScaleBar = styled('div')(({ theme }) => ({
  height: BAR_HEIGHT,
  width: 'var(--bar-width)',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  // shape.borderRadiusは数か文字。数なら掛け、文字ならcalcにする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

export default function Scale() {
  const theme = useTheme();
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 520 }}>
      {FACTORS.map((factor) => (
        <ScaleRow key={factor} direction="row" spacing={2}>
          <ScaleLabel component="code">
            spacing({factor}) = {plain.spacing(factor)}
          </ScaleLabel>
          {/* 棒の幅にtheme.spacing() の値をそのまま使う */}
          <ScaleBar style={{ '--bar-width': theme.spacing(factor) } as CSSProperties} />
        </ScaleRow>
      ))}
    </Stack>
  );
}
```
:::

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

![見本「Arguments」の画面](/images/mui-complete-manual/book/key-spacing/Arguments.png =700x)

:::details Arguments.tsx（コード、72行）
```tsx:Arguments.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();

// 引数の数ごとに、paddingの値として使ったときの見え方を並べる
const CALLS: { label: string; args: number[] }[] = [
  { label: 'spacing(2)', args: [2] },
  { label: 'spacing(1, 3)', args: [1, 3] },
  { label: 'spacing(1, 3, 2)', args: [1, 3, 2] },
  { label: 'spacing(1, 2, 3, 4)', args: [1, 2, 3, 4] },
];

function call(args: number[]) {
  const [a, b, c, d] = args;
  if (args.length === 1) return plain.spacing(a);
  if (args.length === 2) return plain.spacing(a, b);
  if (args.length === 3) return plain.spacing(a, b, c);
  return plain.spacing(a, b, c, d);
}

const CALL_COLUMN_WIDTH = 150;

const CallColumn = styled(Stack)({
  width: CALL_COLUMN_WIDTH,
});

// 呼び方と戻り値は等幅で見せる。等幅の13pxと12pxに当たるvariantが無いので、大きさをここで決める
const CallLabel = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const ReturnValue = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
})) as typeof Typography;

// 色の付いた部分がpadding。値は呼び方ごとに違うので、CSS変数で受け取る
const PaddingArea = styled('div')(({ theme }) => ({
  alignSelf: 'flex-start',
  padding: 'var(--padding)',
  backgroundColor: (theme.vars ?? theme).palette.primary.light,
  borderRadius: theme.shape.borderRadius,
}));

// paddingの内側に置くタスクの行
const TaskCell = styled('div')(({ theme }) => ({
  padding: theme.spacing(0.5, 1),
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  fontSize: 13,
}));

export default function Arguments() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {CALLS.map(({ label, args }) => (
        <CallColumn key={label} spacing={0.5}>
          <CallLabel component="code">{label}</CallLabel>
          <ReturnValue component="code">&quot;{call(args)}&quot;</ReturnValue>
          <PaddingArea style={{ '--padding': call(args) } as CSSProperties}>
            <TaskCell>Task</TaskCell>
          </PaddingArea>
        </CallColumn>
      ))}
    </Stack>
  );
}
```
:::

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

![見本「CustomSpacing」の画面](/images/mui-complete-manual/book/key-spacing/CustomSpacing.png =700x)

:::details CustomSpacing.tsx（コード、54行）
```tsx:CustomSpacing.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 同じ余白（theme.spacing(2)。sxのp: 2と同じ値）と同じStack（spacing={2}）を、spacingの違う3つのテーマで描く
const THEMES = [
  { label: 'spacing: 8 (default)', theme: createTheme() },
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
  { label: 'spacing: [0, 4, 12, 24]', theme: createTheme({ spacing: [0, 4, 12, 24] }) },
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// テーマの設定は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const ThemeLabel = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 13,
})) as typeof Typography;

const ChipRow = styled(Stack)({
  flexWrap: 'wrap',
});

export default function CustomSpacing() {
  return (
    <Stack spacing={2}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel component="code">
              {label} / p: 2 = {theme.spacing(2)}
            </ThemeLabel>
            <ChipRow direction="row" spacing={2} useFlexGap>
              <Chip label="Write report" />
              <Chip label="Review PR" />
              <Chip label="Plan sprint" />
            </ChipRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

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

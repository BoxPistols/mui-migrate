---
title: "テーマのキー：shape"
---

`shape`は部品の角の丸みを決めるキーです。v9.6.0の既定のテーマでは、`shape`の下のキーは`borderRadius`の1つだけです。Button、TextField、Paperのように四角い部品の角が、この値で丸くなります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `shape.borderRadius` | `4` | ライトと同じ | `--mui-shape-borderRadius` |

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

![見本「Corners」の画面](/images/mui-complete-manual/book/key-shape/Corners.png =700x)

:::details Corners.tsx（コード、75行）
```tsx:Corners.tsx
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'shape.borderRadius: 4 (default)', theme: createTheme() },
  { label: 'shape.borderRadius: 12', theme: createTheme({ shape: { borderRadius: 12 } }) },
];

const SURFACE_WIDTH = 300;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  width: SURFACE_WIDTH,
  maxWidth: '100%',
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// テーマの設定を等幅で見せる見出し。どのvariantにも無い13pxなので、行の高さを変えないよう大きさをここに書く
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body1,
  fontFamily: 'monospace',
  fontSize: theme.typography.pxToRem(13),
}));

// ボタンとAvatarを、上下の中央をそろえて並べる行。幅が足りないときは折り返す
const ActionRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

const SummaryPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

export default function Corners() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <CodeLabel>{label}</CodeLabel>
            <ActionRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Avatar variant="rounded">TL</Avatar>
            </ActionRow>
            <OutlinedInput size="small" defaultValue="Write report" inputProps={{ 'aria-label': 'Task name' }} />
            <ToggleButtonGroup size="small" value="all" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <SummaryPaper variant="outlined">Paper: 3 tasks due today</SummaryPaper>
            <Alert severity="info">Alert: 1 task is overdue</Alert>
            <Box>
              {/* Chipの角はshape.borderRadiusを使わない（高さの半分の16px） */}
              <Chip label="Chip: not affected" />
            </Box>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### `sx`の`borderRadius`は、この値の倍になる

`sx`の`borderRadius`に数を書くと、`shape.borderRadius`を掛けた値になります。既定のテーマでは`borderRadius: 1`が4px、`borderRadius: 2`が8pxです。文字を書くと、そのままCSSの値として使われます。pxで書きたいときは`'4px'`のように文字で書きます。

この倍の計算は`sx`だけのものです。`styled()`の中の`borderRadius: 2`は2pxになります。CSSテーマ変数を有効にしたテーマの`styled()`の中で同じ倍の角にするときは、`` `calc(${theme.vars.shape.borderRadius} * 2)` ``のように、基準の値に`calc()`で掛けます。

![見本「SxMultiples」の画面](/images/mui-complete-manual/book/key-shape/SxMultiples.png =700x)

:::details SxMultiples.tsx（コード、52行）
```tsx:SxMultiples.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';

const plain = createTheme();
// 数値はshape.borderRadiusの倍数、文字はそのままのCSSの値になる
const VALUES: (number | string)[] = [0, 1, 2, 3, 4, '4px', '50%'];

const SWATCH_SIZE = 64;
const COLUMN_WIDTH = 76;

const ValueColumn = styled(Stack)({
  alignItems: 'center',
  width: COLUMN_WIDTH,
});

const Swatch = styled('div')(({ theme }) => ({
  width: SWATCH_SIZE,
  height: SWATCH_SIZE,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

// 書いた値と結果は等幅で見せる。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const ValueLabel = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: 12,
  textAlign: 'center',
}) as typeof Typography;

// sxのborderRadiusの読み替えを見せるデモなので、角の丸さだけはsxで書く。ループの中のJSXには書かず、この部品の1か所にまとめる
function RadiusSwatch({ radius }: { radius: number | string }) {
  return <Swatch sx={{ borderRadius: radius }} />;
}

export default function SxMultiples() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {VALUES.map((value) => {
        const css = plain.unstable_sx({ borderRadius: value }) as { borderRadius?: number | string };
        return (
          <ValueColumn key={String(value)} spacing={0.5}>
            <RadiusSwatch radius={value} />
            <ValueLabel component="code">
              {typeof value === 'string' ? `'${value}'` : value}
              <br />= {typeof css.borderRadius === 'number' ? `${css.borderRadius}px` : css.borderRadius}
            </ValueLabel>
          </ValueColumn>
        );
      })}
    </Stack>
  );
}
```
:::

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

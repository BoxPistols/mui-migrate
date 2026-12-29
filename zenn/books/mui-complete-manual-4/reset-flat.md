---
title: "MUIリセット：影を輪郭に替え、角をそろえる"
---

この章では、MUIの部品の濃い影を、1pxの輪郭とごく薄い落ち影に替える方法と、部品ごとに違う角の丸みをそろえる方法を説明します。読み終えると、`shadows`の置き換え、影を持つ部品ごとの扱い、ダークで面が明るくなる仕組みの止め方、角のそろえ方を、`createTheme()`の設定で書けるようになります。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`flat`と`corners`のレシピと同じ値です。

## 得るものと失うもの

得るものは次のとおりです。

- 面の境目が、ライトでもダークでも1pxの輪郭で見える
- ダークで、Paperの地が`background.paper`に指定した色のとおりに出る
- Chip、Button、入力欄の角が、1つの値（`shape.borderRadius`）でそろう

失うものは次のとおりです。

- 影の濃さで面の高さを見分けること。段ごとの違いは、薄い落ち影のずれとぼけの差だけになる
- ダークで、段ごとに地が明るくなること。地と面が同じ色になるので、境目は輪郭だけで示す
- `contained`のButtonの、ポインターを乗せたときと押したときの影の変化。地の色の変化は残る
- Cardの`raised`。`outlined`のCardでは効かない
- Chipの丸い形。形でButtonと見分けていた画面では、色や枠で見分ける

影を輪郭に替えても、部品の大きさはほとんど変わりません。変わるのは、枠線を引くCard（上下で2px）と、下の線を引くAppBar（1px）の高さです。

## 影を輪郭に替える

### 既定の影

既定のテーマの`shadows`は25段の配列で、1段めから24段めは3つの影を重ねた値です。部品は次の段を使います。

| 部品 | 段 |
| --- | --- |
| Paper、Card、Accordion | 1 |
| Button（`variant="contained"`） | 2。ポインターを乗せると4、押すと8、キーボードのフォーカスで6 |
| AppBar | 4 |
| Snackbar | 6 |
| Menu、Popover、Selectの一覧 | 8 |
| Drawer（`variant="temporary"`） | 16 |
| Dialog | 24 |

段ごとの値は「テーマのキー：shadows」の章にあります。

### 方針

影を替える方法は3つあります。

1. `shadows`の25段を、すべて別の値に置き換える。部品のコードもpropsも変えずに、すべての部品の影が変わる
2. `shadows`をすべて`'none'`にする。面の境目が見えなくなるので、輪郭を部品ごとに書く必要がある
3. 部品ごとに、`defaultProps`で影の無い形（`variant="outlined"`、`elevation: 0`、`disableElevation`）を選ぶ

`flat`のレシピは、1と3を組み合わせます。`shadows`の各段を「1pxの輪郭」と「ごく薄い落ち影」の重ね合わせにして、Card、AppBar、Buttonのように、置かれる場所が決まっていて影が要らない部品は、propsで影を外します。Menu、Popover、Dialogのように画面の上に重なる部品は、輪郭と薄い影で重なりを示します。

### shadowsを置き換える

`box-shadow`の1つめの`0 0 0 1px`は、ずれもぼかしも無い、幅1pxの影です。枠線（`border`）と違って部品の大きさを変えないので、配置が崩れません。色は灰色の半透明（`rgba(128, 128, 128, 0.2)`）にして、明るい地と暗い地のどちらでも見えるようにしています。2つめの落ち影は、段が大きいほど下にずれ、ぼけて、少し濃くなります。

```ts
import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const theme = createTheme({
  shadows: softShadows(),
});
```

`shadows`の型は、0番めが`'none'`の25個の組です。配列を作る関数の戻り値は`string[]`になるので、`as Shadows`で型を合わせます。25個より少ないと、`elevation`が大きいPaperで`theme.shadows[elevation]`が無くなり、開発用のビルドで誤りが出ます。

次の見本は、既定の影、`softShadows()`、すべて`'none'`の3つを、同じPaperに当てたものです。すべて`'none'`にすると、Menuのような面と地の境目が見えなくなります。

![見本「ShadowSets」の画面](/images/mui-complete-manual/book/reset-flat/ShadowSets.png =700x)

:::details ShadowSets.tsx（コード、68行）
```tsx:ShadowSets.tsx
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// flat レシピと同じ式。1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// 影をすべて消すときは、Paper の輪郭を別に書かないと面の境目が見えなくなる
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default shadows', theme: createTheme() },
  { label: 'softShadows()', theme: createTheme({ shadows: softShadows() }) },
  { label: "Array(25).fill('none')", theme: createTheme({ shadows: Array(25).fill('none') as Shadows }) },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 影の段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function ShadowSets() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Sheet>elevation 1</Sheet>
            <Paper elevation={8}>
              <MenuList dense>
                <MenuItem>Edit</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuList>
            </Paper>
            <Sheet elevation={24}>Delete this task?</Sheet>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 部品ごとの扱い

`shadows`を置き換えたうえで、部品ごとに次のように扱います。

| 部品 | 設定 | 理由 |
| --- | --- | --- |
| Card | `defaultProps: { variant: 'outlined' }` | `outlined`のPaperは影を使わず、`palette.divider`の色の1pxの`border`を引く |
| Button、ButtonGroup | `defaultProps: { disableElevation: true }` | `contained`の影が、どの状態でも無くなる |
| AppBar | `defaultProps: { elevation: 0 }`と、下の辺の`border` | 画面の上に固定する部品なので、影の代わりに下の線で区切る |
| Paper | `styleOverrides.root.backgroundImage: 'none'` | ダークで地の色が明るくなる仕組みを止める（下の節） |
| Menu、Popover、Dialog、Drawer | 何もしない | `shadows`の8段、16段、24段の値（輪郭と薄い影）になる |

```ts
import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const theme = createTheme({
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiButtonGroup: { defaultProps: { disableElevation: true } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `1px solid ${(theme.vars || theme).palette.divider}`,
        }),
      },
    },
  },
});
```

`(theme.vars || theme)`と書くと、CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）では`var(--mui-palette-divider, …)`を、無効のテーマでは色の値そのものを読みます。どちらのテーマでも同じ書き方で動きます。

次の見本は、既定のテーマと、この設定のテーマで同じ部品を描いたものです。MenuとDialogは別の場所に描かれて見本に出ないので、同じ段のPaperで代わりに見せています。

![見本「ShadowToOutline」の画面](/images/mui-complete-manual/book/reset-flat/ShadowToOutline.png =700x)

:::details ShadowToOutline.tsx（コード、96行）
```tsx:ShadowToOutline.tsx
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// flat レシピと同じ式。1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const flat = createTheme({
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiButtonGroup: { defaultProps: { disableElevation: true } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }) },
    },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'flat recipe', theme: flat },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// Dialog（24段）の代わりに見せるPaper
const DialogSheet = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
}));

export default function ShadowToOutline() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <AppBar position="static">
              <Toolbar variant="dense">Tasks</Toolbar>
            </AppBar>
            <Card>
              <CardContent>Card: Write report</CardContent>
            </Card>
            <Stack direction="row" spacing={1}>
              <Button variant="contained">Save</Button>
              <Button variant="contained" color="secondary">
                Assign
              </Button>
            </Stack>
            {/* Menu（8段）とDialog（24段）は別の場所に描かれるので、同じ段のPaperで見せる */}
            <Paper elevation={8}>
              <MenuList dense>
                <MenuItem>Sort by due date</MenuItem>
                <MenuItem>Sort by assignee</MenuItem>
              </MenuList>
            </Paper>
            <DialogSheet elevation={24}>Delete this task?</DialogSheet>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

:::message
`Card`の`raised`は`elevation`を8にするpropです。`variant="outlined"`を既定にしたCardに`raised`を付けても、`outlined`のPaperは影を使わないので、影は付きません。
:::

## ダークで面が明るくなる仕組みを止める

### 仕組み

ダークのとき、`variant="elevation"`のPaperは、`elevation`の段に応じた白の半透明の色を、`background-image`で地の色に重ねます。段が大きいほど白が濃くなり、面が明るく見えます。影が暗い地の上で見えにくいので、明るさで高さを表すための仕組みです。

v9.6.0のPaperのソースでは、次のように決まります。

- CSSテーマ変数が無効のテーマ：`palette.mode`が`'dark'`のとき、`elevation`から計算した濃さの`linear-gradient`を、`--Paper-overlay`のCSS変数に入れる。ライトでは入れない
- CSSテーマ変数が有効のテーマ：`theme.vars.overlays[elevation]`を入れる。ライトの`overlays`は空の配列、ダークは25段の`linear-gradient`
- どちらも、Paperのスタイルの`backgroundImage: 'var(--Paper-overlay)'`で地に重なる

Paperの上に作られた部品（Card、Menu、Popover、Dialog、Drawer、AppBar、Accordion、Autocompleteの候補の一覧）も、同じように明るくなります。`background.paper`の色を指定しても、その上に白が重なるので、指定した色と画面の色が合わなくなります。

### 止め方

`MuiPaper`の`styleOverrides`で`backgroundImage`を`'none'`にします。`--Paper-overlay`の値はそのままでも、使われなくなります。CSSテーマ変数の有無に関係なく効きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: { mode: 'dark' },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
});
```

重なる色を止めると、Paperの地は`background.paper`（ダークの既定値は`#121212`）になり、`background.default`と同じ色になります。面と地の境目が見えなくなるので、影に輪郭を入れた`softShadows()`と組み合わせます。

次の見本は、既定のダーク、重なる色だけを止めたもの、`flat`のレシピ（重なる色を止め、影に輪郭を入れる）の3つです。

![見本「DarkOverlay」の画面](/images/mui-complete-manual/book/reset-flat/DarkOverlay.png =700x)

:::details DarkOverlay.tsx（コード、72行）
```tsx:DarkOverlay.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// flat レシピと同じ式。1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const noOverlay = { MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } } };

// 左: 既定のダーク。elevation の段に応じて、白の半透明の色が Paper の地に重なる
// 中: 重なる色だけを止めたもの。地と面が同じ色になり、境目が見えない
// 右: flat レシピ（重なる色を止め、影に1pxの輪郭を入れる）
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Dark (default)', theme: createTheme({ palette: { mode: 'dark' } }) },
  { label: 'backgroundImage: none', theme: createTheme({ palette: { mode: 'dark' }, components: noOverlay }) },
  {
    label: 'flat recipe',
    theme: createTheme({ palette: { mode: 'dark' }, shadows: softShadows(), components: noOverlay }),
  },
];

const LEVELS = [0, 1, 8, 24];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// elevationの段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function DarkOverlay() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            {LEVELS.map((level) => (
              <Sheet key={level} elevation={level}>
                elevation={level}
              </Sheet>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## 角をそろえる

### 既定の角

`shape.borderRadius`の既定値は`4`です。Button、TextField、Paper、ToggleButton、Tooltipなど、四角い部品の角はこの値で決まります。どの部品がこの値を読むかは「テーマのキー：shape」の章にあります。

次の部品は、`shape.borderRadius`を読まず、自分の固定の値で角を決めています。

| 部品 | 既定の角 |
| --- | --- |
| Chip | `32 / 2`（16px）。`size="small"`（高さ24px）でも16px |
| PaginationItem | 高さの半分（`shape="circular"`のとき）。`shape="rounded"`にすると`shape.borderRadius` |
| IconButton | `50%`（円） |
| Fab | `50%`（円）。`variant="extended"`は高さの半分 |
| Avatar | `50%`（円）。`variant="rounded"`にすると`shape.borderRadius` |
| Switchの溝 | `14 / 2`（7px） |
| Badge | 固定の値 |

業務の画面で並びが目立つのは、ButtonやTextFieldと同じ行に並ぶChipです。`corners`のレシピは、Chipの角を`shape.borderRadius`にそろえます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
  },
});
```

PaginationとIconButtonもそろえるときは、次の2つを足します。Paginationには`shape`のpropがあるので、`defaultProps`で選びます。IconButtonには角を選ぶpropが無いので、`styleOverrides`で書きます。IconButtonの角は、ポインターを乗せたときの地の形に出ます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
    MuiPagination: { defaultProps: { shape: 'rounded' } },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
  },
});
```

次の見本は、既定、`corners`のレシピ、PaginationとIconButtonも足したものです。左のIconButtonには、ポインターを乗せたときの地を最初から描いています。

![見本「Corners」の画面](/images/mui-complete-manual/book/reset-flat/Corners.png =700x)

:::details Corners.tsx（コード、104行）
```tsx:Corners.tsx
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// corners レシピ: Chip の角を shape.borderRadius にそろえる
const corners = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

// corners に足して、Pagination と IconButton の丸もそろえる
const cornersPlus = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
    MuiPagination: { defaultProps: { shape: 'rounded' } },
    MuiIconButton: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'corners recipe', theme: corners },
  { label: '+ Pagination, IconButton', theme: cornersPlus },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときに折り返すChipの並び
const ChipRow = styled(Stack)({
  flexWrap: 'wrap',
});

// ポインターを乗せたときの地を、最初から描いたIconButton
const HoveredIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
}));

// 角を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function Corners() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" size="small">
                Save
              </Button>
              <Button variant="outlined" size="small">
                Cancel
              </Button>
            </Stack>
            {/* 角だけを比べるので、ラベルは付けない（読み上げ用の名前はaria-labelで付ける） */}
            <OutlinedInput size="small" defaultValue="Write report" inputProps={{ 'aria-label': 'Title' }} />
            <ChipRow direction="row" spacing={1} useFlexGap>
              <Chip label="Open" />
              <Chip label="Done" size="small" color="success" />
              <Chip label="Mine" size="small" variant="outlined" />
            </ChipRow>
            <Stack direction="row" spacing={1}>
              <HoveredIconButton aria-label="Edit task">
                <EditOutlinedIcon />
              </HoveredIconButton>
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            </Stack>
            <Pagination count={3} page={1} size="small" />
            <Sheet variant="outlined">Paper: 3 tasks</Sheet>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 角の値を変える

`shape.borderRadius`を変えると、上の表のChip（`corners`のレシピを入れたとき）も含めて、四角い部品の角がまとめて変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: { borderRadius: 6 },
});
```

`sx`の`borderRadius`に数を書いたところ（`sx={{ borderRadius: 2 }}`）は、`shape.borderRadius`を掛けた値になるので、同じ割合で大きくなります。道具の`mui-migrate modernize`では`--radius 6`のように指定すると、この値が設定に入ります。指定しなければ`4`（4px）が入ります。すでにあるテーマの値を保つときは、`--radius theme`と指定します。

## 確かめること

- ライトとダークの両方で、Card、Menu、Dialogの面と地の境目が見えるか
- `background.paper`を指定しているテーマでは、ダークでその色のとおりに描かれるか
- 画面のコードに`elevation={…}`や`sx={{ boxShadow: '…' }}`を書いたところが残っていないか。`elevation`の数は新しい`shadows`の段を読むので輪郭の影になるが、`sx`に文字で書いた影は変わらない
- Chipと、同じ行のButtonやTextFieldの角がそろっているか

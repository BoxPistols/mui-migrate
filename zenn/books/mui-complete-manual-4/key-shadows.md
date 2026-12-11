---
title: "テーマのキー：shadows"
---

`shadows`は部品の影を決めるキーです。25個の`box-shadow`の値を並べた配列で、0番めが影なし、数が大きいほど影が大きく広がります。Paperの`elevation`の数は、この配列の何番めを使うかを表します。値はMaterial UI v9.6.0の既定のテーマのものです。

## `shadows`

### 何を決める値か

`theme.shadows[n]`が、`n`番めの影の`box-shadow`の値です。既定値はライトとダークで同じです。1番めから24番めは、3つの影を重ねた値です。

- 1つめ：まっすぐ下に落ちる、濃さ`0.2`の影
- 2つめ：少しぼかした、濃さ`0.14`の影
- 3つめ：大きくぼかした、濃さ`0.12`の影

数が大きくなるにつれて、3つの影のずれとぼかしが大きくなります。

| 段 | 値 |
| --- | --- |
| 0 | `none` |
| 1 | `0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)` |
| 2 | `0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)` |
| 3 | `0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)` |
| 4 | `0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)` |
| 5 | `0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)` |
| 6 | `0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)` |
| 7 | `0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)` |
| 8 | `0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)` |
| 9 | `0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)` |
| 10 | `0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)` |
| 11 | `0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)` |
| 12 | `0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)` |
| 13 | `0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)` |
| 14 | `0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)` |
| 15 | `0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)` |
| 16 | `0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)` |
| 17 | `0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)` |
| 18 | `0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)` |
| 19 | `0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)` |
| 20 | `0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)` |
| 21 | `0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)` |
| 22 | `0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)` |
| 23 | `0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)` |
| 24 | `0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)` |

次の見本は、25段を同じ大きさの箱に順に当てたものです。見本の`ShadowTile`は、`styled()`の中で`shadows`の配列から段の値を読んでいます。1か所だけの調整では、`sx`に`boxShadow: 3`のように数を書くと、`theme.shadows[3]`の値になります。

![見本「AllShadows」の画面](/images/mui-complete-manual/book/key-shadows/AllShadows.png =700x)

:::details AllShadows.tsx（コード、42行）
```tsx:AllShadows.tsx
import { styled } from '@mui/material/styles';

// shadowsの25段を、同じ大きさの箱に順に当てる。sxのboxShadow: nも、同じtheme.shadows[n]になる
const LEVELS = Array.from({ length: 25 }, (_, index) => index);

const TILE_MIN_WIDTH = 64;
const TILE_HEIGHT = 56;

const ShadowGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${TILE_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

const ShadowTile = styled('div', { shouldForwardProp: (prop) => prop !== 'level' })<{ level: number }>(({ theme }) => ({
  height: TILE_HEIGHT,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  fontSize: 14,
  // 段ごとの影をvariantsにする。levelに合う1つだけが当たる
  variants: (theme.vars ?? theme).shadows.map((shadow, level) => ({ props: { level }, style: { boxShadow: shadow } })),
}));

export default function AllShadows() {
  return (
    <ShadowGrid>
      {LEVELS.map((level) => (
        <ShadowTile key={level} level={level}>
          {level}
        </ShadowTile>
      ))}
    </ShadowGrid>
  );
}
```
:::

### どの部品が何段めを使うか

v9.6.0の部品のソースで`shadows`を読んでいるところと、Paperの`elevation`の既定値をまとめました。Paperの上に作られた部品は、`elevation`の段の影になります。

| 部品 | 段 | 決まり方 |
| --- | --- | --- |
| Paper | 1 | `elevation`の既定値が`1`。`variant="outlined"`のときは影なし |
| Card | 1、`raised`のとき8 | Paperの`elevation` |
| Accordion | 1 | Paperの`elevation`の既定値 |
| Autocompleteの候補の一覧 | 1 | Paperの`elevation`の既定値 |
| AppBar | 4 | Paperの`elevation`を`4`にしている |
| SnackbarContent（Snackbar） | 6 | Paperの`elevation`を`6`にしている |
| Popover、Menu、Selectの一覧 | 8 | Popoverの`elevation`の既定値が`8`。MenuとSelectはPopoverを使う |
| Drawer | 16 | `variant="temporary"`のときの`elevation`の既定値が`16`。`persistent`と`permanent`では`0` |
| Dialog | 24 | Paperの`elevation`を`24`にしている |
| Alert、MobileStepper | 0 | Paperの`elevation`を`0`にしている |
| Button（`variant="contained"`） | 2、ポインターを乗せると4、押すと8、キーボードのフォーカスで6、無効で0 | `disableElevation`を付けると、どの状態でも影なし |
| ButtonGroup（`variant="contained"`） | 2 | グループの外側に1つの影。中のButtonの影は消す |
| Fab | 6、押すと12、キーボードのフォーカスで6、無効で0 | |
| Chip（クリックできるもの） | 押している間1 | |
| Switch | 1 | つまみの影 |
| Slider | 2 | つまみの`::before`の影 |
| SpeedDialAction | 1 | `tooltipOpen`のときに並ぶラベルの影 |
| Breadcrumbs | 押している間0 | 省略の印（`…`）のボタン |

Tooltip、Badge、Chipの通常の状態には影がありません。

次の見本は、部品ごとの影を並べたものです。Menu、Drawer、Dialogは別の場所に描かれて見本に出ないので、同じ段のPaperで代わりに見せています。

![見本「ComponentShadows」の画面](/images/mui-complete-manual/book/key-shadows/ComponentShadows.png =700x)

:::details ComponentShadows.tsx（コード、92行）
```tsx:ComponentShadows.tsx
import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Fab from '@mui/material/Fab';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const CELL_MIN_WIDTH = 190;

const ShadowGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${CELL_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 部品の名前と影の段は等幅で見せる。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const Label = styled((props: TypographyProps) => <Typography component="code" {...props} />)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品ごとの影の段。Menu・Dialog・Drawerは別の場所へ描くので、同じ段のPaperで代わりに見せる
const Sheet = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
}));

export default function ComponentShadows() {
  return (
    <ShadowGrid>
      <div>
        <Label>Paper (1)</Label>
        <Sheet>Today: 3 tasks</Sheet>
      </div>
      <div>
        <Label>Card (1) / raised (8)</Label>
        <Stack direction="row" spacing={2}>
          <Card>
            <CardContent>Draft</CardContent>
          </Card>
          <Card raised>
            <CardContent>Pinned</CardContent>
          </Card>
        </Stack>
      </div>
      <div>
        <Label>Button contained (2)</Label>
        <Button variant="contained">Add task</Button>
      </div>
      <div>
        <Label>AppBar (4)</Label>
        <AppBar position="static">
          <Toolbar variant="dense">Tasks</Toolbar>
        </AppBar>
      </div>
      <div>
        <Label>Fab (6)</Label>
        <Fab color="primary" size="medium" aria-label="Add task">
          <AddIcon />
        </Fab>
      </div>
      <div>
        <Label>SnackbarContent (6)</Label>
        <SnackbarContent message="Task saved" />
      </div>
      <div>
        <Label>Menu, Popover (8)</Label>
        <Sheet elevation={8}>Sort by date</Sheet>
      </div>
      <div>
        <Label>Drawer temporary (16)</Label>
        <Sheet elevation={16}>Filters</Sheet>
      </div>
      <div>
        <Label>Dialog (24)</Label>
        <Sheet elevation={24}>Delete this task?</Sheet>
      </div>
    </ShadowGrid>
  );
}
```
:::

:::message
ダークのとき、`elevation`のあるPaperには影に加えて、段に応じた白の半透明の色が地に重なります。段が大きいほど、地が明るく見えます。この色は`shadows`では決まりません。CSSテーマ変数を使うテーマでは`palette`の隣の`overlays`で決まり、使わないテーマではPaperが`elevation`からその場で計算します。
:::

### 変え方

`shadows`を渡すときは、25個の値をすべて並べた配列を渡します。型が25個の組（タプル）なので、数が足りないと型の誤りになります。また、Paperは`theme.shadows[elevation]`が無いと、開発用のビルドで誤りを出します。

影をすべて消すテーマは、次のように書けます。

```ts
import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

const theme = createTheme({
  shadows: Array(25).fill('none') as Shadows,
});
```

既定の影の一部だけを変えるときは、既定のテーマの配列を写してから書き換えます。

```ts
import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

const base = createTheme();
const shadows = [...base.shadows] as Shadows;
shadows[1] = '0px 1px 3px rgba(0,0,0,0.12)';

const theme = createTheme({ shadows });
```

`shadows`を変えると、上の表の部品の影がすべて変わります。特定の部品だけ変えるときは、`components`でその部品の`boxShadow`を書きます。

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、段ごとに`--mui-shadows-0`から`--mui-shadows-24`までのCSS変数が作られます。部品のスタイルは`theme.vars.shadows[n]`を読むので、`var(--mui-shadows-2, …)`の形になります。`sx`の`boxShadow: 3`も`var(--mui-shadows-3, …)`になります。

## 型

`shadows`の型は`Shadows`です。0番めが`'none'`の、25個の文字の組です。

```ts
type Shadows = [
  'none',
  string, string, string, string, string, string, string, string,
  string, string, string, string, string, string, string, string,
  string, string, string, string, string, string, string, string,
];
```

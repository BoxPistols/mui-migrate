---
title: "テーマのキー：palette.secondary"
---

`palette.secondary`は、主な操作と区別したい2つ目の操作や印に使う色です。`palette.primary`と違い、`color`を指定しない部品がこの色で描かれることはありません。この章では、`palette.secondary`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.secondary.main` | `#9c27b0` | `#ce93d8` | `--mui-palette-secondary-main` |
| `palette.secondary.light` | `#ba68c8` | `#f3e5f5` | `--mui-palette-secondary-light` |
| `palette.secondary.dark` | `#7b1fa2` | `#ab47bc` | `--mui-palette-secondary-dark` |
| `palette.secondary.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-secondary-contrastText` |
| `palette.secondary.mainChannel` | `156 39 176` | `206 147 216` | `--mui-palette-secondary-mainChannel` |
| `palette.secondary.lightChannel` | `186 104 200` | `243 229 245` | `--mui-palette-secondary-lightChannel` |
| `palette.secondary.darkChannel` | `123 31 162` | `171 71 188` | `--mui-palette-secondary-darkChannel` |
| `palette.secondary.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-secondary-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.secondary.main</code><div class="cell l"><span class="chip" style="background:#9c27b0"></span><span class="val">#9c27b0</span></div><div class="cell d"><span class="chip" style="background:#ce93d8"></span><span class="val">#ce93d8</span></div></div><div class="row"><code class="name">palette.secondary.light</code><div class="cell l"><span class="chip" style="background:#ba68c8"></span><span class="val">#ba68c8</span></div><div class="cell d"><span class="chip" style="background:#f3e5f5"></span><span class="val">#f3e5f5</span></div></div><div class="row"><code class="name">palette.secondary.dark</code><div class="cell l"><span class="chip" style="background:#7b1fa2"></span><span class="val">#7b1fa2</span></div><div class="cell d"><span class="chip" style="background:#ab47bc"></span><span class="val">#ab47bc</span></div></div><div class="row"><code class="name">palette.secondary.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

`palette.secondary`は、部品のpropで`secondary`を選んだときだけ使われます。次の見本では、どの部品にも`color="secondary"`などを指定しています。

![見本「WhereItShows」の画面](/images/mui-complete-manual/book/key-palette-secondary/WhereItShows.png =700x)

:::details WhereItShows.tsx（コード、45行）
```tsx:WhereItShows.tsx
import AddIcon from '@mui/icons-material/Add';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { styled } from '@mui/material/styles';

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

// secondaryは既定の色ではないので、どの部品にもcolorなどのpropで指定する
export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Tabs value={1} textColor="secondary" indicatorColor="secondary" aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Button variant="contained" color="secondary">
          Assign
        </Button>
        <Button variant="outlined" color="secondary">
          Snooze
        </Button>
        <Fab color="secondary" size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Chip avatar={<Avatar>AK</Avatar>} label="Reviewer" color="secondary" />
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Checkbox defaultChecked color="secondary" slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Switch defaultChecked color="secondary" slotProps={{ input: { 'aria-label': 'Notify me' } }} />
      </ControlRow>
      <Pagination count={5} page={2} color="secondary" />
    </Stack>
  );
}
```
:::

`color`のpropで`secondary`を選べる部品は、Alertを除き、`color`で色を選べる部品のすべてです（Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormLabel、Icon、IconButton、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、Typographyなど）。Alertの`color`の型は`success`、`info`、`warning`、`error`の4つで、`secondary`は入っていません。

一方で、次のpropは`primary`と`secondary`の2つしか選べません。error、warning、info、successの色は使えないので、2つ目の色が要るときは`secondary`を使います。

- Tabsの`indicatorColor`と`textColor`（`textColor`は`inherit`も選べます。Tabsが中のTabに渡します）
- PaginationとPaginationItemの`color`（このほかに`standard`も選べます）

## `palette.secondary.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#9c27b0`（`purple[500]`）、ダークが`#ce93d8`（`purple[200]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="secondary"`のButtonとFabの地の色
- `indicatorColor="secondary"`のTabsの下線の色
- `textColor="secondary"`のTabsで、選択中のTabの文字の色。選択していないTabは`palette.text.secondary`です
- `color="secondary"`のPaginationで、選択中のページの地の色
- `color="secondary"`のCheckbox、Radio、Switch、Sliderの色と、TextFieldのフォーカス中の枠とラベルの色

自分の部品では、`styled()`の中で`theme.vars.palette.secondary.main`と読みます。1か所だけの調整では、`sx`に`color: 'secondary.main'`や`bgcolor: 'secondary.main'`と書けます。Typographyの`color="secondary"`もこの色です。`palette.text.secondary`（補助の文字の灰色）とは別の値なので、灰色の文字にしたいときは`color="textSecondary"`か`sx={{ color: 'text.secondary' }}`と書きます。

## `palette.secondary.light`

`main`より明るい色です。既定値は、ライトが`#ba68c8`（`purple[300]`）、ダークが`#f3e5f5`（`purple[50]`）です。

v9.6.0の部品で各色の`light`を読むのはAlertだけで、Alertの`color`の型には`secondary`がありません。そのため、型の通るコードで`palette.secondary.light`が部品の見た目に出ることはありません。自分の部品（`styled()`の中の`theme.vars.palette.secondary.light`）や、`sx`の`bgcolor: 'secondary.light'`から使うための色です。

## `palette.secondary.dark`

`main`より暗い色です。既定値は、ライトが`#7b1fa2`（`purple[700]`）、ダークが`#ab47bc`（`purple[400]`）です。

次のところに出ます。

- `color="secondary"`のChipの中に置いたAvatarの地。文字は`palette.secondary.contrastText`です（上の見本の「AK」）
- `variant="contained"`で`color="secondary"`のButton、`color="secondary"`のFabとPaginationItem（選択中）に、ポインターを乗せたときの地
- `color="secondary"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- `variant="contained"`で`color="secondary"`のButtonGroupの、Buttonの間の区切りの線

## `palette.secondary.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="secondary"`のButton（`contained`）、Chip、Fab、Badge、AppBar、選択中のPaginationItemの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。既定の`main`と白の比は、ライトの`#9c27b0`で約6.3、ダークの`#ce93d8`で約2.4なので、ライトは白、ダークは黒の文字になります。

## 変え方

`createTheme()`の`palette.secondary`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色になります。

```ts
const theme = createTheme({
  palette: {
    secondary: { main: '#00838f' },
  },
});
```

この例では、`light`が`rgb(51, 155, 165)`、`dark`が`rgb(0, 91, 100)`、`contrastText`が`#fff`になります。

### 色のオブジェクトを渡すとき

`@mui/material/colors`の色のオブジェクトをそのまま渡すと、`secondary`は`primary`と違う段を使います。`createPalette.js`は、`secondary`にだけ`mainShade: 'A400'`、`lightShade: 'A200'`、`darkShade: 'A700'`を指定しています。ほかの5つの色は`500`、`300`、`700`です。

| 渡した色 | `main` | `light` | `dark` |
| --- | --- | --- | --- |
| `primary: purple` | `purple[500]`（`#9c27b0`） | `purple[300]`（`#ba68c8`） | `purple[700]`（`#7b1fa2`） |
| `secondary: purple` | `purple.A400`（`#d500f9`） | `purple.A200`（`#e040fb`） | `purple.A700`（`#aa00ff`） |

![見本「ColorObject」の画面](/images/mui-complete-manual/book/key-palette-secondary/ColorObject.png =700x)

:::details ColorObject.tsx（コード、59行）
```tsx:ColorObject.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { purple } from '@mui/material/colors';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 同じpurpleを渡しても、primaryとsecondaryでは使われる段が違う
const theme = createTheme({
  palette: {
    primary: purple,
    secondary: purple,
  },
});

const INTENTS = ['primary', 'secondary'] as const;
const SHADES = ['light', 'main', 'dark'] as const;

// 3つの見本を同じ幅で並べる
const SWATCH_WIDTH = 150;

// 見本を横に並べる行。幅が足りないときは折り返す
const SwatchRow = styled(Stack)({ flexWrap: 'wrap' });

// 上で作ったテーマから読んだ色を見せる。色は見本ごとに違う値なので、CSS変数で受け取る
const Swatch = styled('div')(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.body2.fontSize,
  backgroundColor: 'var(--swatch-color)',
  color: 'var(--swatch-text)',
}));

export default function ColorObject() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {INTENTS.map((intent) => (
        <Stack key={intent} spacing={1}>
          <Typography variant="body2">{intent}: purple</Typography>
          <SwatchRow direction="row" spacing={1} useFlexGap>
            {SHADES.map((shade) => (
              <Swatch
                key={shade}
                style={
                  {
                    '--swatch-color': theme.palette[intent][shade],
                    '--swatch-text': theme.palette[intent].contrastText,
                  } as CSSProperties
                }
              >
                {shade}: {theme.palette[intent][shade]}
              </Swatch>
            ))}
          </SwatchRow>
        </Stack>
      ))}
    </Stack>
  );
}
```
:::

```ts
import { purple } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    secondary: purple, // mainはpurple.A400になる
  },
});
```

`A`の付く段は彩度が高いので、`primary`と同じ色のオブジェクトを渡しても、`secondary`のほうが鮮やかな色になります。`500`の段を使いたいときは、`main: purple[500]`のように`main`を渡します。`main`を渡すと、`A400`は使われません。渡した色のオブジェクトの段（`50`から`A700`まで）は、そのまま`theme.palette.secondary`の下に残ります。

:::message
公式のパレットの説明には、既定のパレットでは`secondary`に`A`の付く段を使っているとあります。v9.6.0の既定値（`getDefaultSecondary()`）は`purple[500]`、`purple[300]`、`purple[700]`で、`A`の付かない段です。`A`の付く段が使われるのは、上のように色のオブジェクトを渡したときです。
:::

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { secondary: { main: '#00838f' } } },
    dark: { palette: { secondary: { main: '#80deea' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.secondary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`156 39 176`です。`rgba(var(--mui-palette-secondary-mainChannel) / 0.12)`のように書くと、`main`を薄くした地の色になります。

### `palette.secondary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`186 104 200`です。

### `palette.secondary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`123 31 162`です。

### `palette.secondary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.secondary`の型は、`palette.primary`と同じ`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクト（`ColorPartial`）を受け取ります。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

type PaletteColorOptions = SimplePaletteColorOptions | ColorPartial;
```

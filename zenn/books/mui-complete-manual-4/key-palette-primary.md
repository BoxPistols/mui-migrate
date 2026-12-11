---
title: "テーマのキー：palette.primary"
---

`palette.primary`は、画面の主な操作に使う色です。`color`を指定しないButtonやCheckboxは、この色で描かれます。この章では、`palette.primary`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.primary.main` | `#1976d2` | `#90caf9` | `--mui-palette-primary-main` |
| `palette.primary.light` | `#42a5f5` | `#e3f2fd` | `--mui-palette-primary-light` |
| `palette.primary.dark` | `#1565c0` | `#42a5f5` | `--mui-palette-primary-dark` |
| `palette.primary.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-primary-contrastText` |
| `palette.primary.mainChannel` | `25 118 210` | `144 202 249` | `--mui-palette-primary-mainChannel` |
| `palette.primary.lightChannel` | `66 165 245` | `227 242 253` | `--mui-palette-primary-lightChannel` |
| `palette.primary.darkChannel` | `21 101 192` | `66 165 245` | `--mui-palette-primary-darkChannel` |
| `palette.primary.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-primary-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.primary.main</code><div class="cell l"><span class="chip" style="background:#1976d2"></span><span class="val">#1976d2</span></div><div class="cell d"><span class="chip" style="background:#90caf9"></span><span class="val">#90caf9</span></div></div><div class="row"><code class="name">palette.primary.light</code><div class="cell l"><span class="chip" style="background:#42a5f5"></span><span class="val">#42a5f5</span></div><div class="cell d"><span class="chip" style="background:#e3f2fd"></span><span class="val">#e3f2fd</span></div></div><div class="row"><code class="name">palette.primary.dark</code><div class="cell l"><span class="chip" style="background:#1565c0"></span><span class="val">#1565c0</span></div><div class="cell d"><span class="chip" style="background:#42a5f5"></span><span class="val">#42a5f5</span></div></div><div class="row"><code class="name">palette.primary.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

次の見本は、`color`を指定していない部品と、`color="primary"`を指定した部品です。青いところが`palette.primary`の色です。

![見本「WhereItShows」の画面](/images/mui-complete-manual/book/key-palette-primary/WhereItShows.png =700x)

:::details WhereItShows.tsx（コード、51行）
```tsx:WhereItShows.tsx
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Radio from '@mui/material/Radio';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { styled } from '@mui/material/styles';

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Button variant="contained">Save</Button>
        <Button variant="outlined">Cancel</Button>
        <Button>Details</Button>
        <Fab color="primary" size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Chip label="In progress" color="primary" />
        <Badge badgeContent={4} color="primary">
          <MailIcon color="action" />
        </Badge>
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Radio checked slotProps={{ input: { 'aria-label': 'High priority' } }} />
        <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Link href="#tasks">Open task</Link>
      </ControlRow>
      <Slider defaultValue={40} aria-label="Progress" />
      <LinearProgress variant="determinate" value={60} aria-label="Completed tasks" />
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
    </Stack>
  );
}
```
:::

`color`のpropで色を選べる部品は、`palette`の中の色（`main`を持つもの）を順に読んで、色ごとのスタイルを作ります。v9.6.0でこの作り方をしている部品は、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FilledInput、FormLabel、Icon、IconButton、Input、LinearProgress、Link、OutlinedInput、PaginationItem、Radio、Slider、SvgIcon、Switch、ToggleButton、Typographyです。これらの部品の`color`の既定値が`primary`のとき、`palette.primary`を変えると見た目が変わります。

`color`のpropに関係なく、いつも`palette.primary`を使う部品もあります。選択中のTabの文字とTabsの下線、選択中のMenuItemとListItemButtonの地、選択中のTableRowの地、選択中のAutocompleteの候補の地、選択中のBottomNavigationActionの文字、進行中と完了のStepIcon、MobileStepperの現在位置の点、`color="primary"`のListSubheaderです。

## `palette.primary.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#1976d2`（`blue[700]`）、ダークが`#90caf9`（`blue[200]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`のButtonとFabの地の色
- `variant="outlined"`と`variant="text"`のButtonの文字の色。`outlined`の枠は、この色を半分の濃さにした色です
- 選択したCheckbox、Radioと、SwitchとSliderのつまみの色
- フォーカスしたTextFieldの枠とラベルの色
- Linkの文字の色
- 選択中のMenuItemやListItemButtonの地。この色に`palette.action.selectedOpacity`の濃さを掛けた色です

自分の部品では、`styled()`の中で`theme.vars.palette.primary.main`（CSSテーマ変数を使わないテーマでは`theme.palette.primary.main`）と読みます。1か所だけの調整では、`sx`に`color: 'primary.main'`や`bgcolor: 'primary.main'`と書けます。

## `palette.primary.light`

`main`より明るい色です。既定値は、ライトが`#42a5f5`（`blue[400]`）、ダークが`#e3f2fd`（`blue[50]`）です。

部品のスタイルでは、ほとんど使われません。v9.6.0の部品のソースで各色の`light`を読むのはAlertだけです（CSSテーマ変数を使わないとき、`standard`の地と文字、`outlined`の枠と文字を`light`から計算します）。画面の中で`main`より弱く見せたい地や枠に、自分の部品（`styled()`）や`sx`から使うための色と考えるとよいです。

## `palette.primary.dark`

`main`より暗い色です。既定値は、ライトが`#1565c0`（`blue[800]`）、ダークが`#42a5f5`（`blue[400]`）です。

`variant="contained"`のButtonにポインターを乗せたときの地の色が、この色です。`color="primary"`のChipの中に置いたAvatarの地にも使われます。

## `palette.primary.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`variant="contained"`のButton、`color="primary"`のChip、Fab、Badge、AppBarの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比を計算して決まります。比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。

:::message
既定の`contrastThreshold`の`3`は、WCAG 2.1の大きい文字の基準です。通常の大きさの文字の基準は`4.5`なので、Buttonの文字（14px、太さ500）を基準に合わせたいときは、`contrastThreshold: 4.5`を指定します。
:::

## 3つの色と文字の色の関係

次の見本は、`light`、`main`、`dark`を地に、`contrastText`を文字に使った箱です。見本の`ShadeSwatch`は、`styled()`の中で`theme.vars.palette.primary.light`のように読んでいます。1か所だけの調整では、`sx`に`bgcolor: 'primary.light'`のように、キーをそのまま書けます。

![見本「Shades」の画面](/images/mui-complete-manual/book/key-palette-primary/Shades.png =700x)

```tsx:Shades.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const SHADES = ['light', 'main', 'dark'] as const;
type Shade = (typeof SHADES)[number];

// 3つの見本を同じ幅で並べる
const SWATCH_WIDTH = 160;

// 地の色にprimaryの3つの色を、文字の色にcontrastTextを使う。
// どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.primary.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: theme.vars.palette.primary[shade] },
  })),
}));

export default function Shades() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {SHADES.map((shade) => (
        <ShadeSwatch key={shade} shade={shade}>
          primary.{shade}
        </ShadeSwatch>
      ))}
    </Stack>
  );
}
```

## 変え方

`createTheme()`の`palette.primary`に、`main`だけを渡すのが基本です。`light`、`dark`、`contrastText`は`main`から計算されます。

- `light`は、`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色です
- `dark`は、`main`を`tonalOffset`の1.5倍（既定値では`0.3`）のぶん暗くした色です
- `contrastText`は、上の「`palette.primary.contrastText`」の決め方で決まります

![見本「CustomPrimary」の画面](/images/mui-complete-manual/book/key-palette-primary/CustomPrimary.png =700x)

:::details CustomPrimary.tsx（コード、55行）
```tsx:CustomPrimary.tsx
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// main だけを渡す。light・dark・contrastText は、main から計算される
const theme = createTheme({
  palette: {
    primary: { main: '#00695c' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;
type Shade = (typeof SHADES)[number];

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// primaryの色を地にした見本。どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.primary[shade] },
  })),
}));

export default function CustomPrimary() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <ShadeSwatch key={shade} shade={shade}>
              {shade}: {theme.palette.primary[shade]}
            </ShadeSwatch>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

計算された色が合わないときは、`light`、`dark`、`contrastText`も自分で渡します。渡したキーは計算されません。

```ts
const theme = createTheme({
  palette: {
    primary: {
      main: '#00695c',
      light: '#4db6ac',
      dark: '#004d40',
      contrastText: '#fff',
    },
  },
});
```

MUIの色のオブジェクト（`@mui/material/colors`）を、そのまま渡すこともできます。このとき、`main`には`500`、`light`には`300`、`dark`には`700`の色が使われます。

```ts
import { teal } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: teal,
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.primary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`25 118 210`です。`rgba(var(--mui-palette-primary-mainChannel) / 0.5)`のように書くと、`main`を半分の濃さにした色になります。

### `palette.primary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`66 165 245`です。

### `palette.primary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`21 101 192`です。

### `palette.primary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

:::message
v9では、半透明の色を作るには`theme.alpha()`を使うのが簡単です。`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず同じ色になります。
:::

## 型

`palette.primary`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`だけが必須の形（`SimplePaletteColorOptions`）か、`@mui/material/colors`の色のオブジェクト（`ColorPartial`）のどちらかです。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

interface SimplePaletteColorOptions {
  light?: string;
  main: string;
  dark?: string;
  contrastText?: string;
}
```

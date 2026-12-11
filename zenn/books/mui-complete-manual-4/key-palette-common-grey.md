---
title: "テーマのキー：palette.commonとpalette.grey"
---

`palette.common`は黒と白、`palette.grey`は灰色の14段の色です。どちらもライトとダークで値が変わらない、色の材料です。部品は、ライトとダークで別の段を選んで使います。この章では、この2つの下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.common.black` | `#000` | ライトと同じ | `--mui-palette-common-black` |
| `palette.common.white` | `#fff` | ライトと同じ | `--mui-palette-common-white` |
| `palette.common.background` | `#fff` | `#000` | `--mui-palette-common-background` |
| `palette.common.onBackground` | `#000` | `#fff` | `--mui-palette-common-onBackground` |
| `palette.common.backgroundChannel` | `255 255 255` | `0 0 0` | `--mui-palette-common-backgroundChannel` |
| `palette.common.onBackgroundChannel` | `0 0 0` | `255 255 255` | `--mui-palette-common-onBackgroundChannel` |
| `palette.grey.50` | `#fafafa` | ライトと同じ | `--mui-palette-grey-50` |
| `palette.grey.100` | `#f5f5f5` | ライトと同じ | `--mui-palette-grey-100` |
| `palette.grey.200` | `#eeeeee` | ライトと同じ | `--mui-palette-grey-200` |
| `palette.grey.300` | `#e0e0e0` | ライトと同じ | `--mui-palette-grey-300` |
| `palette.grey.400` | `#bdbdbd` | ライトと同じ | `--mui-palette-grey-400` |
| `palette.grey.500` | `#9e9e9e` | ライトと同じ | `--mui-palette-grey-500` |
| `palette.grey.600` | `#757575` | ライトと同じ | `--mui-palette-grey-600` |
| `palette.grey.700` | `#616161` | ライトと同じ | `--mui-palette-grey-700` |
| `palette.grey.800` | `#424242` | ライトと同じ | `--mui-palette-grey-800` |
| `palette.grey.900` | `#212121` | ライトと同じ | `--mui-palette-grey-900` |
| `palette.grey.A100` | `#f5f5f5` | ライトと同じ | `--mui-palette-grey-A100` |
| `palette.grey.A200` | `#eeeeee` | ライトと同じ | `--mui-palette-grey-A200` |
| `palette.grey.A400` | `#bdbdbd` | ライトと同じ | `--mui-palette-grey-A400` |
| `palette.grey.A700` | `#616161` | ライトと同じ | `--mui-palette-grey-A700` |

`palette.common`の`background`、`onBackground`、`backgroundChannel`、`onBackgroundChannel`の4つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。この4つはライトとダークで値が変わります（表のダークの欄は、ライトの値を写したものです。ダークの値は、それぞれの見出しの下に書きます）。

## `palette.common.black`

黒です。既定値は、ライトとダークのどちらも`#000`です（`@mui/material/colors`の`common.black`）。

v9.6.0の部品では、ライトのときに次のところに使われます。

- Switchの線（`track`）。この色を`0.38`の濃さにして描きます
- `color="default"`のChipの中のAvatarの文字

## `palette.common.white`

白です。既定値は、ライトとダークのどちらも`#fff`です。

v9.6.0の部品では、次のところに使われます。

- Tooltipの文字
- Sliderの値のラベル（`valueLabelDisplay`）の文字
- ImageListItemBarの文字
- 印刷するときの、CssBaselineの`body`の地
- ライトのときの、選択していないSwitchのつまみ
- ダークのときの、Switchの線と、`color="default"`のChipの中のAvatarの文字

## `palette.common.background`

CSSテーマ変数を有効にしたときに作られる、配色ごとの地の色です。既定値は、ライトが`#fff`、ダークが`#000`です。v9.6.0の部品のソースには、このキーを直接参照するところはありません。

## `palette.common.onBackground`

`common.background`の上に置く色です。既定値は、ライトが`#000`、ダークが`#fff`です。

CSSテーマ変数を使うとき、配色によって黒と白を切り替える線は、この色から作ります。

- OutlinedInputの枠と、`variant="outlined"`のPaginationの枠。この色を`0.23`の濃さにした色です
- `variant="text"`のButtonGroupの区切りの線。この色を`0.23`の濃さにした色です
- InputとFilledInputの下線。この色を、ライトでは`0.42`、ダークでは`0.7`の濃さにした色です
- Switchの線

CSSテーマ変数を使わないときは、同じところに、`palette.mode`で選んだ`common.black`か`common.white`、または部品に書かれた`rgba(0, 0, 0, 0.23)`のような値が使われます。

## `palette.common.backgroundChannel`

`common.background`の赤・緑・青の値です。既定値は、ライトが`255 255 255`、ダークが`0 0 0`です。

## `palette.common.onBackgroundChannel`

`common.onBackground`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。上の`onBackground`の線は、どれも`theme.alpha()`で濃さを掛けて作るので、このキーを通して`rgba(var(--mui-palette-common-onBackgroundChannel, 0 0 0) / 0.23)`のような値になります。

## `palette.grey`の14段

`palette.grey`は`@mui/material/colors`の`grey`と同じ値で、`50`から`900`までの10段と、`A100`、`A200`、`A400`、`A700`の4段があります。`A`の付いた4段は、同じ値の段がほかにあります（`A100`は`100`、`A200`は`200`、`A400`は`400`、`A700`は`700`と同じ）。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.grey.50</code><div class="cell l"><span class="chip" style="background:#fafafa"></span><span class="val">#fafafa</span></div><div class="cell d"><span class="chip" style="background:#fafafa"></span><span class="val">#fafafa</span></div></div><div class="row"><code class="name">palette.grey.100</code><div class="cell l"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div><div class="cell d"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div></div><div class="row"><code class="name">palette.grey.200</code><div class="cell l"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div><div class="cell d"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div></div><div class="row"><code class="name">palette.grey.300</code><div class="cell l"><span class="chip" style="background:#e0e0e0"></span><span class="val">#e0e0e0</span></div><div class="cell d"><span class="chip" style="background:#e0e0e0"></span><span class="val">#e0e0e0</span></div></div><div class="row"><code class="name">palette.grey.400</code><div class="cell l"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div><div class="cell d"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div></div><div class="row"><code class="name">palette.grey.500</code><div class="cell l"><span class="chip" style="background:#9e9e9e"></span><span class="val">#9e9e9e</span></div><div class="cell d"><span class="chip" style="background:#9e9e9e"></span><span class="val">#9e9e9e</span></div></div><div class="row"><code class="name">palette.grey.600</code><div class="cell l"><span class="chip" style="background:#757575"></span><span class="val">#757575</span></div><div class="cell d"><span class="chip" style="background:#757575"></span><span class="val">#757575</span></div></div><div class="row"><code class="name">palette.grey.700</code><div class="cell l"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div><div class="cell d"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div></div><div class="row"><code class="name">palette.grey.800</code><div class="cell l"><span class="chip" style="background:#424242"></span><span class="val">#424242</span></div><div class="cell d"><span class="chip" style="background:#424242"></span><span class="val">#424242</span></div></div><div class="row"><code class="name">palette.grey.900</code><div class="cell l"><span class="chip" style="background:#212121"></span><span class="val">#212121</span></div><div class="cell d"><span class="chip" style="background:#212121"></span><span class="val">#212121</span></div></div><div class="row"><code class="name">palette.grey.A100</code><div class="cell l"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div><div class="cell d"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div></div><div class="row"><code class="name">palette.grey.A200</code><div class="cell l"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div><div class="cell d"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div></div><div class="row"><code class="name">palette.grey.A400</code><div class="cell l"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div><div class="cell d"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div></div><div class="row"><code class="name">palette.grey.A700</code><div class="cell l"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div><div class="cell d"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

`styled()`の中では`theme.vars.palette.grey[100]`のように読みます。1か所だけの調整では、`sx`に`bgcolor: 'grey.100'`や`color: 'grey.700'`のように書けます。

## どの段がどこに出るか

部品は、灰色を使うところで、ライトとダークで別の段を選びます。次の表は、v9.6.0の部品のソースで確かめた使われ方です。CSSテーマ変数を使うときは、同じ段が`palette.AppBar.defaultBg`のような部品ごとのキーに入ります。

| 部品のところ | ライト | ダーク |
| --- | --- | --- |
| `color="default"`のAppBarの地 | `grey.100` | `grey.900` |
| 画像を表示していないAvatarの地（文字やアイコンを入れたもの） | `grey.400` | `grey.600` |
| `variant="contained"`で`color="inherit"`のButtonの地 | `grey.300` | `grey.800` |
| 同じButtonにポインターを乗せたときの地 | `grey.A100` | `grey.700` |
| `color="default"`のFabの地 | `grey.300` | `grey.300` |
| 同じFabにポインターを乗せたときの地 | `grey.A100` | `grey.A100` |
| `variant="contained"`で`color="inherit"`のButtonGroupの区切りの線 | `grey.400` | `grey.400` |
| `variant="outlined"`のChipの枠 | `grey.400` | `grey.700` |
| `icon`を付けたChipのアイコン（アイコンの色を指定しないとき） | `grey.700` | `grey.300` |
| Breadcrumbsの省略の印（`maxItems`で畳んだところ）の地と文字 | `grey.100`と`grey.700` | `grey.700`と`grey.100` |
| 同じ印にポインターを乗せたときとフォーカスしたときの地 | `grey.200` | `grey.600` |
| StepConnectorの線とStepContentの左の線 | `grey.400` | `grey.600` |
| 選択していないSwitchのつまみ | `common.white` | `grey.300` |
| `disabled`のSwitchのつまみ | `grey.100` | `grey.600` |
| `disabled`のSlider | `grey.400` | `grey.400` |
| Sliderの値のラベルの地 | `grey.600` | `grey.600` |
| Tooltipの地（`0.92`の濃さ）と矢印（`0.9`の濃さ） | `grey.700` | `grey.700` |

`grey.50`、`grey.500`、`grey.A200`、`grey.A400`、`grey.A700`の5段は、v9.6.0の部品のソースでは使われていません。

次の見本は、表の部品を既定のテーマで描いたものです。

![見本「WhereItShows」の画面](/images/mui-complete-manual/book/key-palette-common-grey/WhereItShows.png =700x)

:::details WhereItShows.tsx（コード、78行）
```tsx:WhereItShows.tsx
import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Switch from '@mui/material/Switch';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

const STEPS = ['Draft', 'Review', 'Publish'];

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {/* color="default" のAppBarはgrey.100（ダークはgrey.900） */}
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar variant="dense">
          <Typography variant="subtitle1">Tasks</Typography>
        </Toolbar>
      </AppBar>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Fab size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Button variant="contained" color="inherit">
          Archive
        </Button>
        <Avatar />
        <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        <ButtonGroup variant="contained" aria-label="Sort">
          <Button>Name</Button>
          <Button>Date</Button>
        </ButtonGroup>
      </ControlRow>
      {/* maxItemsで畳むと、省略の印がgrey.100の地で出る */}
      <Breadcrumbs maxItems={2} aria-label="Location">
        <Link href="#home" underline="hover" color="inherit">
          Home
        </Link>
        <Link href="#projects" underline="hover" color="inherit">
          Projects
        </Link>
        <Link href="#docs" underline="hover" color="inherit">
          Docs
        </Link>
        <Typography color="textPrimary">Release notes</Typography>
      </Breadcrumbs>
      <Stepper activeStep={1} alternativeLabel>
        {STEPS.map((step) => (
          <Step key={step}>
            <StepLabel>{step}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Switch slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': 'Repeat weekly' } }} />
      </ControlRow>
      <Slider defaultValue={30} disabled aria-label="Progress (locked)" />
      {/* 値のラベルの地はgrey.600。見本は動かないので、いつも出す */}
      <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" sx={{ mt: 3 }} />
    </Stack>
  );
}
```
:::

## `palette.grey.50`

最も明るい灰色です。既定値は`#fafafa`です。部品では使われていません。

## `palette.grey.100`

既定値は`#f5f5f5`です。ライトの`color="default"`のAppBarの地、ライトのBreadcrumbsの省略の印の地、ダークの同じ印の文字、ライトの`disabled`のSwitchのつまみに使われます。

AppBarの文字の色は、CSSテーマ変数を使わないとき`palette.getContrastText(grey[100])`で決まります。この段を暗い色に変えると、文字は白になります。

## `palette.grey.200`

既定値は`#eeeeee`です。ライトのBreadcrumbsの省略の印に、ポインターを乗せたときとフォーカスしたときの地に使われます。押したときの地は、この色を`0.12`のぶん暗くした色です。

## `palette.grey.300`

既定値は`#e0e0e0`です。`color="default"`のFabの地、ライトの`variant="contained"`で`color="inherit"`のButtonの地、ダークの選択していないSwitchのつまみ、ダークのChipのアイコンに使われます。

`color="default"`のFabの文字は、CSSテーマ変数を使わないとき`palette.getContrastText(grey[300])`で決まり、使うときは`grey.900`です。

## `palette.grey.400`

既定値は`#bdbdbd`です。ライトの、画像を表示していないAvatarの地、ライトの`variant="outlined"`のChipの枠、`variant="contained"`で`color="inherit"`のButtonGroupの区切りの線（`primary`などの色を指定したときは、その色の`dark`）、`disabled`のSlider、ライトのStepConnectorとStepContentの線に使われます。

## `palette.grey.500`

既定値は`#9e9e9e`です。部品では使われていません。

## `palette.grey.600`

既定値は`#757575`です。Sliderの値のラベルの地、ダークの、画像を表示していないAvatarの地、ダークのStepConnectorとStepContentの線、ダークの`disabled`のSwitchのつまみ、ダークのBreadcrumbsの省略の印にポインターを乗せたときの地に使われます。

## `palette.grey.700`

既定値は`#616161`です。Tooltipの地と矢印に使われます。地はこの色を`0.92`、矢印は`0.9`の濃さにした色です。ほかに、ライトのChipのアイコン、ダークの`variant="outlined"`のChipの枠、ライトのBreadcrumbsの省略の印の文字、ダークの同じ印の地、ダークの`color="inherit"`のButton（`contained`）にポインターを乗せたときの地に使われます。

## `palette.grey.800`

既定値は`#424242`です。ダークの`variant="contained"`で`color="inherit"`のButtonの地に使われます。

## `palette.grey.900`

最も暗い灰色です。既定値は`#212121`です。ダークの`color="default"`のAppBarの地に使われます。CSSテーマ変数を使うときは、`color="default"`のFabの文字にも使われます。

## `palette.grey.A100`

既定値は`#f5f5f5`です。`color="default"`のFabと、ライトの`variant="contained"`で`color="inherit"`のButtonに、ポインターを乗せたときの地に使われます。

## `palette.grey.A200`

既定値は`#eeeeee`です。部品では使われていません。

## `palette.grey.A400`

既定値は`#bdbdbd`です。部品では使われていません。

## `palette.grey.A700`

既定値は`#616161`です。部品では使われていません。

## 変え方

`createTheme()`の`palette.grey`に、変えたい段だけを渡します。渡さなかった段は既定値のままです。`palette.common`も同じで、`black`と`white`を渡せます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    grey: {
      100: '#f1f3f6',
      300: '#d9dee5',
      400: '#b4bcc8',
      600: '#6b7584',
      700: '#4a5565',
      A100: '#e7eaef',
    },
  },
});
```

次の見本は、上のテーマで、同じ部品を描いたものです。AppBar、Fab、Avatar、Chipの枠、Breadcrumbsの印、Sliderのラベルの色が、渡した段に変わります。

![見本「CustomGrey」の画面](/images/mui-complete-manual/book/key-palette-common-grey/CustomGrey.png =700x)

:::details CustomGrey.tsx（コード、70行）
```tsx:CustomGrey.tsx
import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 部品が読む段だけを、青みのある灰色に置き換える
const theme = createTheme({
  palette: {
    grey: {
      100: '#f1f3f6',
      300: '#d9dee5',
      400: '#b4bcc8',
      600: '#6b7584',
      700: '#4a5565',
      A100: '#e7eaef',
    },
  },
});

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomGrey() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
        <AppBar position="static" color="default" elevation={0}>
          <Toolbar variant="dense">
            <Typography variant="subtitle1">Tasks</Typography>
          </Toolbar>
        </AppBar>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Fab size="small" aria-label="Add task">
            <AddIcon />
          </Fab>
          <Avatar />
          <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        </Stack>
        <Breadcrumbs maxItems={2} aria-label="Location">
          <Link href="#home" underline="hover" color="inherit">
            Home
          </Link>
          <Link href="#projects" underline="hover" color="inherit">
            Projects
          </Link>
          <Typography color="textPrimary">Release notes</Typography>
        </Breadcrumbs>
        <Box sx={{ pt: 3 }}>
          <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" />
        </Box>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

`palette.grey`はライトとダークで同じ値を使います。ダークの部品はダーク用の段（`grey.900`など）を読むので、ダークの見た目を変えるときは、表のダークの欄の段を変えます。CSSテーマ変数を使うときは、`colorSchemes`の下に配色ごとの`grey`を書くこともできます。

:::message
`common.black`と`common.white`は、名前のとおり黒と白として使われます。文字や地の色の基準を変えたいときは、`palette.text`と`palette.background`を変えます。
:::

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

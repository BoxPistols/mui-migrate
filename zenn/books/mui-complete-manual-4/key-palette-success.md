---
title: "テーマのキー：palette.success"
---

`palette.success`は、操作が終わったことや、うまくいったことを示す色です。Alertの`severity`の既定値が`success`なので、`severity`を指定しないAlertはこの色で描かれます。この章では、`palette.success`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.success.main` | `#2e7d32` | `#66bb6a` | `--mui-palette-success-main` |
| `palette.success.light` | `#4caf50` | `#81c784` | `--mui-palette-success-light` |
| `palette.success.dark` | `#1b5e20` | `#388e3c` | `--mui-palette-success-dark` |
| `palette.success.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-success-contrastText` |
| `palette.success.mainChannel` | `46 125 50` | `102 187 106` | `--mui-palette-success-mainChannel` |
| `palette.success.lightChannel` | `76 175 80` | `129 199 132` | `--mui-palette-success-lightChannel` |
| `palette.success.darkChannel` | `27 94 32` | `56 142 60` | `--mui-palette-success-darkChannel` |
| `palette.success.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-success-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.success.main</code><div class="cell l"><span class="chip" style="background:#2e7d32"></span><span class="val">#2e7d32</span></div><div class="cell d"><span class="chip" style="background:#66bb6a"></span><span class="val">#66bb6a</span></div></div><div class="row"><code class="name">palette.success.light</code><div class="cell l"><span class="chip" style="background:#4caf50"></span><span class="val">#4caf50</span></div><div class="cell d"><span class="chip" style="background:#81c784"></span><span class="val">#81c784</span></div></div><div class="row"><code class="name">palette.success.dark</code><div class="cell l"><span class="chip" style="background:#1b5e20"></span><span class="val">#1b5e20</span></div><div class="cell d"><span class="chip" style="background:#388e3c"></span><span class="val">#388e3c</span></div></div><div class="row"><code class="name">palette.success.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

`palette.success`を、propを指定しなくても使う部品はAlertだけです。`Alert.js`は`severity = 'success'`を既定値にしているので、`<Alert>`とだけ書くと、緑の色とチェックのアイコン（`SuccessOutlined`）で描かれます。ほかの部品では、`color="success"`を指定したときだけこの色になります。

![見本「WhereItShows」の画面](/images/mui-complete-manual/book/key-palette-success/WhereItShows.png =700x)

```tsx:WhereItShows.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* severityを指定しないAlertはsuccessになる */}
      <Alert>The task was marked as done.</Alert>
      <Alert variant="outlined">3 tasks were archived.</Alert>
      <Alert variant="filled">All tasks for today are done.</Alert>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="success">
          Complete
        </Button>
        <Button variant="outlined" color="success">
          Reopen
        </Button>
        <Chip label="Done" color="success" />
        <Switch defaultChecked color="success" slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
      </Stack>
      <LinearProgress variant="determinate" value={100} color="success" aria-label="Completed tasks" />
    </Stack>
  );
}
```

上の見本の3つのAlertには、どれも`severity`を書いていません。エラーや注意を出すつもりで`severity`を書き忘れると、緑の知らせとして表示されます。

`color`のpropで`success`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

## `palette.success.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#2e7d32`（`green[800]`）、ダークが`#66bb6a`（`green[400]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="success"`のButton、`color="success"`のChip、Badge、Fabの地の色
- `severity="success"`（既定）のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="success"`のAlertの地の色（ライトのとき）
- `color="success"`のSwitch、Checkbox、LinearProgress、CircularProgressの色

## `palette.success.light`

`main`より明るい色です。既定値は、ライトが`#4caf50`（`green[500]`）、ダークが`#81c784`（`green[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="success"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(30, 70, 32)`）、ダークでは60%明るくした色（`rgb(204, 232, 205)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(237, 247, 237)`）、ダークでは90%暗くした色（`rgb(12, 19, 13)`）です

## `palette.success.dark`

`main`より暗い色です。既定値は、ライトが`#1b5e20`（`green[900]`）、ダークが`#388e3c`（`green[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="success"`のButtonと、`color="success"`のFabに、ポインターを乗せたときの地
- `color="success"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="success"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

ダークの`filled`のAlertの文字の色は、CSSテーマ変数を使うかどうかで変わります。CSSテーマ変数を使うときは`dark`（`#388e3c`）から計算して`#fff`、使わないときは`main`（`#66bb6a`）から計算して`rgba(0, 0, 0, 0.87)`です。地はどちらも`#388e3c`です。

## `palette.success.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="success"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#2e7d32`と白の比は約5.1なので、`contrastThreshold: 4.5`にしても白のままです。ダークの`#66bb6a`と白の比は約2.4なので、黒の文字になります。

既定のライトの`main`は`green[800]`です。色の段の中央の`green[500]`（`#4caf50`）を`main`にすると、白との比が約2.8で`3`に届かず、`contrastText`は黒になります。

## 変え方

`createTheme()`の`palette.success`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

![見本「CustomSuccess」の画面](/images/mui-complete-manual/book/key-palette-success/CustomSuccess.png =700x)

:::details CustomSuccess.tsx（コード、60行）
```tsx:CustomSuccess.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// mainだけを渡す。light・dark・contrastTextはmainから計算される
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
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

// successの色を地にした見本。どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.body2.fontSize,
  color: (theme.vars ?? theme).palette.success.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.success[shade] },
  })),
}));

export default function CustomSuccess() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2} sx={{ maxWidth: 520 }}>
        <Alert>The task was marked as done.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="success">
            Complete
          </Button>
          <Button variant="outlined" color="success">
            Reopen
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <ShadeSwatch key={shade} shade={shade}>
              {shade}: {theme.palette.success[shade]}
            </ShadeSwatch>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

```ts
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});
```

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`green`を渡すと`main`は`#4caf50`になり、上のとおり`contrastText`は黒になります。

```ts
import { green } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    success: green, // mainはgreen[500]、contrastTextはrgba(0, 0, 0, 0.87)
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { success: { main: '#00796b' } } },
    dark: { palette: { success: { main: '#4db6ac' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.success.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`46 125 50`です。`rgba(var(--mui-palette-success-mainChannel) / 0.12)`のように書くと、完了したタスクの行に敷く薄い地の色になります。

### `palette.success.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`76 175 80`です。

### `palette.success.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`27 94 32`です。

### `palette.success.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.success`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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

---
title: "テーマのキー：palette.info"
---

`palette.info`は操作を急がせない補足の知らせに使う色です。主に`severity="info"`のAlertと、`color="info"`を指定した部品に出ます。この章では、`palette.info`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.info.main` | `#0288d1` | `#29b6f6` | `--mui-palette-info-main` |
| `palette.info.light` | `#03a9f4` | `#4fc3f7` | `--mui-palette-info-light` |
| `palette.info.dark` | `#01579b` | `#0288d1` | `--mui-palette-info-dark` |
| `palette.info.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-info-contrastText` |
| `palette.info.mainChannel` | `2 136 209` | `41 182 246` | `--mui-palette-info-mainChannel` |
| `palette.info.lightChannel` | `3 169 244` | `79 195 247` | `--mui-palette-info-lightChannel` |
| `palette.info.darkChannel` | `1 87 155` | `2 136 209` | `--mui-palette-info-darkChannel` |
| `palette.info.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-info-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.info.main</code><div class="cell l"><span class="chip" style="background:#0288d1"></span><span class="val">#0288d1</span></div><div class="cell d"><span class="chip" style="background:#29b6f6"></span><span class="val">#29b6f6</span></div></div><div class="row"><code class="name">palette.info.light</code><div class="cell l"><span class="chip" style="background:#03a9f4"></span><span class="val">#03a9f4</span></div><div class="cell d"><span class="chip" style="background:#4fc3f7"></span><span class="val">#4fc3f7</span></div></div><div class="row"><code class="name">palette.info.dark</code><div class="cell l"><span class="chip" style="background:#01579b"></span><span class="val">#01579b</span></div><div class="cell d"><span class="chip" style="background:#0288d1"></span><span class="val">#0288d1</span></div></div><div class="row"><code class="name">palette.info.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

v9.6.0の部品のソースには、`color`や`severity`のpropと関係なく`palette.info`を読む部品はありません。この色が出るのは、`severity="info"`（または`color="info"`）のAlertと、`color="info"`を指定した部品です。

![見本「WhereItShows」の画面](/images/mui-complete-manual/book/key-palette-info/WhereItShows.png =700x)

```tsx:WhereItShows.tsx
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="info" variant={variant}>
          Tasks are sorted by due date ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="info">
          Details
        </Button>
        <Button variant="outlined" color="info">
          Show history
        </Button>
        <Chip label="Read only" color="info" />
        <InfoOutlinedIcon color="info" />
        <CircularProgress color="info" size={28} aria-label="Syncing tasks" />
      </Stack>
    </Stack>
  );
}
```

`severity="info"`のAlertには、丸の中に「i」のアイコン（`InfoOutlined`）が付きます。

`color`のpropで`info`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

既定の`info`はライトで`#0288d1`、`primary`は`#1976d2`で、どちらも青です。同じ画面に`color="primary"`の部品と`severity="info"`のAlertを並べると、色で見分けにくいことがあります。Alertにはアイコンが付くので、アイコンを消さずに使うと見分けやすくなります。

## `palette.info.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#0288d1`（`lightBlue[700]`）、ダークが`#29b6f6`（`lightBlue[400]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="info"`のButton、`color="info"`のChip、Badge、Fabの地の色
- `severity="info"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="info"`のAlertの地の色（ライトのとき）
- `color="info"`のIcon、SvgIcon、CircularProgress、LinearProgressの色

## `palette.info.light`

`main`より明るい色です。既定値は、ライトが`#03a9f4`（`lightBlue[500]`）、ダークが`#4fc3f7`（`lightBlue[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="info"`のAlertでは、次の色が`light`から計算されます。アイコンは`main`、`filled`の地は`main`か`dark`なので、`light`を変えても変わりません。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(1, 67, 97)`）、ダークでは60%明るくした色（`rgb(184, 231, 251)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(229, 246, 253)`）、ダークでは90%暗くした色（`rgb(7, 19, 24)`）です

次の見本は、`light`だけを`main`と離れた緑がかった色にしたテーマです。`standard`の地と文字、`outlined`の枠と文字が`light`に合わせて変わり、アイコンと`filled`は`main`の青のままです。

![見本「LightInAlert」の画面](/images/mui-complete-manual/book/key-palette-info/LightInAlert.png =700x)

```tsx:LightInAlert.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// lightだけをmainと離れた色にして、Alertのどこがlightを読むかを見分ける
const theme = createTheme({
  palette: {
    info: { main: '#0288d1', light: '#26a69a' },
  },
});

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

// 入れ子のテーマの地の色と文字の色で描く面。このテーマにはvarsが無いので、テーマの値をそのまま読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function LightInAlert() {
  return (
    <ThemeProvider theme={theme}>
      <Surface sx={{ maxWidth: 520 }}>
        <Typography variant="body2" sx={{ mb: 1 }}>
          main: {theme.palette.info.main} / light: {theme.palette.info.light}
        </Typography>
        <Stack spacing={2}>
          {VARIANTS.map((variant) => (
            <Alert key={variant} severity="info" variant={variant}>
              Tasks are sorted by due date ({variant}).
            </Alert>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```

```ts
const theme = createTheme({
  palette: {
    info: { main: '#0288d1', light: '#26a69a' },
  },
});
```

## `palette.info.dark`

`main`より暗い色です。既定値は、ライトが`#01579b`（`lightBlue[900]`）、ダークが`#0288d1`（`lightBlue[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="info"`のButtonと、`color="info"`のFabに、ポインターを乗せたときの地
- `color="info"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="info"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

ダークの`filled`のAlertの文字の色は、CSSテーマ変数を使うかどうかで変わります。

| テーマ | 地 | 文字 |
| --- | --- | --- |
| `cssVariables: true` | `dark`（`#0288d1`） | `dark`から計算した`#fff` |
| CSSテーマ変数なし | `dark`（`#0288d1`） | `main`（`#29b6f6`）から計算した`rgba(0, 0, 0, 0.87)` |

CSSテーマ変数を使うときは、`createThemeWithVars.js`が`palette.getContrastText(palette.info.dark)`で文字の色を決めます。使わないときは、`Alert.js`が`palette.getContrastText(palette.info.main)`で決めます。地は同じ`#0288d1`です。

## `palette.info.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="info"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#0288d1`と白の比は約3.9、ダークの`#29b6f6`と白の比は約2.3です。

ライトの約3.9は、WCAG 2.1の通常の文字の基準（4.5）に届きません。`contrastThreshold: 4.5`にすると、ライトの`palette.info.contrastText`は`rgba(0, 0, 0, 0.87)`に変わります。`info`だけ変えたいときは、`contrastText`を直接渡すか、白との比が4.5以上になる暗い`main`を渡します。

```ts
import { lightBlue } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    info: { main: lightBlue[900] }, // #01579b。白との比は約7.4
  },
});
```

## 変え方

`createTheme()`の`palette.info`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

```ts
const theme = createTheme({
  palette: {
    info: { main: '#5c6bc0' },
  },
});
```

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`lightBlue`を渡すと`main`は`#03a9f4`になり、既定のライトの`#0288d1`（`lightBlue[700]`）より明るくなります。

```ts
import { lightBlue } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    info: lightBlue, // mainはlightBlue[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { info: { main: '#3949ab' } } },
    dark: { palette: { info: { main: '#9fa8da' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.info.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`2 136 209`です。`rgba(var(--mui-palette-info-mainChannel) / 0.12)`のように書くと、`main`を薄くした地の色になります。

### `palette.info.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`3 169 244`です。

### `palette.info.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`1 87 155`です。

### `palette.info.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.info`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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

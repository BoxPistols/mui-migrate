---
title: "テーマのキー：部品ごとの色（AlertからInputまで）"
---

CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）では、`palette`の下に、部品の名前のキー（`palette.Alert`、`palette.Chip`など）が作られます。中身はその部品だけが使う色です。部品はこの色をCSS変数（`--mui-palette-Alert-errorColor`など）として読むので、ライトとダークの切り替えはCSSだけで済みます。この章では、Alert、AppBar、Avatar、Button、Chip、FilledInput、Inputの色を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

どのキーも、`cssVariables`を有効にしたときだけ作られます。CSSテーマ変数を使わないテーマでは、部品は同じ色をスタイルの中でその場で計算します。

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.Alert.errorColor` | `rgb(95, 33, 32)` | `rgb(244, 199, 199)` | `--mui-palette-Alert-errorColor` |
| `palette.Alert.infoColor` | `rgb(1, 67, 97)` | `rgb(184, 231, 251)` | `--mui-palette-Alert-infoColor` |
| `palette.Alert.successColor` | `rgb(30, 70, 32)` | `rgb(204, 232, 205)` | `--mui-palette-Alert-successColor` |
| `palette.Alert.warningColor` | `rgb(102, 60, 0)` | `rgb(255, 226, 183)` | `--mui-palette-Alert-warningColor` |
| `palette.Alert.errorFilledBg` | `var(--mui-palette-error-main, #d32f2f)` | `var(--mui-palette-error-dark, #d32f2f)` | `--mui-palette-Alert-errorFilledBg` |
| `palette.Alert.infoFilledBg` | `var(--mui-palette-info-main, #0288d1)` | `var(--mui-palette-info-dark, #0288d1)` | `--mui-palette-Alert-infoFilledBg` |
| `palette.Alert.successFilledBg` | `var(--mui-palette-success-main, #2e7d32)` | `var(--mui-palette-success-dark, #388e3c)` | `--mui-palette-Alert-successFilledBg` |
| `palette.Alert.warningFilledBg` | `var(--mui-palette-warning-main, #ed6c02)` | `var(--mui-palette-warning-dark, #f57c00)` | `--mui-palette-Alert-warningFilledBg` |
| `palette.Alert.errorFilledColor` | `#fff` | `#fff` | `--mui-palette-Alert-errorFilledColor` |
| `palette.Alert.infoFilledColor` | `#fff` | `#fff` | `--mui-palette-Alert-infoFilledColor` |
| `palette.Alert.successFilledColor` | `#fff` | `#fff` | `--mui-palette-Alert-successFilledColor` |
| `palette.Alert.warningFilledColor` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-Alert-warningFilledColor` |
| `palette.Alert.errorStandardBg` | `rgb(253, 237, 237)` | `rgb(22, 11, 11)` | `--mui-palette-Alert-errorStandardBg` |
| `palette.Alert.infoStandardBg` | `rgb(229, 246, 253)` | `rgb(7, 19, 24)` | `--mui-palette-Alert-infoStandardBg` |
| `palette.Alert.successStandardBg` | `rgb(237, 247, 237)` | `rgb(12, 19, 13)` | `--mui-palette-Alert-successStandardBg` |
| `palette.Alert.warningStandardBg` | `rgb(255, 244, 229)` | `rgb(25, 18, 7)` | `--mui-palette-Alert-warningStandardBg` |
| `palette.Alert.errorIconColor` | `var(--mui-palette-error-main, #d32f2f)` | `var(--mui-palette-error-main, #f44336)` | `--mui-palette-Alert-errorIconColor` |
| `palette.Alert.infoIconColor` | `var(--mui-palette-info-main, #0288d1)` | `var(--mui-palette-info-main, #29b6f6)` | `--mui-palette-Alert-infoIconColor` |
| `palette.Alert.successIconColor` | `var(--mui-palette-success-main, #2e7d32)` | `var(--mui-palette-success-main, #66bb6a)` | `--mui-palette-Alert-successIconColor` |
| `palette.Alert.warningIconColor` | `var(--mui-palette-warning-main, #ed6c02)` | `var(--mui-palette-warning-main, #ffa726)` | `--mui-palette-Alert-warningIconColor` |
| `palette.AppBar.defaultBg` | `var(--mui-palette-grey-100, #f5f5f5)` | `var(--mui-palette-grey-900, #212121)` | `--mui-palette-AppBar-defaultBg` |
| `palette.Avatar.defaultBg` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-Avatar-defaultBg` |
| `palette.Button.inheritContainedBg` | `var(--mui-palette-grey-300, #e0e0e0)` | `var(--mui-palette-grey-800, #424242)` | `--mui-palette-Button-inheritContainedBg` |
| `palette.Button.inheritContainedHoverBg` | `var(--mui-palette-grey-A100, #f5f5f5)` | `var(--mui-palette-grey-700, #616161)` | `--mui-palette-Button-inheritContainedHoverBg` |
| `palette.Chip.defaultBorder` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-700, #616161)` | `--mui-palette-Chip-defaultBorder` |
| `palette.Chip.defaultAvatarColor` | `var(--mui-palette-common-black, #000)` | `var(--mui-palette-common-white, #fff)` | `--mui-palette-Chip-defaultAvatarColor` |
| `palette.Chip.defaultIconColor` | `var(--mui-palette-grey-700, #616161)` | `var(--mui-palette-grey-300, #e0e0e0)` | `--mui-palette-Chip-defaultIconColor` |
| `palette.FilledInput.bg` | `rgba(0, 0, 0, 0.06)` | `rgba(255, 255, 255, 0.09)` | `--mui-palette-FilledInput-bg` |
| `palette.FilledInput.hoverBg` | `rgba(0, 0, 0, 0.09)` | `rgba(255, 255, 255, 0.13)` | `--mui-palette-FilledInput-hoverBg` |
| `palette.FilledInput.disabledBg` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | `--mui-palette-FilledInput-disabledBg` |
| `palette.Input.autofillWebkitBoxShadow` | `none` | `0 0 0 100px #266798 inset` | `--mui-palette-Input-autofillWebkitBoxShadow` |

ダークの値は、`colorSchemes.dark.palette`の下の同じ名前のキーの値です。`var(--mui-palette-grey-100, #f5f5f5)`のような値は、ほかのテーマ変数を参照する書き方です。括弧の中の2つめは、その変数が無いときに使われる値です。

## 値の決まり方

部品ごとの色は、`createTheme()`の中で、配色（`light`と`dark`）ごとに1回だけ計算されます（`@mui/material/styles/createThemeWithVars.js`）。決まり方は3通りあります。

- ほかの色から計算する。Alertの文字と地は、`palette.<色>.light`を暗くしたり明るくしたりして作ります。このとき値は`rgb()`の文字になり、元の色とのつながりは残りません
- ほかのテーマ変数を参照する。AppBarやAvatarの地は`var(--mui-palette-grey-100, #f5f5f5)`のように、`palette.grey`の変数を参照します。参照先の変数を変えると、この色も変わります
- 決まった値を使う。FilledInputの地は、ライトが`rgba(0, 0, 0, 0.06)`のような固定の値です

どの決まり方でも、`createTheme()`にそのキーを渡すと、渡した値がそのまま使われ、計算はされません。

`palette.error`などの元の色を変えた場合、計算で作る色は、新しい色から計算し直されます。たとえば`palette.info.light`を変えると、`palette.Alert.infoColor`と`palette.Alert.infoStandardBg`が変わります。

## Alertの色

AlertのCSSは、`severity`（`success`、`info`、`warning`、`error`。既定値は`success`）と`variant`（`standard`、`outlined`、`filled`。既定値は`standard`）の組み合わせで、次のキーを読みます。

| variant | 文字 | 地 | アイコン | 枠 |
| --- | --- | --- | --- | --- |
| `standard` | `<色>Color` | `<色>StandardBg` | `<色>IconColor` | なし |
| `outlined` | `<色>Color` | なし（透明） | `<色>IconColor` | `palette.<色>.light`（部品ごとの色ではない） |
| `filled` | `<色>FilledColor` | `<色>FilledBg` | 文字と同じ | なし |

![見本「AlertTokens」の画面](/images/mui-complete-manual/book/key-palette-tokens-1/AlertTokens.png =700x)

```tsx:AlertTokens.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

const SEVERITIES = ['success', 'info', 'warning', 'error'] as const;

const MESSAGES = {
  success: 'All tasks for today are done.',
  info: 'Two tasks were moved to next week.',
  warning: 'Three tasks are due tomorrow.',
  error: 'The task could not be saved.',
};

export default function AlertTokens() {
  return (
    <Stack spacing={1.5} sx={{ width: '100%', maxWidth: 520 }}>
      {/* standard: 文字は<色>Color、地は<色>StandardBg、アイコンは<色>IconColor */}
      {SEVERITIES.map((severity) => (
        <Alert key={severity} severity={severity}>
          {MESSAGES[severity]}
        </Alert>
      ))}
      {/* outlined: 文字とアイコンはstandardと同じ。枠はpalette.<色>.light */}
      <Alert severity="warning" variant="outlined">
        Three tasks are due tomorrow (outlined).
      </Alert>
      {/* filled: 地は<色>FilledBg、文字とアイコンは<色>FilledColor */}
      <Alert severity="info" variant="filled">
        Two tasks were moved to next week (filled).
      </Alert>
      <Alert severity="warning" variant="filled">
        Three tasks are due tomorrow (filled).
      </Alert>
    </Stack>
  );
}
```

### `palette.Alert.errorColor`

`severity="error"`で、`variant`が`standard`か`outlined`のAlertの文字の色です。既定値は、ライトが`rgb(95, 33, 32)`、ダークが`rgb(244, 199, 199)`です。

ライトでは`palette.error.light`を`0.6`暗くした色、ダークでは`palette.error.light`を`0.6`明るくした色です。地の上で読める濃さにするため、ライトでは暗く、ダークでは明るくしています。

### `palette.Alert.infoColor`

`severity="info"`で、`variant`が`standard`か`outlined`のAlertの文字の色です。既定値は、ライトが`rgb(1, 67, 97)`、ダークが`rgb(184, 231, 251)`です。計算のしかたは`errorColor`と同じで、元の色は`palette.info.light`です。

### `palette.Alert.successColor`

`severity="success"`で、`variant`が`standard`か`outlined`のAlertの文字の色です。既定値は、ライトが`rgb(30, 70, 32)`、ダークが`rgb(204, 232, 205)`です。元の色は`palette.success.light`です。

### `palette.Alert.warningColor`

`severity="warning"`で、`variant`が`standard`か`outlined`のAlertの文字の色です。既定値は、ライトが`rgb(102, 60, 0)`、ダークが`rgb(255, 226, 183)`です。元の色は`palette.warning.light`です。

### `palette.Alert.errorFilledBg`

`severity="error"`、`variant="filled"`のAlertの地の色です。既定値は、ライトが`var(--mui-palette-error-main, #d32f2f)`、ダークが`var(--mui-palette-error-dark, #d32f2f)`です。

ライトでは`palette.error.main`、ダークでは`palette.error.dark`の変数を参照します。ダークで`dark`を使うのは、ダークの`main`は明るく、白い文字が読みにくくなるためです。

### `palette.Alert.infoFilledBg`

`severity="info"`、`variant="filled"`のAlertの地の色です。既定値は、ライトが`var(--mui-palette-info-main, #0288d1)`、ダークが`var(--mui-palette-info-dark, #0288d1)`です。

### `palette.Alert.successFilledBg`

`severity="success"`、`variant="filled"`のAlertの地の色です。既定値は、ライトが`var(--mui-palette-success-main, #2e7d32)`、ダークが`var(--mui-palette-success-dark, #388e3c)`です。

### `palette.Alert.warningFilledBg`

`severity="warning"`、`variant="filled"`のAlertの地の色です。既定値は、ライトが`var(--mui-palette-warning-main, #ed6c02)`、ダークが`var(--mui-palette-warning-dark, #f57c00)`です。

### `palette.Alert.errorFilledColor`

`severity="error"`、`variant="filled"`のAlertの文字とアイコンの色です。既定値は、ライトもダークも`#fff`です。

地の色（ライトは`palette.error.main`、ダークは`palette.error.dark`）に対して`palette.getContrastText()`で決めた色です。地とのコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。

### `palette.Alert.infoFilledColor`

`severity="info"`、`variant="filled"`のAlertの文字とアイコンの色です。既定値は、ライトもダークも`#fff`です。決め方は`errorFilledColor`と同じです。

### `palette.Alert.successFilledColor`

`severity="success"`、`variant="filled"`のAlertの文字とアイコンの色です。既定値は、ライトもダークも`#fff`です。

### `palette.Alert.warningFilledColor`

`severity="warning"`、`variant="filled"`のAlertの文字とアイコンの色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。ダークの地（`palette.warning.dark`の`#f57c00`）は明るく、白との比が足りないため、黒に近い色になります。

### `palette.Alert.errorStandardBg`

`severity="error"`、`variant="standard"`のAlertの地の色です。既定値は、ライトが`rgb(253, 237, 237)`、ダークが`rgb(22, 11, 11)`です。

ライトでは`palette.error.light`を`0.9`明るくした色、ダークでは`0.9`暗くした色です。

### `palette.Alert.infoStandardBg`

`severity="info"`、`variant="standard"`のAlertの地の色です。既定値は、ライトが`rgb(229, 246, 253)`、ダークが`rgb(7, 19, 24)`です。元の色は`palette.info.light`です。

### `palette.Alert.successStandardBg`

`severity="success"`、`variant="standard"`のAlertの地の色です。既定値は、ライトが`rgb(237, 247, 237)`、ダークが`rgb(12, 19, 13)`です。元の色は`palette.success.light`です。

### `palette.Alert.warningStandardBg`

`severity="warning"`、`variant="standard"`のAlertの地の色です。既定値は、ライトが`rgb(255, 244, 229)`、ダークが`rgb(25, 18, 7)`です。元の色は`palette.warning.light`です。

### `palette.Alert.errorIconColor`

`severity="error"`で、`variant`が`standard`か`outlined`のAlertのアイコンの色です。既定値は、ライトが`var(--mui-palette-error-main, #d32f2f)`、ダークが`var(--mui-palette-error-main, #f44336)`です。どちらも`palette.error.main`の変数を参照します。

### `palette.Alert.infoIconColor`

`severity="info"`で、`variant`が`standard`か`outlined`のAlertのアイコンの色です。既定値は、ライトが`var(--mui-palette-info-main, #0288d1)`、ダークが`var(--mui-palette-info-main, #29b6f6)`です。

### `palette.Alert.successIconColor`

`severity="success"`で、`variant`が`standard`か`outlined`のAlertのアイコンの色です。既定値は、ライトが`var(--mui-palette-success-main, #2e7d32)`、ダークが`var(--mui-palette-success-main, #66bb6a)`です。

### `palette.Alert.warningIconColor`

`severity="warning"`で、`variant`が`standard`か`outlined`のAlertのアイコンの色です。既定値は、ライトが`var(--mui-palette-warning-main, #ed6c02)`、ダークが`var(--mui-palette-warning-main, #ffa726)`です。

:::message
Alertは`palette`の中の、`light`を持つ色すべてについてスタイルを作ります。ただし部品ごとの色は`error`、`info`、`success`、`warning`の4つにしか作られません。`AlertPropsColorOverrides`の型を広げて、それ以外の色（`primary`や独自の色）をAlertの`color`に渡すと、CSSテーマ変数を使うテーマでは文字・地・アイコンの色が決まりません。使うときは、`colorSchemes`の`palette.Alert`に`primaryColor`のようなキーを自分で足します（型は`PaletteAlert`を広げます）。
:::

## そのほかの部品の色

次の見本は、AppBar（`color="default"`）、文字のAvatar、`color="inherit"`のButton、`variant="outlined"`のChip、`variant="filled"`のTextFieldです。

`palette.FilledInput`の色を読むのは`variant="filled"`の入力欄だけなので、この章の見本では入力欄を`filled`で、ラベルを付けずに描いています（`hiddenLabel`で、ラベルのぶんの上の余白を詰めています）。`filled`と`standard`は、この本の勧める形（ラベルを枠の外の上に置いた`outlined`。「MUIリセット：入力欄のラベルを枠の外に置く」）ではなく、キーの説明のために描いたものです。

![見本「DefaultColors」の画面](/images/mui-complete-manual/book/key-palette-tokens-1/DefaultColors.png =700x)

:::details DefaultColors.tsx（コード、53行）
```tsx:DefaultColors.tsx
import FlagIcon from '@mui/icons-material/Flag';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export default function DefaultColors() {
  return (
    <Stack spacing={2.5} sx={{ width: '100%', maxWidth: 560 }}>
      {/* AppBar.defaultBg。ダークではenableColorOnDarkを付けたときに出る */}
      <AppBar position="static" color="default" enableColorOnDark>
        <Toolbar variant="dense">
          <Typography variant="subtitle1" component="div">
            Tasks
          </Typography>
        </Toolbar>
      </AppBar>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        {/* 画像の無いAvatarの地がAvatar.defaultBg */}
        <Avatar>AK</Avatar>
        <Avatar>MT</Avatar>
        {/* color="inherit"のcontainedの地がButton.inheritContainedBg */}
        <Button variant="contained" color="inherit">
          Archive
        </Button>
        {/* 枠がChip.defaultBorder、アイコンがChip.defaultIconColor、Avatarの文字がChip.defaultAvatarColor */}
        <Chip variant="outlined" icon={<FlagIcon />} label="Priority" />
        <Chip variant="outlined" avatar={<Avatar>R</Avatar>} label="Review" />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {/* FilledInput.bgとFilledInput.disabledBg。この色を読むのはfilledだけなので、この2つだけfilledで描く */}
        {/* ラベルは付けず、hiddenLabelでラベルのぶんの上の余白を詰める */}
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Write release notes"
          slotProps={{ htmlInput: { 'aria-label': 'Task name' } }}
        />
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Unassigned"
          disabled
          slotProps={{ htmlInput: { 'aria-label': 'Owner' } }}
        />
      </Stack>
    </Stack>
  );
}
```
:::

## `palette.AppBar.defaultBg`

`color="default"`のAppBarの地の色です。既定値は、ライトが`var(--mui-palette-grey-100, #f5f5f5)`、ダークが`var(--mui-palette-grey-900, #212121)`です。文字の色は`palette.text.primary`です。

AppBarはこの色をCSS変数`--AppBar-background`に入れ、地はその変数で描きます。ダークでは注意がいります。AppBarの`enableColorOnDark`が`false`（既定値）のとき、ダークの地は`--mui-palette-AppBar-darkBg`（`palette.background.paper`）が優先され、`defaultBg`は使われません。ダークで`defaultBg`を出すには、`enableColorOnDark`を付けます。`darkBg`と`darkColor`は、「テーマのキー：colorSchemes・opacity・overlays」の章で説明します。

## `palette.Avatar.defaultBg`

画像を表示していないAvatar（文字やアイコンを入れたもの。`src`の画像が読めなかったときも含む）の地の色です。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。文字の色は`palette.background.default`です。

## `palette.Button.inheritContainedBg`

`color="inherit"`、`variant="contained"`のButtonの地の色です。既定値は、ライトが`var(--mui-palette-grey-300, #e0e0e0)`、ダークが`var(--mui-palette-grey-800, #424242)`です。文字の色は親の要素から受け継ぎます。

## `palette.Button.inheritContainedHoverBg`

`color="inherit"`、`variant="contained"`のButtonに、ポインターを乗せたときの地の色です。既定値は、ライトが`var(--mui-palette-grey-A100, #f5f5f5)`、ダークが`var(--mui-palette-grey-700, #616161)`です。ポインターを乗せられる環境（`@media (hover: hover)`）だけで使われます。

## `palette.Chip.defaultBorder`

`variant="outlined"`のChipの枠の色です。`color`を指定していない（`color="default"`の）Chipに出ます。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-700, #616161)`です。`color="primary"`などを指定したChipの枠は、その色から作られます。

## `palette.Chip.defaultAvatarColor`

Chipの`avatar`に置いたAvatarの文字の色です。既定値は、ライトが`var(--mui-palette-common-black, #000)`、ダークが`var(--mui-palette-common-white, #fff)`です。`color="primary"`と`color="secondary"`のChipでは、その色の`contrastText`で上書きされます。

## `palette.Chip.defaultIconColor`

Chipの`icon`に置いたアイコンの色です。アイコン自身に`color`のpropが無く、Chipも`color="default"`のときに使われます。既定値は、ライトが`var(--mui-palette-grey-700, #616161)`、ダークが`var(--mui-palette-grey-300, #e0e0e0)`です。

## `palette.FilledInput.bg`

`variant="filled"`の入力欄（FilledInput）の地の色です。フォーカスしているときも、この色です。既定値は、ライトが`rgba(0, 0, 0, 0.06)`、ダークが`rgba(255, 255, 255, 0.09)`です。

## `palette.FilledInput.hoverBg`

FilledInputにポインターを乗せたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.09)`、ダークが`rgba(255, 255, 255, 0.13)`です。タッチの環境（`@media (hover: none)`）では、`bg`の色に戻ります。

## `palette.FilledInput.disabledBg`

無効にした（`disabled`の）FilledInputの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

## `palette.Input.autofillWebkitBoxShadow`

ブラウザーが入力欄を自動で埋めたとき（`:-webkit-autofill`）に、入力欄に付ける影です。既定値は、ライトが`none`、ダークが`0 0 0 100px #266798 inset`です。

ブラウザーは自動で埋めた欄に独自の地の色を付けます。ダークでは、内側に大きい影を描いてその色を覆い、青い地にします。あわせて、ダークでは文字とカーソルの色を`#fff`にします。この影を読むのは、FilledInput（`variant="filled"`）とOutlinedInput（`variant="outlined"`）です。名前に`Input`とありますが、下線だけの`variant="standard"`の欄（Input）は、この影を使いません。

## 変え方

部品ごとの色は、`createTheme()`の`colorSchemes`の下に、配色ごとに渡します。渡したキーだけが置き換わり、ほかのキーは計算されます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        Alert: { infoStandardBg: '#ede7f6', infoColor: '#311b92' },
        Chip: { defaultBorder: '#5e35b1' },
        FilledInput: { bg: 'rgba(94, 53, 177, 0.08)' },
      },
    },
    dark: {
      palette: {
        Alert: { infoStandardBg: '#1f1633', infoColor: '#d1c4e9' },
        Chip: { defaultBorder: '#b39ddb' },
        FilledInput: { bg: 'rgba(179, 157, 219, 0.12)' },
      },
    },
  },
});
```

`createTheme({ cssVariables: true, palette: { Alert: { … } } })`のように`palette`の直下に書いても、実行時は同じ結果になります。ただしv9.6.0の型では、`palette`に渡す値（`PaletteOptions`）に`Alert`などのキーが無く、型の検査で止まります。型を通すには`colorSchemes`の下に書きます。

画面の一部だけ色を変えたいときは、テーマを作り直さずに、CSS変数を上書きできます。部品のスタイルは`var(--mui-palette-Alert-infoStandardBg)`のように変数を参照しているので、囲んだ要素で変数に値を入れると、その中の部品だけが変わります。

![見本「OverrideTokens」の画面](/images/mui-complete-manual/book/key-palette-tokens-1/OverrideTokens.png =700x)

:::details OverrideTokens.tsx（コード、63行）
```tsx:OverrideTokens.tsx
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 240;

// 既定の側と上書きした側を、同じ幅で左右に並べる
const Column = styled(Stack)({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
});

// 部品ごとの色はCSS変数なので、囲んだ要素で変数を上書きすると中の部品だけが変わる。
// 上書きする値そのものを見せるので、色はテーマの値にせずここに書く
const OverriddenTokens = styled(Column)(({ theme }) => ({
  '--mui-palette-Alert-infoStandardBg': '#ede7f6',
  '--mui-palette-Alert-infoColor': '#311b92',
  '--mui-palette-Alert-infoIconColor': '#5e35b1',
  '--mui-palette-Chip-defaultBorder': '#5e35b1',
  '--mui-palette-FilledInput-bg': 'rgba(94, 53, 177, 0.08)',
  ...theme.applyStyles('dark', {
    '--mui-palette-Alert-infoStandardBg': '#1f1633',
    '--mui-palette-Alert-infoColor': '#d1c4e9',
    '--mui-palette-Alert-infoIconColor': '#b39ddb',
    '--mui-palette-Chip-defaultBorder': '#b39ddb',
    '--mui-palette-FilledInput-bg': 'rgba(179, 157, 219, 0.12)',
  }),
}));

// 縦に並べると幅いっぱいに伸びるので、Chipだけ中身の幅に戻す
const SampleChip = styled(Chip)({
  alignSelf: 'flex-start',
});

export default function OverrideTokens() {
  return (
    <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Column spacing={1.5}>
        <Alert severity="info">Default info alert.</Alert>
        <SampleChip variant="outlined" label="Default chip" />
        {/* FilledInput.bgを読むのはfilledだけなので、この欄だけfilledで描く。ラベルは付けない */}
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Default field"
          slotProps={{ htmlInput: { 'aria-label': 'Task name' } }}
        />
      </Column>
      <OverriddenTokens spacing={1.5}>
        <Alert severity="info">Overridden info alert.</Alert>
        <SampleChip variant="outlined" label="Overridden chip" />
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Overridden field"
          slotProps={{ htmlInput: { 'aria-label': 'Task name' } }}
        />
      </OverriddenTokens>
    </Stack>
  );
}
```
:::

:::message
入れ子の`ThemeProvider`に、外と同じ接頭辞（`cssVarPrefix`）のCSSテーマ変数のテーマを渡すと、中の`ThemeProvider`はCSS変数を書き出しません（`@mui/system/cssVars/createCssVarsProvider.js`）。そのため、中のテーマで部品ごとの色を変えても画面に出ません。画面の一部だけ変えるときは、上のようにCSS変数を上書きするか、接頭辞を変えたテーマを使います。
:::

## 型

部品ごとの色の型は、部品ごとに`PaletteAlert`、`PaletteAppBar`のように分かれています。`createTheme()`の`colorSchemes`に渡すときは、どのキーも省けます（`Partial<PaletteAlert>`）。

```ts
interface PaletteAlert {
  errorColor: string;
  infoColor: string;
  successColor: string;
  warningColor: string;
  errorFilledBg: string;
  infoFilledBg: string;
  successFilledBg: string;
  warningFilledBg: string;
  errorFilledColor: string;
  infoFilledColor: string;
  successFilledColor: string;
  warningFilledColor: string;
  errorStandardBg: string;
  infoStandardBg: string;
  successStandardBg: string;
  warningStandardBg: string;
  errorIconColor: string;
  infoIconColor: string;
  successIconColor: string;
  warningIconColor: string;
}

interface PaletteAppBar {
  defaultBg: string;
  darkBg: string;
  darkColor: string;
}

interface PaletteAvatar {
  defaultBg: string;
}

interface PaletteButton {
  inheritContainedBg: string;
  inheritContainedHoverBg: string;
}

interface PaletteChip {
  defaultBorder: string;
  defaultAvatarColor: string;
  defaultIconColor: string;
}

interface PaletteFilledInput {
  bg: string;
  hoverBg: string;
  disabledBg: string;
}

interface PaletteInput {
  autofillWebkitBoxShadow: string;
}
```

`theme.palette.Alert`を型のうえで読むには、`CssThemeVariables`を広げて、CSSテーマ変数を使うことを宣言します。

```ts
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}
```

---
title: "テーマのキー：部品ごとの色（AlertからInputまで）（1/2）"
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

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x4">All tasks for today are done.</div></div><div class="x5" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x4">Two tasks were moved to next week.</div></div><div class="x6" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4">Three tasks are due tomorrow.</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x4">The task could not be saved.</div></div><div class="x8" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4">Three tasks are due tomorrow (outlined).</div></div><div class="x9" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x4">Two tasks were moved to next week (filled).</div></div><div class="xa" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4">Three tasks are due tomorrow (filled).</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-warning-light:#ff9800;--mui-palette-warning-dark:#e65100;--mui-palette-info-main:#0288d1;--mui-palette-info-dark:#01579b;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-errorColor:rgb(95,33,32);--mui-palette-Alert-infoColor:rgb(1,67,97);--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-infoFilledBg:var(--mui-palette-info-main,#0288d1);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-main,#ed6c02);--mui-palette-Alert-infoFilledColor:#fff;--mui-palette-Alert-warningFilledColor:#fff;--mui-palette-Alert-errorStandardBg:rgb(253,237,237);--mui-palette-Alert-infoStandardBg:rgb(229,246,253);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-warningStandardBg:rgb(255,244,229);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#d32f2f);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#0288d1);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-warning-light:#ffb74d;--mui-palette-warning-dark:#f57c00;--mui-palette-info-main:#29b6f6;--mui-palette-info-dark:#0288d1;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-errorColor:rgb(244,199,199);--mui-palette-Alert-infoColor:rgb(184,231,251);--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-infoFilledBg:var(--mui-palette-info-dark,#0288d1);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-dark,#f57c00);--mui-palette-Alert-infoFilledColor:#fff;--mui-palette-Alert-warningFilledColor:rgba(0,0,0,0.87);--mui-palette-Alert-errorStandardBg:rgb(22,11,11);--mui-palette-Alert-infoStandardBg:rgb(7,19,24);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-warningStandardBg:rgb(25,18,7);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#f44336);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#29b6f6);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%;max-width:520px}.x1,.x5,.x6,.x8,.x7,.x9,.xa{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x1{color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x5{color:var(--mui-palette-Alert-infoColor);background-color:var(--mui-palette-Alert-infoStandardBg)}.x6,.x8{color:var(--mui-palette-Alert-warningColor)}.x6{background-color:var(--mui-palette-Alert-warningStandardBg)}.x8{border:1px solid var(--mui-palette-warning-light)}.x7{color:var(--mui-palette-Alert-errorColor);background-color:var(--mui-palette-Alert-errorStandardBg)}.x9,.xa{font-weight:500}.x9{color:var(--mui-palette-Alert-infoFilledColor);background-color:var(--mui-palette-Alert-infoFilledBg)}.xa{color:var(--mui-palette-Alert-warningFilledColor);background-color:var(--mui-palette-Alert-warningFilledBg)}.x2{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x4{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.x1 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.x5 .MuiAlert-icon{color:var(--mui-palette-Alert-infoIconColor)}.x6 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}.x8 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x2"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x3"><div class="x4">Tasks</div></div></header><div class="x5"><div class="x6">AK</div><div class="x6">MT</div><span class="x1" role="button" style="text-align: center;">Archive</span><div class="x7"><svg class="MuiChip-icon x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z"></path></svg><span class="x9">Priority</span></div><div class="x7"><div class="MuiChip-avatar x6">R</div><span class="x9">Review</span></div></div><div class="xa"><div class="xb"><label class="xc" data-shrink="true" for="_r_2_" id="_r_2_-label">Task name</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_2_" class="xe" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write release notes</span></div></div><div class="xb"><label class="Mui-disabled xc" data-shrink="true" for="_r_3_" id="_r_3_-label">Owner</label><div class="Mui-disabled MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_3_" class="Mui-disabled xe" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Unassigned</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-800:#424242;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-AppBar-defaultBg:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Button-inheritContainedBg:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black,#000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700,#616161);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-FilledInput-disabledBg:rgba(0,0,0,0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-800:#424242;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-AppBar-defaultBg:var(--mui-palette-grey-900,#212121);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);--mui-palette-Button-inheritContainedBg:var(--mui-palette-grey-800,#424242);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white,#fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-FilledInput-disabledBg:rgba(255,255,255,0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-AppBar-defaultBg);--AppBar-color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1{--variant-containedBg:var(--mui-palette-Button-inheritContainedBg);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.xa,.x5{display:flex}.x2{flex-direction:column;width:100%;max-width:560px}.xa,.x5{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x5{align-items:center}.x3,.x6{position:relative;display:flex;align-items:center}.x3{padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:48px}.x6{justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.75;letter-spacing:0.00938em}.x7{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x9{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.xb{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xc{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xe{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}:where([data-theme="dark"]) .x0{--AppBar-background:var(--mui-palette-AppBar-defaultBg);--AppBar-color:var(--mui-palette-text-primary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2.5 * var(--mui-spacing))}@media (min-width:600px){.x3{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (forced-colors: active){.x6{box-sizing:border-box;border:1px solid ButtonBorder}}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x7.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x7 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.x7 .MuiChip-icon{margin-left:5px;margin-right:-6px}.x7 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.x7 .MuiChip-avatar{margin-left:4px}.x7 .MuiChip-icon{margin-left:4px}.xc.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.xd::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xd::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xd.Mui-disabled:before{border-bottom-style:dotted}.xd::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xe::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xe:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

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
        {/* FilledInput.bgとFilledInput.disabledBg */}
        <TextField variant="filled" label="Task name" defaultValue="Write release notes" />
        <TextField variant="filled" label="Owner" defaultValue="Unassigned" disabled />
      </Stack>
    </Stack>
  );
}
```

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

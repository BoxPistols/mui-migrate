---
title: "テーマのキー：全キーの索引"
---

Material UI v9.6.0の既定のテーマ（CSSテーマ変数を有効にし、ライトとダークの配色を持たせたもの）のキーを、末端まで並べた索引です。キーは912個あります。右の列から、そのキーを説明している章へ移れます。

このうち509個は、ほかのキーの写しです。`colorSchemes.light.*`と`colorSchemes.dark.*`は配色ごとの値、`vars.*`は同じキーをCSS変数の参照にしたもので、「テーマのキー：colorSchemes・opacity・overlays」と「テーマのキー：CSSテーマ変数の設定と関数」の章で説明しています。下の表には、写しでない403個を載せています。

既定値の列は、ライトの値です。ダークで値が変わるキーは、かっこの中にダークの値を書いています。長い値は途中までにしています。

## palette（156個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.mode` | `light`（ダーク: `dark`） | paletteの設定と関数 |
| `palette.common.black` | `#000` | palette.commonとpalette.grey |
| `palette.common.white` | `#fff` | palette.commonとpalette.grey |
| `palette.primary.main` | `#1976d2`（ダーク: `#90caf9`） | palette.primary |
| `palette.primary.light` | `#42a5f5`（ダーク: `#e3f2fd`） | palette.primary |
| `palette.primary.dark` | `#1565c0`（ダーク: `#42a5f5`） | palette.primary |
| `palette.primary.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | palette.primary |
| `palette.secondary.main` | `#9c27b0`（ダーク: `#ce93d8`） | palette.secondary |
| `palette.secondary.light` | `#ba68c8`（ダーク: `#f3e5f5`） | palette.secondary |
| `palette.secondary.dark` | `#7b1fa2`（ダーク: `#ab47bc`） | palette.secondary |
| `palette.secondary.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | palette.secondary |
| `palette.error.main` | `#d32f2f`（ダーク: `#f44336`） | palette.error |
| `palette.error.light` | `#ef5350`（ダーク: `#e57373`） | palette.error |
| `palette.error.dark` | `#c62828`（ダーク: `#d32f2f`） | palette.error |
| `palette.error.contrastText` | `#fff` | palette.error |
| `palette.warning.main` | `#ed6c02`（ダーク: `#ffa726`） | palette.warning |
| `palette.warning.light` | `#ff9800`（ダーク: `#ffb74d`） | palette.warning |
| `palette.warning.dark` | `#e65100`（ダーク: `#f57c00`） | palette.warning |
| `palette.warning.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | palette.warning |
| `palette.info.main` | `#0288d1`（ダーク: `#29b6f6`） | palette.info |
| `palette.info.light` | `#03a9f4`（ダーク: `#4fc3f7`） | palette.info |
| `palette.info.dark` | `#01579b`（ダーク: `#0288d1`） | palette.info |
| `palette.info.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | palette.info |
| `palette.success.main` | `#2e7d32`（ダーク: `#66bb6a`） | palette.success |
| `palette.success.light` | `#4caf50`（ダーク: `#81c784`） | palette.success |
| `palette.success.dark` | `#1b5e20`（ダーク: `#388e3c`） | palette.success |
| `palette.success.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | palette.success |
| `palette.grey.50` | `#fafafa` | palette.commonとpalette.grey |
| `palette.grey.100` | `#f5f5f5` | palette.commonとpalette.grey |
| `palette.grey.200` | `#eeeeee` | palette.commonとpalette.grey |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.grey.300` | `#e0e0e0` | palette.commonとpalette.grey |
| `palette.grey.400` | `#bdbdbd` | palette.commonとpalette.grey |
| `palette.grey.500` | `#9e9e9e` | palette.commonとpalette.grey |
| `palette.grey.600` | `#757575` | palette.commonとpalette.grey |
| `palette.grey.700` | `#616161` | palette.commonとpalette.grey |
| `palette.grey.800` | `#424242` | palette.commonとpalette.grey |
| `palette.grey.900` | `#212121` | palette.commonとpalette.grey |
| `palette.grey.A100` | `#f5f5f5` | palette.commonとpalette.grey |
| `palette.grey.A200` | `#eeeeee` | palette.commonとpalette.grey |
| `palette.grey.A400` | `#bdbdbd` | palette.commonとpalette.grey |
| `palette.grey.A700` | `#616161` | palette.commonとpalette.grey |
| `palette.contrastThreshold` | `3` | paletteの設定と関数 |
| `palette.getContrastText` | （関数） | paletteの設定と関数 |
| `palette.augmentColor` | （関数） | paletteの設定と関数 |
| `palette.tonalOffset` | `0.2` | paletteの設定と関数 |
| `palette.text.primary` | `rgba(0, 0, 0, 0.87)`（ダーク: `#fff`） | palette.text |
| `palette.text.secondary` | `rgba(0, 0, 0, 0.6)`（ダーク: `rgba(255, 255, 255, 0.7)`） | palette.text |
| `palette.text.disabled` | `rgba(0, 0, 0, 0.38)`（ダーク: `rgba(255, 255, 255, 0.5)`） | palette.text |
| `palette.divider` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | palette.backgroundとpalette.divider |
| `palette.background.paper` | `#fff`（ダーク: `#121212`） | palette.backgroundとpalette.divider |
| `palette.background.default` | `#fff`（ダーク: `#121212`） | palette.backgroundとpalette.divider |
| `palette.action.active` | `rgba(0, 0, 0, 0.54)`（ダーク: `#fff`） | palette.action |
| `palette.action.hover` | `rgba(0, 0, 0, 0.04)`（ダーク: `rgba(255, 255, 255, 0.08)`） | palette.action |
| `palette.action.hoverOpacity` | `0.04`（ダーク: `0.08`） | palette.action |
| `palette.action.selected` | `rgba(0, 0, 0, 0.08)`（ダーク: `rgba(255, 255, 255, 0.16)`） | palette.action |
| `palette.action.selectedOpacity` | `0.08`（ダーク: `0.16`） | palette.action |
| `palette.action.disabled` | `rgba(0, 0, 0, 0.26)`（ダーク: `rgba(255, 255, 255, 0.3)`） | palette.action |
| `palette.action.disabledBackground` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | palette.action |
| `palette.action.disabledOpacity` | `0.38` | palette.action |
| `palette.action.focus` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | palette.action |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.action.focusOpacity` | `0.12` | palette.action |
| `palette.action.activatedOpacity` | `0.12`（ダーク: `0.24`） | palette.action |
| `palette.common.background` | `#fff`（ダーク: `#000`） | palette.commonとpalette.grey |
| `palette.common.onBackground` | `#000`（ダーク: `#fff`） | palette.commonとpalette.grey |
| `palette.common.backgroundChannel` | `255 255 255`（ダーク: `0 0 0`） | palette.commonとpalette.grey |
| `palette.common.onBackgroundChannel` | `0 0 0`（ダーク: `255 255 255`） | palette.commonとpalette.grey |
| `palette.primary.mainChannel` | `25 118 210`（ダーク: `144 202 249`） | palette.primary |
| `palette.primary.lightChannel` | `66 165 245`（ダーク: `227 242 253`） | palette.primary |
| `palette.primary.darkChannel` | `21 101 192`（ダーク: `66 165 245`） | palette.primary |
| `palette.primary.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | palette.primary |
| `palette.secondary.mainChannel` | `156 39 176`（ダーク: `206 147 216`） | palette.secondary |
| `palette.secondary.lightChannel` | `186 104 200`（ダーク: `243 229 245`） | palette.secondary |
| `palette.secondary.darkChannel` | `123 31 162`（ダーク: `171 71 188`） | palette.secondary |
| `palette.secondary.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | palette.secondary |
| `palette.error.mainChannel` | `211 47 47`（ダーク: `244 67 54`） | palette.error |
| `palette.error.lightChannel` | `239 83 80`（ダーク: `229 115 115`） | palette.error |
| `palette.error.darkChannel` | `198 40 40`（ダーク: `211 47 47`） | palette.error |
| `palette.error.contrastTextChannel` | `255 255 255` | palette.error |
| `palette.warning.mainChannel` | `237 108 2`（ダーク: `255 167 38`） | palette.warning |
| `palette.warning.lightChannel` | `255 152 0`（ダーク: `255 183 77`） | palette.warning |
| `palette.warning.darkChannel` | `230 81 0`（ダーク: `245 124 0`） | palette.warning |
| `palette.warning.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | palette.warning |
| `palette.info.mainChannel` | `2 136 209`（ダーク: `41 182 246`） | palette.info |
| `palette.info.lightChannel` | `3 169 244`（ダーク: `79 195 247`） | palette.info |
| `palette.info.darkChannel` | `1 87 155`（ダーク: `2 136 209`） | palette.info |
| `palette.info.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | palette.info |
| `palette.success.mainChannel` | `46 125 50`（ダーク: `102 187 106`） | palette.success |
| `palette.success.lightChannel` | `76 175 80`（ダーク: `129 199 132`） | palette.success |
| `palette.success.darkChannel` | `27 94 32`（ダーク: `56 142 60`） | palette.success |
| `palette.success.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | palette.success |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.text.primaryChannel` | `0 0 0`（ダーク: `255 255 255`） | palette.text |
| `palette.text.secondaryChannel` | `0 0 0`（ダーク: `255 255 255`） | palette.text |
| `palette.background.defaultChannel` | `255 255 255`（ダーク: `18 18 18`） | palette.backgroundとpalette.divider |
| `palette.background.paperChannel` | `255 255 255`（ダーク: `18 18 18`） | palette.backgroundとpalette.divider |
| `palette.action.activeChannel` | `0 0 0`（ダーク: `255 255 255`） | palette.action |
| `palette.action.selectedChannel` | `0 0 0`（ダーク: `255 255 255`） | palette.action |
| `palette.Alert.errorColor` | `rgb(95, 33, 32)`（ダーク: `rgb(244, 199, 199)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.infoColor` | `rgb(1, 67, 97)`（ダーク: `rgb(184, 231, 251)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.successColor` | `rgb(30, 70, 32)`（ダーク: `rgb(204, 232, 205)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.warningColor` | `rgb(102, 60, 0)`（ダーク: `rgb(255, 226, 183)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.errorFilledBg` | `var(--mui-palette-error-main, #d32f2f)`（ダーク: `var(--mui-palette-error-dark, #d32f2f)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.infoFilledBg` | `var(--mui-palette-info-main, #0288d1)`（ダーク: `var(--mui-palette-info-dark, #0288d1)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.successFilledBg` | `var(--mui-palette-success-main, #2e7d32)`（ダーク: `var(--mui-palette-success-dark, #388e3c)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.warningFilledBg` | `var(--mui-palette-warning-main, #ed6c02)`（ダーク: `var(--mui-palette-warning-dark, #f57c00)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.errorFilledColor` | `#fff` | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.infoFilledColor` | `#fff` | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.successFilledColor` | `#fff` | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.warningFilledColor` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.errorStandardBg` | `rgb(253, 237, 237)`（ダーク: `rgb(22, 11, 11)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.infoStandardBg` | `rgb(229, 246, 253)`（ダーク: `rgb(7, 19, 24)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.successStandardBg` | `rgb(237, 247, 237)`（ダーク: `rgb(12, 19, 13)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.warningStandardBg` | `rgb(255, 244, 229)`（ダーク: `rgb(25, 18, 7)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.errorIconColor` | `var(--mui-palette-error-main, #d32f2f)`（ダーク: `var(--mui-palette-error-main, #f44336)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.infoIconColor` | `var(--mui-palette-info-main, #0288d1)`（ダーク: `var(--mui-palette-info-main, #29b6f6)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.successIconColor` | `var(--mui-palette-success-main, #2e7d32)`（ダーク: `var(--mui-palette-success-main, #66bb6a)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Alert.warningIconColor` | `var(--mui-palette-warning-main, #ed6c02)`（ダーク: `var(--mui-palette-warning-main, #ffa726)`） | 部品ごとの色（AlertからInputまで） |
| `palette.AppBar.defaultBg` | `var(--mui-palette-grey-100, #f5f5f5)`（ダーク: `var(--mui-palette-grey-900, #212121)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Avatar.defaultBg` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Button.inheritContainedBg` | `var(--mui-palette-grey-300, #e0e0e0)`（ダーク: `var(--mui-palette-grey-800, #424242)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Button.inheritContainedHoverBg` | `var(--mui-palette-grey-A100, #f5f5f5)`（ダーク: `var(--mui-palette-grey-700, #616161)`） | 部品ごとの色（AlertからInputまで） |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.Chip.defaultBorder` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-700, #616161)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Chip.defaultAvatarColor` | `var(--mui-palette-common-black, #000)`（ダーク: `var(--mui-palette-common-white, #fff)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Chip.defaultIconColor` | `var(--mui-palette-grey-700, #616161)`（ダーク: `var(--mui-palette-grey-300, #e0e0e0)`） | 部品ごとの色（AlertからInputまで） |
| `palette.FilledInput.bg` | `rgba(0, 0, 0, 0.06)`（ダーク: `rgba(255, 255, 255, 0.09)`） | 部品ごとの色（AlertからInputまで） |
| `palette.FilledInput.hoverBg` | `rgba(0, 0, 0, 0.09)`（ダーク: `rgba(255, 255, 255, 0.13)`） | 部品ごとの色（AlertからInputまで） |
| `palette.FilledInput.disabledBg` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | 部品ごとの色（AlertからInputまで） |
| `palette.Input.autofillWebkitBoxShadow` | `none`（ダーク: `0 0 0 100px #266798 inset`） | 部品ごとの色（AlertからInputまで） |
| `palette.LinearProgress.primaryBg` | `rgb(167, 202, 237)`（ダーク: `rgb(72, 101, 124)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.LinearProgress.secondaryBg` | `rgb(217, 172, 224)`（ダーク: `rgb(103, 73, 108)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.LinearProgress.errorBg` | `rgb(238, 175, 175)`（ダーク: `rgb(122, 33, 27)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.LinearProgress.infoBg` | `rgb(158, 209, 237)`（ダーク: `rgb(20, 91, 123)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.LinearProgress.successBg` | `rgb(175, 205, 177)`（ダーク: `rgb(51, 93, 53)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.LinearProgress.warningBg` | `rgb(248, 199, 158)`（ダーク: `rgb(127, 83, 19)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Skeleton.bg` | `rgba(var(--mui-palette-text-primaryChannel,…`（ダーク: `rgba(var(--mui-palette-text-primaryChannel,…`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Slider.primaryTrack` | `rgb(167, 202, 237)`（ダーク: `rgb(72, 101, 124)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Slider.secondaryTrack` | `rgb(217, 172, 224)`（ダーク: `rgb(103, 73, 108)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Slider.errorTrack` | `rgb(238, 175, 175)`（ダーク: `rgb(122, 33, 27)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Slider.infoTrack` | `rgb(158, 209, 237)`（ダーク: `rgb(20, 91, 123)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Slider.successTrack` | `rgb(175, 205, 177)`（ダーク: `rgb(51, 93, 53)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Slider.warningTrack` | `rgb(248, 199, 158)`（ダーク: `rgb(127, 83, 19)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.SnackbarContent.bg` | `rgb(50, 50, 50)`（ダーク: `rgb(250, 250, 250)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.SnackbarContent.color` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.SpeedDialAction.fabHoverBg` | `rgb(216, 216, 216)`（ダーク: `rgb(53, 53, 53)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.StepConnector.border` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.StepContent.border` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.defaultColor` | `var(--mui-palette-common-white, #fff)`（ダーク: `var(--mui-palette-grey-300, #e0e0e0)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.defaultDisabledColor` | `var(--mui-palette-grey-100, #f5f5f5)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.primaryDisabledColor` | `rgb(167, 202, 237)`（ダーク: `rgb(64, 90, 112)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.secondaryDisabledColor` | `rgb(217, 172, 224)`（ダーク: `rgb(92, 66, 97)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.errorDisabledColor` | `rgb(238, 175, 175)`（ダーク: `rgb(109, 30, 24)`） | 部品ごとの色（LinearProgressからTooltipまで） |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.Switch.infoDisabledColor` | `rgb(158, 209, 237)`（ダーク: `rgb(18, 81, 110)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.successDisabledColor` | `rgb(175, 205, 177)`（ダーク: `rgb(45, 84, 47)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Switch.warningDisabledColor` | `rgb(248, 199, 158)`（ダーク: `rgb(114, 75, 17)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.TableCell.border` | `rgba(224, 224, 224, 1)`（ダーク: `rgba(81, 81, 81, 1)`） | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.Tooltip.bg` | `rgba(97, 97, 97, 0.92)` | 部品ごとの色（LinearProgressからTooltipまで） |
| `palette.dividerChannel` | `0 0 0`（ダーク: `255 255 255`） | palette.backgroundとpalette.divider |

## opacity（4個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `opacity.inputPlaceholder` | `0.42`（ダーク: `0.5`） | colorSchemes・opacity・overlays |
| `opacity.inputUnderline` | `0.42`（ダーク: `0.7`） | colorSchemes・opacity・overlays |
| `opacity.switchTrackDisabled` | `0.12`（ダーク: `0.2`） | colorSchemes・opacity・overlays |
| `opacity.switchTrack` | `0.38`（ダーク: `0.3`） | colorSchemes・opacity・overlays |

## typography（80個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `typography.htmlFontSize` | `16` | typographyの基本の値 |
| `typography.pxToRem` | （関数） | typographyの基本の値 |
| `typography.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの基本の値 |
| `typography.fontSize` | `14` | typographyの基本の値 |
| `typography.fontWeightLight` | `300` | typographyの基本の値 |
| `typography.fontWeightRegular` | `400` | typographyの基本の値 |
| `typography.fontWeightMedium` | `500` | typographyの基本の値 |
| `typography.fontWeightBold` | `700` | typographyの基本の値 |
| `typography.h1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの見出し（h1〜h6） |
| `typography.h1.fontWeight` | `300` | typographyの見出し（h1〜h6） |
| `typography.h1.fontSize` | `6rem` | typographyの見出し（h1〜h6） |
| `typography.h1.lineHeight` | `1.167` | typographyの見出し（h1〜h6） |
| `typography.h1.letterSpacing` | `-0.01562em` | typographyの見出し（h1〜h6） |
| `typography.h2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの見出し（h1〜h6） |
| `typography.h2.fontWeight` | `300` | typographyの見出し（h1〜h6） |
| `typography.h2.fontSize` | `3.75rem` | typographyの見出し（h1〜h6） |
| `typography.h2.lineHeight` | `1.2` | typographyの見出し（h1〜h6） |
| `typography.h2.letterSpacing` | `-0.00833em` | typographyの見出し（h1〜h6） |
| `typography.h3.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの見出し（h1〜h6） |
| `typography.h3.fontWeight` | `400` | typographyの見出し（h1〜h6） |
| `typography.h3.fontSize` | `3rem` | typographyの見出し（h1〜h6） |
| `typography.h3.lineHeight` | `1.167` | typographyの見出し（h1〜h6） |
| `typography.h3.letterSpacing` | `0em` | typographyの見出し（h1〜h6） |
| `typography.h4.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの見出し（h1〜h6） |
| `typography.h4.fontWeight` | `400` | typographyの見出し（h1〜h6） |
| `typography.h4.fontSize` | `2.125rem` | typographyの見出し（h1〜h6） |
| `typography.h4.lineHeight` | `1.235` | typographyの見出し（h1〜h6） |
| `typography.h4.letterSpacing` | `0.00735em` | typographyの見出し（h1〜h6） |
| `typography.h5.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの見出し（h1〜h6） |
| `typography.h5.fontWeight` | `400` | typographyの見出し（h1〜h6） |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `typography.h5.fontSize` | `1.5rem` | typographyの見出し（h1〜h6） |
| `typography.h5.lineHeight` | `1.334` | typographyの見出し（h1〜h6） |
| `typography.h5.letterSpacing` | `0em` | typographyの見出し（h1〜h6） |
| `typography.h6.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの見出し（h1〜h6） |
| `typography.h6.fontWeight` | `500` | typographyの見出し（h1〜h6） |
| `typography.h6.fontSize` | `1.25rem` | typographyの見出し（h1〜h6） |
| `typography.h6.lineHeight` | `1.6` | typographyの見出し（h1〜h6） |
| `typography.h6.letterSpacing` | `0.0075em` | typographyの見出し（h1〜h6） |
| `typography.subtitle1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの本文（subtitle・body） |
| `typography.subtitle1.fontWeight` | `400` | typographyの本文（subtitle・body） |
| `typography.subtitle1.fontSize` | `1rem` | typographyの本文（subtitle・body） |
| `typography.subtitle1.lineHeight` | `1.75` | typographyの本文（subtitle・body） |
| `typography.subtitle1.letterSpacing` | `0.00938em` | typographyの本文（subtitle・body） |
| `typography.subtitle2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの本文（subtitle・body） |
| `typography.subtitle2.fontWeight` | `500` | typographyの本文（subtitle・body） |
| `typography.subtitle2.fontSize` | `0.875rem` | typographyの本文（subtitle・body） |
| `typography.subtitle2.lineHeight` | `1.57` | typographyの本文（subtitle・body） |
| `typography.subtitle2.letterSpacing` | `0.00714em` | typographyの本文（subtitle・body） |
| `typography.body1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの本文（subtitle・body） |
| `typography.body1.fontWeight` | `400` | typographyの本文（subtitle・body） |
| `typography.body1.fontSize` | `1rem` | typographyの本文（subtitle・body） |
| `typography.body1.lineHeight` | `1.5` | typographyの本文（subtitle・body） |
| `typography.body1.letterSpacing` | `0.00938em` | typographyの本文（subtitle・body） |
| `typography.body2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyの本文（subtitle・body） |
| `typography.body2.fontWeight` | `400` | typographyの本文（subtitle・body） |
| `typography.body2.fontSize` | `0.875rem` | typographyの本文（subtitle・body） |
| `typography.body2.lineHeight` | `1.43` | typographyの本文（subtitle・body） |
| `typography.body2.letterSpacing` | `0.01071em` | typographyの本文（subtitle・body） |
| `typography.button.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyのbutton・caption・overline・inherit |
| `typography.button.fontWeight` | `500` | typographyのbutton・caption・overline・inherit |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `typography.button.fontSize` | `0.875rem` | typographyのbutton・caption・overline・inherit |
| `typography.button.lineHeight` | `1.75` | typographyのbutton・caption・overline・inherit |
| `typography.button.letterSpacing` | `0.02857em` | typographyのbutton・caption・overline・inherit |
| `typography.button.textTransform` | `uppercase` | typographyのbutton・caption・overline・inherit |
| `typography.caption.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyのbutton・caption・overline・inherit |
| `typography.caption.fontWeight` | `400` | typographyのbutton・caption・overline・inherit |
| `typography.caption.fontSize` | `0.75rem` | typographyのbutton・caption・overline・inherit |
| `typography.caption.lineHeight` | `1.66` | typographyのbutton・caption・overline・inherit |
| `typography.caption.letterSpacing` | `0.03333em` | typographyのbutton・caption・overline・inherit |
| `typography.overline.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | typographyのbutton・caption・overline・inherit |
| `typography.overline.fontWeight` | `400` | typographyのbutton・caption・overline・inherit |
| `typography.overline.fontSize` | `0.75rem` | typographyのbutton・caption・overline・inherit |
| `typography.overline.lineHeight` | `2.66` | typographyのbutton・caption・overline・inherit |
| `typography.overline.letterSpacing` | `0.08333em` | typographyのbutton・caption・overline・inherit |
| `typography.overline.textTransform` | `uppercase` | typographyのbutton・caption・overline・inherit |
| `typography.inherit.fontFamily` | `inherit` | typographyのbutton・caption・overline・inherit |
| `typography.inherit.fontWeight` | `inherit` | typographyのbutton・caption・overline・inherit |
| `typography.inherit.fontSize` | `inherit` | typographyのbutton・caption・overline・inherit |
| `typography.inherit.lineHeight` | `inherit` | typographyのbutton・caption・overline・inherit |
| `typography.inherit.letterSpacing` | `inherit` | typographyのbutton・caption・overline・inherit |

## font（14個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `font.h1` | `300 6rem/1.167 "Roboto", "Helvetica", "Aria…` | CSSテーマ変数の設定と関数 |
| `font.h2` | `300 3.75rem/1.2 "Roboto", "Helvetica", "Ari…` | CSSテーマ変数の設定と関数 |
| `font.h3` | `400 3rem/1.167 "Roboto", "Helvetica", "Aria…` | CSSテーマ変数の設定と関数 |
| `font.h4` | `400 2.125rem/1.235 "Roboto", "Helvetica", "…` | CSSテーマ変数の設定と関数 |
| `font.h5` | `400 1.5rem/1.334 "Roboto", "Helvetica", "Ar…` | CSSテーマ変数の設定と関数 |
| `font.h6` | `500 1.25rem/1.6 "Roboto", "Helvetica", "Ari…` | CSSテーマ変数の設定と関数 |
| `font.subtitle1` | `400 1rem/1.75 "Roboto", "Helvetica", "Arial…` | CSSテーマ変数の設定と関数 |
| `font.subtitle2` | `500 0.875rem/1.57 "Roboto", "Helvetica", "A…` | CSSテーマ変数の設定と関数 |
| `font.body1` | `400 1rem/1.5 "Roboto", "Helvetica", "Arial"…` | CSSテーマ変数の設定と関数 |
| `font.body2` | `400 0.875rem/1.43 "Roboto", "Helvetica", "A…` | CSSテーマ変数の設定と関数 |
| `font.button` | `500 0.875rem/1.75 "Roboto", "Helvetica", "A…` | CSSテーマ変数の設定と関数 |
| `font.caption` | `400 0.75rem/1.66 "Roboto", "Helvetica", "Ar…` | CSSテーマ変数の設定と関数 |
| `font.overline` | `400 0.75rem/2.66 "Roboto", "Helvetica", "Ar…` | CSSテーマ変数の設定と関数 |
| `font.inherit` | `inherit inherit/inherit inherit` | CSSテーマ変数の設定と関数 |

## shape（1個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `shape.borderRadius` | `4` | shape |

## breakpoints（13個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `breakpoints.keys` | `["xs","sm","md","lg","xl"]` | breakpoints |
| `breakpoints.values.xs` | `0` | breakpoints |
| `breakpoints.values.sm` | `600` | breakpoints |
| `breakpoints.values.md` | `900` | breakpoints |
| `breakpoints.values.lg` | `1200` | breakpoints |
| `breakpoints.values.xl` | `1536` | breakpoints |
| `breakpoints.up` | （関数） | breakpoints |
| `breakpoints.down` | （関数） | breakpoints |
| `breakpoints.between` | （関数） | breakpoints |
| `breakpoints.only` | （関数） | breakpoints |
| `breakpoints.not` | （関数） | breakpoints |
| `breakpoints.unit` | `px` | breakpoints |
| `breakpoints.internal_mediaKeys` | `["@media (min-width:0px)","@media (min-widt…` | breakpoints |

## zIndex（8個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `zIndex.mobileStepper` | `1000` | zIndex |
| `zIndex.fab` | `1050` | zIndex |
| `zIndex.speedDial` | `1050` | zIndex |
| `zIndex.appBar` | `1100` | zIndex |
| `zIndex.drawer` | `1200` | zIndex |
| `zIndex.modal` | `1300` | zIndex |
| `zIndex.snackbar` | `1400` | zIndex |
| `zIndex.tooltip` | `1500` | zIndex |

## transitions（13個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `transitions.getAutoHeightDuration` | （関数） | transitions |
| `transitions.create` | （関数） | transitions |
| `transitions.easing.easeInOut` | `cubic-bezier(0.4, 0, 0.2, 1)` | transitions |
| `transitions.easing.easeOut` | `cubic-bezier(0.0, 0, 0.2, 1)` | transitions |
| `transitions.easing.easeIn` | `cubic-bezier(0.4, 0, 1, 1)` | transitions |
| `transitions.easing.sharp` | `cubic-bezier(0.4, 0, 0.6, 1)` | transitions |
| `transitions.duration.shortest` | `150` | transitions |
| `transitions.duration.shorter` | `200` | transitions |
| `transitions.duration.short` | `250` | transitions |
| `transitions.duration.standard` | `300` | transitions |
| `transitions.duration.complex` | `375` | transitions |
| `transitions.duration.enteringScreen` | `225` | transitions |
| `transitions.duration.leavingScreen` | `195` | transitions |

## motion（1個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `motion.reducedMotion` | `never` | transitions |

## mixins（3個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `mixins.toolbar.minHeight` | `56` | mixins・direction・components |
| `mixins.toolbar.@media (min-width:0px).@media (orientation: landscape).minHeight` | `48` | mixins・direction・components |
| `mixins.toolbar.@media (min-width:600px).minHeight` | `64` | mixins・direction・components |

## unstable_sxConfig（87個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `unstable_sxConfig.border.themeKey` | `borders` | sxの色と枠 |
| `unstable_sxConfig.border.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.borderTop.themeKey` | `borders` | sxの色と枠 |
| `unstable_sxConfig.borderTop.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.borderRight.themeKey` | `borders` | sxの色と枠 |
| `unstable_sxConfig.borderRight.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.borderBottom.themeKey` | `borders` | sxの色と枠 |
| `unstable_sxConfig.borderBottom.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.borderLeft.themeKey` | `borders` | sxの色と枠 |
| `unstable_sxConfig.borderLeft.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.borderColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.borderTopColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.borderRightColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.borderBottomColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.borderLeftColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.outline.themeKey` | `borders` | sxの色と枠 |
| `unstable_sxConfig.outline.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.outlineColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.borderRadius.themeKey` | `shape.borderRadius` | sxの色と枠 |
| `unstable_sxConfig.borderRadius.style` | （関数） | sxの色と枠 |
| `unstable_sxConfig.color.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.color.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.bgcolor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.bgcolor.cssProperty` | `backgroundColor` | sxの色と枠 |
| `unstable_sxConfig.bgcolor.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.backgroundColor.themeKey` | `palette` | sxの色と枠 |
| `unstable_sxConfig.backgroundColor.transform` | （関数） | sxの色と枠 |
| `unstable_sxConfig.p.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.pt.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.pr.style` | （関数） | sxの余白（m・p・gap） |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `unstable_sxConfig.pb.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.pl.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.px.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.py.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.padding.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingTop.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingRight.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingBottom.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingLeft.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingX.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingY.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingInline.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingInlineStart.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingInlineEnd.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingBlock.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingBlockStart.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.paddingBlockEnd.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.m.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.mt.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.mr.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.mb.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.ml.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.mx.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.my.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.margin.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginTop.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginRight.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginBottom.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginLeft.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginX.style` | （関数） | sxの余白（m・p・gap） |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `unstable_sxConfig.marginY.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginInline.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginInlineStart.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginInlineEnd.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginBlock.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginBlockStart.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.marginBlockEnd.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.displayPrint.cssProperty` | `false` | sxの大きさと表示 |
| `unstable_sxConfig.displayPrint.transform` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.gap.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.rowGap.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.columnGap.style` | （関数） | sxの余白（m・p・gap） |
| `unstable_sxConfig.zIndex.themeKey` | `zIndex` | sxの大きさと表示 |
| `unstable_sxConfig.boxShadow.themeKey` | `shadows` | sxの色と枠 |
| `unstable_sxConfig.width.transform` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.maxWidth.style` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.minWidth.transform` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.height.transform` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.maxHeight.transform` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.minHeight.transform` | （関数） | sxの大きさと表示 |
| `unstable_sxConfig.font.themeKey` | `font` | sxの文字 |
| `unstable_sxConfig.fontFamily.themeKey` | `typography` | sxの文字 |
| `unstable_sxConfig.fontSize.themeKey` | `typography` | sxの文字 |
| `unstable_sxConfig.fontStyle.themeKey` | `typography` | sxの文字 |
| `unstable_sxConfig.fontWeight.themeKey` | `typography` | sxの文字 |
| `unstable_sxConfig.typography.cssProperty` | `false` | sxの文字 |
| `unstable_sxConfig.typography.themeKey` | `typography` | sxの文字 |

## テーマの直下のキー（23個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `overlays` | `[]`（ダーク: `["none","linear-gradient(rgba(255 255 255 /…`） | colorSchemes・opacity・overlays |
| `defaultColorScheme` | `light` | colorSchemes・opacity・overlays |
| `colorSpace` | （未設定） | CSSテーマ変数の設定と関数 |
| `cssVarPrefix` | `mui` | CSSテーマ変数の設定と関数 |
| `colorSchemeSelector` | `data-theme` | CSSテーマ変数の設定と関数 |
| `rootSelector` | `:root` | CSSテーマ変数の設定と関数 |
| `spacing` | （関数） | spacing |
| `shadows` | `["none","0px 2px 1px -1px rgba(0,0,0,0.2),0…` | shadows |
| `containerQueries` | （関数） | breakpoints |
| `direction` | `ltr` | mixins・direction・components |
| `applyStyles` | （関数） | テーマの関数 |
| `unstable_sx` | （関数） | テーマの関数 |
| `toRuntimeSource` | （関数） | CSSテーマ変数の設定と関数 |
| `applyFocusVisible` | （関数） | テーマの関数 |
| `alpha` | （関数） | テーマの関数 |
| `lighten` | （関数） | テーマの関数 |
| `darken` | （関数） | テーマの関数 |
| `getCssVar` | （関数） | CSSテーマ変数の設定と関数 |
| `generateThemeVars` | （関数） | CSSテーマ変数の設定と関数 |
| `generateStyleSheets` | （関数） | CSSテーマ変数の設定と関数 |
| `generateSpacing` | （関数） | CSSテーマ変数の設定と関数 |
| `getColorSchemeSelector` | （関数） | CSSテーマ変数の設定と関数 |
| `shouldSkipGeneratingVar` | （関数） | CSSテーマ変数の設定と関数 |

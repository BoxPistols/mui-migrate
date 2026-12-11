---
title: "テーマのキー：palette.commonとpalette.grey"
---

`palette.common`は黒と白、`palette.grey`は灰色の14段の色です。どちらもライトとダークで値が変わらない、色の材料です。部品は、ライトとダークで別の段を選んで使います。この章では、この2つの下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.common palette.grey}}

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

{{colors palette.grey}}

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

{{demo key-palette-common-grey/WhereItShows}}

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

{{demo key-palette-common-grey/CustomGrey}}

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

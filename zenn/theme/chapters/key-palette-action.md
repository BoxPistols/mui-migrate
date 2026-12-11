---
title: "テーマのキー：palette.action"
---

`palette.action`は、操作できる部品の状態ごとの見た目を決める値です。ポインターを乗せたとき、選択中、フォーカスしたとき、無効のときに、部品の地や文字をどれだけ濃く、または薄くするかが、ここに入っています。この章では、`palette.action`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.action}}

`activeChannel`と`selectedChannel`の2つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.action.active palette.action.hover palette.action.selected palette.action.disabled palette.action.disabledBackground palette.action.focus}}

キーには2つの種類があります。

- 色のキー（`active`、`hover`、`selected`、`disabled`、`disabledBackground`、`focus`）。ライトでは黒、ダークでは白の濃さを変えた色で、そのまま地や文字に使います
- 濃さのキー（`Opacity`で終わる5つ）。0から1の数です。部品は、自分の色（`palette.primary.main`など）にこの濃さを掛けて、状態の色を作ります

2つの種類は、互いに計算されません。たとえば`hoverOpacity`を変えても、`hover`の色は変わりません。どちらを使うかは部品ごとに決まっているので、両方を合わせて変えます。

## 状態ごとの見た目

次の見本は、同じ部品を状態ごとに並べたものです。見本は動かないので、ポインターを乗せたときとフォーカスしたときの見た目は、部品が使うのと同じ値を最初から当てて描いています。

{{demo key-palette-action/States}}

選択中の部品にポインターを乗せたときと、フォーカスしたときは、2つの濃さを足して使います。たとえば選択中のListItemButtonにポインターを乗せると、地は`palette.primary.main`に`selectedOpacity + hoverOpacity`（ライトで`0.12`）の濃さを掛けた色です。次の見本は、部品が作る色を、濃さの組み合わせごとに並べたものです。

{{demo key-palette-action/Opacities}}

## `palette.action.active`

操作できるアイコンの色です。既定値は、ライトが`rgba(0, 0, 0, 0.54)`、ダークが`#fff`です。

v9.6.0の部品では、次のところに使われます。

- IconButton（`color="default"`）のアイコン
- ListItemIcon、InputAdornment、AccordionSummaryの開閉のアイコン、NativeSelectの矢印
- `color="action"`のIconとSvgIcon（`<DeleteIcon color="action" />`）
- 選択していない`color="standard"`のToggleButtonの文字
- ポインターを乗せたときの地の元の色。IconButton（`color="default"`）、Checkbox・Radio（`color="default"`）、選択していないSwitchの丸い地は、この色に`hoverOpacity`の濃さを掛けた色です

## `palette.action.hover`

ポインターを乗せたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.04)`、ダークが`rgba(255, 255, 255, 0.08)`です。

v9.6.0の部品では、次のところに使われます。

- ListItemButton、MenuItem、PaginationItemにポインターを乗せたときの地
- `hover`のpropを付けたTableRowにポインターを乗せたときの地
- `variant="outlined"`の押せるChip（`onClick`あり）にポインターを乗せたときの地
- Autocompleteの候補のうち、キーボードやポインターで選んでいる候補（`focused`）の地
- `animation="wave"`のSkeletonで、左から右へ流れる明るい部分

タッチの端末（`@media (hover: none)`）では、ポインターを乗せたときの地を消します。

## `palette.action.hoverOpacity`

ポインターを乗せたときの地の濃さです。既定値は、ライトが`0.04`、ダークが`0.08`です。

部品は、自分の色にこの濃さを掛けて地を作ります。

- Buttonの`text`と`outlined`の地。`palette[color].main`に掛けます（`color="inherit"`のときは`palette.text.primary`）
- IconButton、Checkbox、Radio、Switchの丸い地。`color`を指定したときは`palette[color].main`、`color="default"`のときは`palette.action.active`に掛けます
- ToggleButtonの地。`palette.text.primary`に掛けます
- 押せるChip（`variant="outlined"`で`color`を指定したもの）の地
- CardActionAreaで、ポインターを乗せたときに重ねる層（`focusHighlight`）の透明度
- 選択中のListItemButton、MenuItem、TableRow、ToggleButton、PaginationItem、Autocompleteの候補と、`color="default"`の押せるChipにポインターを乗せたとき。`selectedOpacity`に足します

## `palette.action.selected`

選択中の地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.08)`、ダークが`rgba(255, 255, 255, 0.16)`です。

この色をそのまま使うのは、色を持たない部品です。

- `color="default"`で`variant="filled"`のChipの地（選択中でなくても、この色です）
- `color="standard"`のPaginationの、選択中のページの地
- Autocompleteで、選択中かつ選んでいる（`focused`）候補を、タッチの端末で描くときの地

`color="default"`の押せるChipにポインターを乗せたときは、この色の濃さを`selectedOpacity + hoverOpacity`（ライトで`0.12`）に置き換えた色になります。削除できるChip（`onDelete`あり）と押せるChipにフォーカスしたときは、濃さを`selectedOpacity + focusOpacity`に置き換えます。

## `palette.action.selectedOpacity`

選択中の地の濃さです。既定値は、ライトが`0.08`、ダークが`0.16`です。

選択中のListItemButton、MenuItem、TableRowの地は、`palette.primary.main`にこの濃さを掛けた色です。ほかに、選択中のToggleButton（`palette[color].main`か`palette.text.primary`に掛けます）と、Autocompleteで選択中の候補の地に使われます。

## `palette.action.disabled`

無効のときの文字とアイコンの色です。既定値は、ライトが`rgba(0, 0, 0, 0.26)`、ダークが`rgba(255, 255, 255, 0.3)`です。

v9.6.0の部品では、次のところに使われます。

- `disabled`のButton（すべての`variant`）とFabの文字
- `disabled`のIconButton、Checkbox、Radio、ToggleButton、NativeSelectの矢印の色
- `disabled`のOutlinedInputの枠、ButtonGroupの区切りの線
- `color="disabled"`のIconとSvgIcon
- Ratingの空の星、MobileStepperの`dots`の点（現在位置でない点）
- `loading`のButtonとIconButtonの、回る印の色
- PaginationItemで、選択中かつ無効のページの文字

文字の部品（TextFieldのラベル、Tabなど）の無効の色は、`palette.text.disabled`です。

## `palette.action.disabledBackground`

無効のときの地と枠の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

- `disabled`の`variant="contained"`のButtonとFabの地
- `disabled`の`variant="outlined"`のButtonとToggleButtonの枠
- `disabled`のAccordionの地
- `variant="outlined"`のPaginationで、選択中かつ無効のページの枠

## `palette.action.disabledOpacity`

無効のときに、部品の全体に掛ける透明度です。既定値は、ライトとダークのどちらも`0.38`です。

次の部品は、無効のとき文字や地の色を変えず、全体を`opacity`で薄くします。

- ListItemButton、MenuItem、Chip、AccordionSummary、PaginationItem、Rating
- Autocompleteの無効の候補（`aria-disabled="true"`）
- `textColor="inherit"`のTab

## `palette.action.focus`

フォーカスしたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

キーボードでフォーカスした（`focusVisible`）ListItemButton、MenuItem、AccordionSummary、PaginationItem、`variant="outlined"`の押せるChip、Autocompleteの候補の地に使われます。TablePaginationの行数のSelectにフォーカスしたときの地にも使われます。

テーマに`focusVisible`を指定すると、これらの部品はフォーカスの地の代わりに輪を描きます。既定のテーマには`focusVisible`が無いので、この地が使われます。

## `palette.action.focusOpacity`

フォーカスしたときの地の濃さです。既定値は、ライトとダークのどちらも`0.12`です。

- `variant="outlined"`で`color`を指定した押せるChipにフォーカスしたときの地。`palette[color].main`に掛けます（`filled`のChipは`palette[color].dark`が地になり、この値を使いません）
- `variant="outlined"`で`color`を指定したPaginationの選択中のページに、ポインターを乗せたときとフォーカスしたとき。`activatedOpacity`に足します
- 選択中のListItemButton、MenuItem、PaginationItem、Autocompleteの候補にフォーカスしたとき。`selectedOpacity`に足します
- `color="default"`の、削除できるChipと押せるChipにフォーカスしたとき。`selectedOpacity`に足し、`palette.action.selected`の濃さを置き換えます
- CardActionAreaにフォーカスしたときに重ねる層の透明度

## `palette.action.activatedOpacity`

有効になっている状態の濃さです。既定値は、ライトが`0.12`、ダークが`0.24`です。

v9.6.0の部品で使うのは2つです。

- `variant="outlined"`で`color`を指定したPaginationの、選択中のページの地。`palette[color].main`に掛けます。ポインターを乗せたときとフォーカスしたときは、`focusOpacity`を足します
- `enableTrackSlot`を付けたCircularProgressの、輪の下に敷く線の透明度

## 変え方

`createTheme()`の`palette.action`に、変えたいキーだけを渡します。色のキーと濃さのキーは互いに計算されないので、同じ状態の2つを合わせて変えます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    action: {
      hover: 'rgba(0, 0, 0, 0.06)',
      hoverOpacity: 0.06,
      selected: 'rgba(0, 0, 0, 0.12)',
      selectedOpacity: 0.12,
      focus: 'rgba(0, 0, 0, 0.16)',
      focusOpacity: 0.16,
      disabledOpacity: 0.5,
    },
  },
});
```

次の見本は、上のテーマで、状態ごとの見本と同じ部品を描いたものです。選択中の地が濃くなり、無効の項目が既定より濃く見えます。

{{demo key-palette-action/CustomAction}}

ダークの値は別に決まっているので、ダークも変えるときは`colorSchemes.dark`の下に書きます。ライトの`palette.action`だけを変えても、ダークは既定値のままです。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { action: { selectedOpacity: 0.12 } } },
    dark: { palette: { action: { selectedOpacity: 0.24 } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、`active`と`selected`について、赤・緑・青の数値を空白で区切った文字が作られます。元の色の透明度は含みません。濃さのキーは、CSS変数（`--mui-palette-action-hoverOpacity`など）になるので、選択中にポインターを乗せたときの濃さは`calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity))`のようにCSSの中で足されます。

### `palette.action.activeChannel`

`active`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。IconButton、Checkbox、Radio（`color="default"`）とSwitchにポインターを乗せたときの地が、このキーを通して描かれます。

### `palette.action.selectedChannel`

`selected`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`color="default"`のChipにポインターを乗せたときとフォーカスしたときの地、Paginationの選択中のページにポインターを乗せたときの地が、このキーを通して描かれます。

## 型

`palette.action`の型は`TypeAction`です。`createTheme()`に渡すときは`Partial<TypeAction>`で、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteActionChannel`）にあります。

```ts
interface TypeAction {
  active: string;
  hover: string;
  hoverOpacity: number;
  selected: string;
  selectedOpacity: number;
  disabled: string;
  disabledOpacity: number;
  disabledBackground: string;
  focus: string;
  focusOpacity: number;
  activatedOpacity: number;
}

interface PaletteActionChannel {
  activeChannel: string;
  selectedChannel: string;
}
```

---
title: "テーマのキー：palette.backgroundとpalette.divider"
---

`palette.background`は画面の地の色、`palette.divider`は区切りの線の色です。`background.default`がページ全体の地、`background.paper`がその上に重ねるカードやメニューの地になります。この章では、この2つの下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.background palette.divider palette.dividerChannel}}

`defaultChannel`、`paperChannel`、`dividerChannel`の3つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.background.default palette.background.paper palette.divider}}

既定のテーマでは、`default`と`paper`は同じ色です（ライトは`#fff`、ダークは`#121212`）。ダークでPaperが地より明るく見えるのは、Paperが`elevation`に応じて白の半透明の層を重ねるためで、`background.paper`の値が違うからではありません。

## どこに出る色か

次の見本は、`background.default`の箱の中に、`background.paper`を地にする部品と、`divider`の線を引く部品を並べたものです。

{{demo key-palette-background/WhereItShows}}

## `palette.background.default`

ページ全体の地の色です。既定値は、ライトが`#fff`、ダークが`#121212`です。

この色をページに塗るのはCssBaselineです。CssBaseline（またはScopedCssBaseline）を置かないと、`body`の地は変わりません。v9.6.0の部品では、ほかに次のところに使われます。

- CssBaselineの`body`の地と、`body`を全画面表示にしたときの`::backdrop`の地。印刷のときの`body`の地は、`palette.common.white`に変わります
- MobileStepperの地
- `stickyHeader`のTableの見出しのセル（TableCell）の地
- AvatarGroupの各Avatarの周りの2pxの枠。重なったAvatarの間を、地の色で切り離して見せます
- 画像を表示していないAvatar（`colorDefault`）の文字とアイコンの色
- SnackbarContentの地と文字。CSSテーマ変数を使わないとき、地はこの色を反対の明るさに寄せた色（ライトで`0.8`、ダークで`0.98`）で、文字はその地から`getContrastText()`で決めます
- テーマに`focusVisible`を指定したときの、Alert（`filled`）、AppBar、SnackbarContentの中のフォーカスの輪の外側の色

## `palette.background.paper`

ページの上に重ねる面の地の色です。既定値は、ライトが`#fff`、ダークが`#121212`です。

v9.6.0の部品では、次のところに使われます。

- Paperの地。Paperを土台にするCard、Dialog、Drawer、Menu、Popover、AccordionとAutocompleteの候補の一覧も、この地になります
- BottomNavigationの地
- 固定する（`disableSticky`でない）ListSubheaderの地と、Autocompleteのグループの見出しの地。スクロールしたとき、下の項目が透けないようにします
- NativeSelectの`option`の地
- SpeedDialActionのボタンとラベルの地。ポインターを乗せたときの地は、この色を`0.15`のぶん反対の明るさに寄せた色です
- Sliderの範囲に入った目盛り（`markActive`）の点の色。`0.8`の濃さで描きます

## `palette.divider`

区切りの線の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

v9.6.0の部品では、次のところに使われます。

- Dividerの線（文字を挟むDividerの左右の線も同じ色です）
- `variant="outlined"`のPaperとCardの枠
- `divider`のpropを付けたListItem、ListItemButton、MenuItemの下の線
- `dividers`のpropを付けたDialogContentの上下の線
- `variant`が`permanent`か`persistent`のDrawerの、ページ側の辺の線
- 並んだAccordionの間の線
- ToggleButtonの枠

TableCellの下の線も、この色から作ります。ただし、そのままの半透明の色ではありません。透明度を外して不透明にしてから、ライトでは`0.88`のぶん明るく、ダークでは`0.68`のぶん暗くした色です（既定値では、ライトが`rgb(224, 224, 224)`）。CSSテーマ変数を使うときは、この色が`palette.TableCell.border`に入ります。

OutlinedInputの枠（TextFieldの`outlined`）は、`divider`を使いません。ライトで`rgba(0, 0, 0, 0.23)`、ダークで`rgba(255, 255, 255, 0.23)`の色が、部品のソースに直接書かれています。CSSテーマ変数を使うときは、`palette.common.onBackground`を`0.23`の濃さにした色です。

## 変え方

`createTheme()`の`palette.background`と`palette.divider`に、変えたい値を渡します。地と面を別の色にすると、PaperやCardが地から浮いて見えます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    background: {
      default: '#f4f6f8',
      paper: '#ffffff',
    },
    divider: 'rgba(28, 36, 48, 0.16)',
  },
});
```

{{demo key-palette-background/CustomBackground}}

ダークの値も変えるときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { background: { default: '#f4f6f8', paper: '#ffffff' } } },
    dark: { palette: { background: { default: '#0f1216', paper: '#171b21' } } },
  },
});
```

:::message
ダークでは、`elevation`のあるPaperに白の半透明の層が重なります。`background.paper`を地より明るい色にしたうえで、この層を外したいときは、Paperに`variant="outlined"`を使うか、`elevation={0}`にします。
:::

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。元の色の透明度は含みません。

### `palette.background.defaultChannel`

`background.default`の赤・緑・青の値です。既定値は、ライトが`255 255 255`、ダークが`18 18 18`です。

### `palette.background.paperChannel`

`background.paper`の赤・緑・青の値です。既定値は、ライトが`255 255 255`、ダークが`18 18 18`です。

### `palette.dividerChannel`

`divider`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`divider`の透明度（`0.12`）は含まないので、`rgba(var(--mui-palette-dividerChannel) / 0.3)`のように書くと、同じ色相で濃さを変えた線になります。

v9.6.0の部品のソースには、この3つのキーを直接参照するところはありません。`theme.alpha(theme.vars.palette.background.paper, 0.8)`のように、変数の色に`theme.alpha()`で濃さを掛けたとき、このキーが使われます。

```tsx
import { styled } from '@mui/material/styles';

// 地の色を80%の濃さにした、半透明のバー
const StickyBar = styled('div')(({ theme }) => ({
  position: 'sticky',
  top: 0,
  backgroundColor: theme.alpha((theme.vars || theme).palette.background.paper, 0.8),
  backdropFilter: 'blur(8px)',
}));

<StickyBar />;
```

## 型

`palette.background`の型は`TypeBackground`、`palette.divider`の型は`TypeDivider`（`string`）です。`createTheme()`に渡すときは、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteBackgroundChannel`と、パレットの`dividerChannel`）にあります。

```ts
interface TypeBackground {
  default: string;
  paper: string;
}

type TypeDivider = string;

interface PaletteBackgroundChannel {
  defaultChannel: string;
  paperChannel: string;
}
```

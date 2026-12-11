---
title: "テーマのキー：テーマの関数"
---

テーマには、値のほかに関数も入っています。この章では、スタイルを書くときに使う6つの関数を説明します。モードごとのスタイルを書く`applyStyles`、キーボードのフォーカスの線を返す`applyFocusVisible`、色を変える`alpha`・`lighten`・`darken`、`sx`の書き方をスタイルのオブジェクトに変える`unstable_sx`です。どれも`createTheme()`が作るので、渡す必要はありません。内容はMaterial UI v9.6.0のものです。

## キーの一覧

{{keys applyStyles applyFocusVisible alpha lighten darken unstable_sx}}

関数なので、ライトとダークで同じ関数です。結果は、テーマの設定（CSSテーマ変数の有無、`palette.mode`、`cssVariables`の`nativeColor`、`focusVisible`）によって変わります。

## `applyStyles`

`theme.applyStyles(mode, styles)`は、指定したモード（`'light'`か`'dark'`）のときだけ当たるスタイルを返します。ライトとダークで違うスタイルを書くときに使います。

```ts
import { styled } from '@mui/material/styles';

const TaskCard = styled('div')(({ theme }) => [
  { backgroundColor: '#e3f2fd', color: '#0d47a1' },
  theme.applyStyles('dark', { backgroundColor: '#0d2a4a', color: '#e3f2fd' }),
]);
```

戻り値は、テーマの設定によって次のように変わります。

| テーマ | `applyStyles('dark', styles)`の戻り値 |
| --- | --- |
| CSSテーマ変数なし、`palette.mode`が`'dark'` | `styles`そのもの |
| CSSテーマ変数なし、`palette.mode`が`'light'` | `{}` |
| `cssVariables: true`、`colorSchemes`に`light`と`dark`（`colorSchemeSelector`は既定の`'media'`） | `{ '@media (prefers-color-scheme: dark)': styles }` |
| `cssVariables: { colorSchemeSelector: 'class' }`、`colorSchemes`に`dark` | `{ '*:where(.dark) &': styles }` |
| `cssVariables: { colorSchemeSelector: 'data' }`、`colorSchemes`に`dark` | `{ '*:where([data-dark]) &': styles }` |
| `cssVariables: true`で、`colorSchemes`に`dark`が無い | `{}` |

CSSテーマ変数を使うときは、どちらのモードのスタイルもCSSに書かれ、セレクターかメディアクエリで切り替わります。CSSテーマ変数を使わないときは、テーマの`palette.mode`と比べて、当てるかどうかがその場で決まります。

次の見本は、同じ`styled()`の部品を、`palette.mode`の違う2つのテーマで描いたものです。

{{demo key-functions/ApplyStyles}}

`styled()`の中では、明るいときのスタイルのあとに、戻り値をスプレッド構文（`...`）で広げます。見本の`DueNotice`と同じ書き方です。テーマの色で表せるところは`theme.vars.palette`のキーで書けばモードに合わせて切り替わるので、`applyStyles()`を使うのは、モードごとに別の値を書く必要があるときです。

```tsx
import { styled } from '@mui/material/styles';

const DueNotice = styled('div')(({ theme }) => ({
  backgroundColor: '#e3f2fd',
  ...theme.applyStyles('dark', { backgroundColor: '#0d2a4a' }),
}));

<DueNotice>Review PR (due today)</DueNotice>;
```

1か所だけの調整を`sx`で書くときは、テーマを受け取る関数の中で呼びます。`@mui/system`の型の説明は、`sx`でも`styled()`でも、オブジェクトのスプレッド構文で混ぜずに、配列で並べて`applyStyles()`を最後に置くことを勧めています。`styled()`では`styled('div')(({ theme }) => [{ … }, theme.applyStyles('dark', { … })])`の形です。スプレッド構文で広げる書き方も動き、MUI自身の部品（Sliderなど）はこの書き方です。この本の見本と道具`mui-migrate`も、`styled()`の中ではスプレッド構文で書いています。CSSテーマ変数を使うテーマで、同じモードの`applyStyles()`を2回広げると、セレクターのキーが同じなので後のものだけが残ります。2回に分けるときは配列で並べます。

```tsx
import Box from '@mui/material/Box';

<Box
  sx={[
    { bgcolor: '#e3f2fd' },
    (theme) => theme.applyStyles('dark', { bgcolor: '#0d2a4a' }),
  ]}
/>
```

CSSテーマ変数を使うときは、`applyStyles()`のスタイルのほうが詳細度が高くなるため、後から上書きするスタイルも`applyStyles()`で書く必要があります。

v9.6.0の部品では、AppBar、Avatar、Breadcrumbs（省略の印のボタン）、FilledInput、OutlinedInput、Slider、StepButtonのスタイルで使われています。

## `applyFocusVisible`

`theme.applyFocusVisible(position)`は、キーボードでフォーカスしたときに描く線（フォーカスリング）のスタイルを返します。`position`は`'outset'`（部品の外側に描く）か`'inset'`（部品の内側に描く）です。

フォーカスリングは、テーマに`focusVisible`を指定したときだけ作られます。既定のテーマでは`focusVisible`を指定していないので、`applyFocusVisible()`はどちらの`position`でも`{}`を返します。

`createTheme({ focusVisible: true })`のときの戻り値は次のとおりです。

| 呼び方 | 戻り値 |
| --- | --- |
| `applyFocusVisible('outset')` | `{ outlineStyle: 'solid', outlineColor: '#1976d2', outlineWidth: 2, outlineOffset: 2, boxShadow: 'var(--_focusVisible-shadow, 0 0)' }` |
| `applyFocusVisible('inset')` | `{ outlineStyle: 'solid', outlineColor: '#1976d2', outlineWidth: 2, outlineOffset: -2, boxShadow: 'inset var(--_focusVisible-shadow, 0 0)' }` |

`outset`は`theme.focusVisible`の値をそのまま返します。`inset`は、`outlineOffset`を線の太さのぶん内側にし、`boxShadow`に`inset`を付けたものです。`focusVisible`に`insetOverrides`を渡すと、`inset`のときだけ、そのスタイルが上に重なります。線の色は、CSSテーマ変数を使うときは`var(--mui-palette-primary-main)`になります。

{{demo key-functions/FocusRing}}

v9.6.0の部品では、内側に線を描く部品が`applyFocusVisible('inset')`を使っています。Autocompleteの候補の行、BottomNavigationAction、CardActionArea、DialogContent、Input、ListItemButton、MenuItem、Tab、TablePaginationのボタンです。外側に描く部品は、`theme.focusVisible`を直接使っています。

自分で作った部品にも、同じリングを付けられます。

```ts
import { styled } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  '&:focus-visible': theme.applyFocusVisible('inset'),
}));
```

## `alpha`

`theme.alpha(color, value)`は、色に不透明度を付けた色を返します。`value`は0から1の数です。部品のスタイルでは、ポインターを乗せたときの地の色（`palette.action.hoverOpacity`を掛けた色）や、選択中の地の色を作るのに使われています。

| テーマ | `theme.alpha(…, 0.5)`の戻り値 |
| --- | --- |
| CSSテーマ変数なし | `theme.alpha('#1976d2', 0.5)`が`'rgba(25, 118, 210, 0.5)'` |
| `cssVariables: true` | `theme.alpha(theme.vars.palette.primary.main, 0.5)`が`'rgba(var(--mui-palette-primary-mainChannel, 25 118 210) / 0.5)'` |
| `cssVariables: { nativeColor: true }` | `theme.alpha('#1976d2', 0.5)`が`'oklch(from #1976d2 l c h / 0.5)'` |

CSSテーマ変数を使うときは、`var(--mui-palette-primary-main)`のような変数を渡すと、`mainChannel`の変数に置き換えて半透明の色を作ります。`value`に文字を渡すと`calc()`の中に入るので、`theme.alpha(theme.vars.palette.primary.main, theme.vars.palette.action.hoverOpacity)`のように、不透明度も変数で渡せます。CSSテーマ変数を使わないときに文字を渡すと、その中の数を足した値になります（`'0.12 + 0.04'`は`0.16`）。

`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず、同じ色になります。

`@mui/material/styles`から`alpha`を直接読み込むこともできますが、こちらは`var()`を含む色を受け付けません。CSSテーマ変数を使うテーマでは、`theme.alpha`を使います。

## `lighten`

`theme.lighten(color, coefficient)`は、色を白に近づけた色を返します。`coefficient`は0から1の数で、赤・緑・青のそれぞれを、255との差に`coefficient`を掛けたぶん増やします。

| 呼び方 | 戻り値 |
| --- | --- |
| `theme.lighten('#1976d2', 0.2)` | `'rgb(71, 145, 219)'` |
| `cssVariables: { nativeColor: true }`のテーマで`theme.lighten('#1976d2', 0.2)` | `'color-mix(in oklch, #1976d2, #fff 20%)'` |

`palette`の`light`の色（`tonalOffset`で`main`から計算する色）も、`@mui/system`の同じ計算の`lighten`で作られます。v9.6.0の部品では、CSSテーマ変数を使わないテーマで、LinearProgressの地の色、`track="inverted"`のSliderの線の色、無効にしたSwitchの色、TableCellの下の線の色に使われています。

:::message
`theme.lighten`と`theme.darken`は、`nativeColor`を指定していないとき、`var()`を含む色を受け付けません。`theme.lighten(theme.vars.palette.primary.main, 0.2)`は、`MUI: Unsupported … color`という誤りになります。CSSテーマ変数を使うテーマでも、`theme.palette.primary.main`のように、変数でない色を渡します。
:::

## `darken`

`theme.darken(color, coefficient)`は、色を黒に近づけた色を返します。`coefficient`は0から1の数で、赤・緑・青のそれぞれに`1 - coefficient`を掛けます。

| 呼び方 | 戻り値 |
| --- | --- |
| `theme.darken('#1976d2', 0.3)` | `'rgb(17, 82, 147)'` |
| `cssVariables: { nativeColor: true }`のテーマで`theme.darken('#1976d2', 0.3)` | `'color-mix(in oklch, #1976d2, #000 30%)'` |

`palette`の`dark`の色も、`@mui/system`の同じ計算の`darken`で作られます。v9.6.0の部品では、`lighten`と同じ部品で、主にダークのときの色に使われています。

`alpha`・`lighten`・`darken`の`coefficient`に0から1の外の数を渡すと、開発用のビルドで`MUI: The value provided … is out of range [0, 1].`という誤りが出て、0か1に丸められます。

次の見本は、`palette.primary.main`（`#1976d2`）に3つの関数を当てた色です。`alpha`の色は、白と黒の縞の上に塗っています。

{{demo key-functions/ColorFunctions}}

## `unstable_sx`

`theme.unstable_sx(sx)`は、`sx`と同じ書き方のオブジェクトを、そのテーマでCSSのオブジェクトに変えます。`styled()`や`styleOverrides`の中で、`sx`の短い書き方（`p: 1`、`color: 'text.secondary'`、`boxShadow: 2`など）を使いたいときに呼びます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme();

theme.unstable_sx({ p: 1, color: 'primary.main' });
// { padding: '8px', color: '#1976d2' }

theme.unstable_sx({ borderRadius: 1, boxShadow: 2, zIndex: 'tooltip', mx: { xs: 1, md: 2 } });
// {
//   '@media (min-width:0px)': { marginLeft: '8px', marginRight: '8px' },
//   '@media (min-width:900px)': { marginLeft: '16px', marginRight: '16px' },
//   borderRadius: 4,
//   boxShadow: '0px 3px 1px -2px rgba(0,0,0,0.2),…',
//   zIndex: 1500,
// }
```

`styleOverrides`では、次のように使います。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.unstable_sx({
            px: 1,
            py: 0.25,
            borderRadius: 1,
          }),
      },
    },
  },
});
```

名前に`unstable_`が付いているとおり、公式のドキュメントでは、テーマの中で`sx`の書き方を使うことはまだ試験的な機能とされています。v9.6.0の部品のスタイルでは使われていません。どのキーをどう変えるかは、`theme.unstable_sxConfig`で決まります。

## 型

```ts
interface Theme {
  applyStyles: ApplyStyles<SupportedColorScheme>;
  applyFocusVisible: (position: 'inset' | 'outset') => CSSObject;
  alpha: (color: string, value: number | string) => string;
  lighten: (color: string, coefficient: number | string) => string;
  darken: (color: string, coefficient: number | string) => string;
  unstable_sx: (props: SxProps<Theme>) => CSSObject;
}
```

`ApplyStyles<K>`は、`(key: K, styles: CSSObject) => CSSObject`の形の関数の型です。`SupportedColorScheme`は、既定では`'light' | 'dark'`です。`applyFocusVisible`は、テーマから呼ぶ前提の関数です（`theme.applyFocusVisible(…)`の形で呼び、分割代入で取り出さない）。

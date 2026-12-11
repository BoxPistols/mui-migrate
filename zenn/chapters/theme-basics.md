---
title: テーマを作る
---

## 何を扱うか

MUIのテーマは、色・文字・余白・角の丸みなど、部品の見た目の元になる値をまとめたものです。この章では、`createTheme`でテーマを作って`ThemeProvider`で部品に渡す手順と、テーマが持つ値の役割を説明します。そのあと、部品の中でテーマの値を読む方法と、テーマを入れ子にする方法を扱います。

## テーマを作って渡す

`createTheme`は、一部だけを書いたテーマの設定を受け取り、足りない部分を既定の値で補った完全なテーマを返します。`ThemeProvider`はReactのcontextでテーマを下の部品に渡すので、見た目を変えたい部品の親に置く必要があります。公式は、部品の木の根元に置くことを勧めています。

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({ palette: { primary: { main: '#00695c' } } });

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained">Add task</Button>
    </ThemeProvider>
  );
}
```

{{demo tour-theme-basics/PrimaryColor}}

`createTheme`が処理するのは1つめの引数だけです。2つめ以降の引数を渡しても今は動きますが、後方互換のために残っているもので、今後なくなる可能性があります。複数の設定を合わせるときは、`@mui/utils`の`deepmerge`で1つにまとめてから渡します。既定のテーマの中身は、公式の「Default theme viewer」で木の形で見られます。

## テーマが持つ値

| キー | 役割 |
| --- | --- |
| `palette` | 部品の色。`primary`や`error`などの色ごとに`main`・`light`・`dark`・`contrastText`を持つ |
| `typography` | 文字の種類・大きさ・太さ。`h1`から`overline`までの13のvariantを持つ |
| `spacing` | 余白の倍率。既定では`theme.spacing(2)`が`'16px'`になる |
| `shape` | 角の丸み。`borderRadius`の既定は`4px` |
| `breakpoints` | 画面の幅の区切り。[画面の幅で見た目を変える](responsive.md)で扱う |
| `zIndex` | 重なりの順。sxの`zIndex: 'tooltip'`は`theme.zIndex.tooltip`の値になる |
| `transitions` | 部品が動くときの時間などの値 |
| `components` | 部品ごとの既定のpropsと見た目。[部品の既定値と見た目をテーマで決める](theme-components.md)で扱う |

これ以外のキー（たとえば`status: { danger: ... }`）を足して、自分の値をテーマに持たせることもできます。ただし`vars`はCSS変数のために自動で作られる名前で、値を渡すとエラーになります。TypeScriptで新しいキーを使うには型の宣言が要ります。書き方は[テーマの型を広げる](theme-typescript.md)にあります。

## paletteの色を決める

paletteの色は、`main`（その色の主な濃さ）、`light`（`main`より明るい色）、`dark`（`main`より暗い色）、`contrastText`（`main`の上に置く文字の色）の4つの値で表します。既定の色は`primary`・`secondary`・`error`・`warning`・`info`・`success`の6つです。

既定の6色は、`main`だけを書けば残りの3つを`createTheme`が計算します。`light`と`dark`は`tonalOffset`（既定は0.2）で`main`の明るさをずらして作り、`contrastText`は`contrastThreshold`（既定は3、つまり3:1のコントラスト比）を基準に選ばれます。WCAG 2.2の4.5:1を満たしたいときは、`palette.contrastThreshold`を4.5にします。`@mui/material/colors`の色の組（`teal`など）をそのまま`primary: teal`のように渡すこともできます。

自分で足した色は、4つの値が自動では計算されません。4つを自分で書くか、`theme.palette.augmentColor`で作ります。`augmentColor`はテーマの`palette`から呼ぶので、テーマを2回に分けて作ります。色の書き方はhex・rgb・hslに対応し、oklchなどを使うには「native color」の機能を有効にする必要があります。

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

declare module '@mui/material/styles' {
  interface Palette { done: Palette['primary'] }
  interface PaletteOptions { done?: PaletteOptions['primary'] }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides { done: true }
}

let theme = createTheme({ palette: { contrastThreshold: 4.5 } });

theme = createTheme(theme, {
  palette: {
    done: theme.palette.augmentColor({ color: { main: '#2e7d32' }, name: 'done' }),
  },
});

export default function DoneButton() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained" color="done">Done</Button>
    </ThemeProvider>
  );
}
```

{{demo tour-theme-basics/AugmentColor}}

## typographyで文字の大きさを決める

`typography`は、`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`の13のvariantを持ち、それぞれを個別に変えられます。全体の文字の大きさは`typography.fontSize`（既定は14px）で決まり、MUIはこれを`rem`に直して使います。公式の例には、中国語や日本語は文字が大きく見えやすいので小さめの値が合う場合がある、という注記があります。

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const theme = createTheme({ typography: { fontSize: 13, h6: { fontWeight: 700 } } });

export default function TaskHeader() {
  return (
    <ThemeProvider theme={theme}>
      <Typography variant="h6">Tasks</Typography>
    </ThemeProvider>
  );
}
```

{{demo tour-theme-basics/TaskHeader}}

画面の幅で文字の大きさを変えたいときは、variantの中にメディアクエリを書くか、`responsiveFontSizes(theme)`を使います。新しいvariant（たとえば`poster`）を足したり、使わないvariantを`undefined`で外したりもできます。その場合の型の宣言は[テーマの型を広げる](theme-typescript.md)にあります。部品の側で文字の大きさを選ぶ書き方は[文字の大きさはsxで上書きせず、Typographyのvariantで指定する](typography-variant.md)を見てください。

## spacingとshape

`spacing`は余白の倍率です。既定は8で、`theme.spacing(2)`は`'16px'`を返します。`spacing`には数（`4`）、関数、配列を渡せます。配列にした場合は正の整数しか受け付けず、`theme.spacing(0.5)`や`theme.spacing(1, 'auto')`は使えません。`theme.spacing(1, 2)`のように4つまで引数を渡すと、`'8px 16px'`のような値をまとめて作れます。

sxの`p`や`m`も、この倍率を掛けた値になります。余白を倍数で書く理由は[余白は'16px'でなく、テーマの間隔の倍数で書く](raw-length-spacing.md)にあります。

`shape`は角の丸みで、持っている値は`borderRadius`（既定は4px）の1つです。いくつかの部品がこの値を使います。`borderRadiusLg`のような値を自分で足すこともできます。sxの`borderRadius: 2`は、`theme.shape.borderRadius`の2倍になります。

## 部品の中でテーマの値を読む

テーマの値を読む方法は3つあります。`styled`の関数で受け取る`theme`、sxに渡す関数の引数、`useTheme`です。`useTheme`は、MUIの部品でない要素（下の例ではSVGの円）にテーマの色を渡したいときに使えます。下の例では、行の数だけくり返す見た目を`styled`の`TaskRow`に書き、1か所だけの指定をsxに書いています。

```tsx
import Box from '@mui/material/Box';
import { styled, useTheme } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
}));

export function TaskList({ tasks }: { tasks: { id: string; name: string }[] }) {
  const theme = useTheme();
  return (
    <Box component="section" sx={(t) => ({ ...t.typography.body2 })}>
      <svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill={theme.palette.primary.main} /></svg>
      <Box component="ul" sx={{ m: 0, p: 0 }}>
        {tasks.map((task) => <TaskRow key={task.id}>{task.name}</TaskRow>)}
      </Box>
    </Box>
  );
}
```

sxでは、`{ height: (theme) => theme.spacing(10) }`のように値の位置に関数を書く形は非推奨です。`sx={(theme) => ({ height: theme.spacing(10) })}`のように、sx全体を関数にします。

## テーマを入れ子にする

`ThemeProvider`は入れ子にできます。内側のテーマは外側のテーマを上書きします。外側のテーマを受け取って広げたいときは、内側の`ThemeProvider`の`theme`に、オブジェクトの代わりに関数を渡します。

## ダークモード

ライトとダークの両方の色を1つのテーマに持たせるには`colorSchemes`を使い、`cssVariables: true`にするとテーマの値がCSS変数として書き出されます。どちらも[ダークモードとCSS変数のテーマ](dark-mode-css-variables.md)で扱います。新しい色やキーを足したときの型の宣言は[テーマの型を広げる](theme-typescript.md)にあります。

## つまずきやすい点

- 自分で足した色に`main`だけを書くと、`light`・`dark`・`contrastText`は作られません。`theme.palette.done.light`が`undefined`になります。4つを書くか、`augmentColor`を使います
- 同じ`createTheme`の呼び出しの中では、そのテーマの値（`theme.palette.augmentColor`や`theme.palette.secondary.main`）を参照できません。テーマを2回に分けて作ります
- `palette`と`colorSchemes`の両方を書くと、既定の配色（`palette.mode`と同じ側。指定が無ければライト）で、`palette`の値が`colorSchemes`の値を上書きします
- `spacing`を配列にすると、`theme.spacing(0.5)`のような小数や負の数が使えなくなります
- `ThemeProvider`の外にある部品には、自分のテーマが届かず既定のテーマが使われます
- テーマの値はそのままスタイルシートに書き込まれます。利用者の入力からテーマを作るときは、先に値の形を確かめます

## 確かめ方

- 作ったテーマを`console.log(theme)`で出し、公式の「Default theme viewer」と見比べて、変えた値と補われた値を確かめます
- ブラウザの開発者ツールで部品の計算済みのスタイルを開き、色・余白・角の丸みがテーマの値になっているかを見ます
- `contrastThreshold`を変えたときは、`contrastText`の色と背景のコントラスト比を道具で測ります。公式は、APCAでも改善しているかを確かめるよう勧めています

## MUI公式のページ

- [Theming](https://mui.com/material-ui/customization/theming/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Typography](https://mui.com/material-ui/customization/typography/)
- [Spacing](https://mui.com/material-ui/customization/spacing/)
- [Shape](https://mui.com/material-ui/customization/shape/)
- [Default theme viewer](https://mui.com/material-ui/customization/default-theme/)
- [Color](https://mui.com/material-ui/customization/color/)
- [The sx prop](https://mui.com/system/getting-started/the-sx-prop/)

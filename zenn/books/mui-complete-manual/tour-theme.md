---
title: "早わかり：テーマ"
---

# テーマを作る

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

![見本「PrimaryColor」の画面](/images/mui-complete-manual/book/tour-theme-basics/PrimaryColor.png =700x)

:::details PrimaryColor.tsx（コード、45行）
```tsx:PrimaryColor.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: "primary.main: '#00695c'", theme: createTheme({ palette: { primary: { main: '#00695c' } } }) },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)({ fontFamily: 'monospace' });

// 同じButtonを、primaryの色だけが違う2つのテーマで描く
export default function PrimaryColor() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Button variant="contained">Add task</Button>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

`createTheme`が処理するのは1つめの引数だけです。2つめ以降の引数を渡しても今は動きますが、後方互換のために残っているもので、今後なくなる可能性があります。複数の設定を合わせるときは、`@mui/utils`の`deepmerge`で1つにまとめてから渡します。既定のテーマの中身は、公式の「Default theme viewer」で木の形で見られます。

## テーマが持つ値

| キー | 役割 |
| --- | --- |
| `palette` | 部品の色。`primary`や`error`などの色ごとに`main`・`light`・`dark`・`contrastText`を持つ |
| `typography` | 文字の種類・大きさ・太さ。`h1`から`overline`までの13のvariantを持つ |
| `spacing` | 余白の倍率。既定では`theme.spacing(2)`が`'16px'`になる |
| `shape` | 角の丸み。`borderRadius`の既定は`4px` |
| `breakpoints` | 画面の幅の区切り。「早わかり：レイアウトとレスポンシブ」の章の「画面の幅で見た目を変える」で扱う |
| `zIndex` | 重なりの順。sxの`zIndex: 'tooltip'`は`theme.zIndex.tooltip`の値になる |
| `transitions` | 部品が動くときの時間などの値 |
| `components` | 部品ごとの既定のpropsと見た目。「早わかり：テーマ」の章の「部品の既定値と見た目をテーマで決める」で扱う |

これ以外のキー（たとえば`status: { danger: ... }`）を足して、自分の値をテーマに持たせることもできます。ただし`vars`はCSS変数のために自動で作られる名前で、値を渡すとエラーになります。TypeScriptで新しいキーを使うには型の宣言が要ります。書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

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

![見本「AugmentColor」の画面](/images/mui-complete-manual/book/tour-theme-basics/AugmentColor.png =700x)

:::details AugmentColor.tsx（コード、58行）
```tsx:AugmentColor.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const base = createTheme({ palette: { contrastThreshold: 4.5 } });
// mainだけを渡し、light・dark・contrastTextをaugmentColorで作る
const done = base.palette.augmentColor({ color: { main: '#2e7d32' }, name: 'done' });

// 見本では型の宣言を足さないため、作った色をprimaryに入れてButtonに当てる
const theme = createTheme({ palette: { primary: done } });

const KEYS = ['light', 'main', 'dark', 'contrastText'] as const;

// 色見本の四角の大きさ
const SWATCH_MIN_WIDTH = 110;
const SWATCH_HEIGHT = 40;

// 色見本と、その下の名前と値
const SwatchItem = styled('div')({ flex: `1 1 ${SWATCH_MIN_WIDTH}px` });

// 色は見本ごとに違うので、CSS変数で受け取る
const Swatch = styled('div')(({ theme }) => ({
  height: SWATCH_HEIGHT,
  marginBottom: theme.spacing(0.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'var(--swatch-color)',
}));

const SwatchText = styled(Typography)({ display: 'block', fontFamily: 'monospace' });

export default function AugmentColor() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {KEYS.map((key) => (
          <SwatchItem key={key}>
            <Swatch style={{ '--swatch-color': done[key] } as CSSProperties} />
            <SwatchText variant="caption">done.{key}</SwatchText>
            <SwatchText variant="caption" color="textSecondary">
              {done[key]}
            </SwatchText>
          </SwatchItem>
        ))}
      </Stack>
      <ThemeProvider theme={theme}>
        <div>
          <Button variant="contained">Done</Button>
        </div>
      </ThemeProvider>
    </Stack>
  );
}
```
:::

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

![見本「TaskHeader」の画面](/images/mui-complete-manual/book/tour-theme-basics/TaskHeader.png =700x)

:::details TaskHeader.tsx（コード、50行）
```tsx:TaskHeader.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'fontSize: 13, h6: { fontWeight: 700 }', theme: createTheme({ typography: { fontSize: 13, h6: { fontWeight: 700 } } }) },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し。テーマの文字の大きさを変える見本なので、テーマに合わせず12pxに固定する
const CAPTION_FONT_SIZE = 12;
const Caption = styled('code')(({ theme }) => ({
  fontFamily: 'monospace',
  fontSize: CAPTION_FONT_SIZE,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 同じ見出しと本文を、typographyの違う2つのテーマで描く
export default function TaskHeader() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <Caption>{label}</Caption>
            <Typography variant="h6">Tasks</Typography>
            <Typography variant="body1">Write the release notes</Typography>
            <Typography variant="body2">Due tomorrow</Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

画面の幅で文字の大きさを変えたいときは、variantの中にメディアクエリを書くか、`responsiveFontSizes(theme)`を使います。新しいvariant（たとえば`poster`）を足したり、使わないvariantを`undefined`で外したりもできます。その場合の型の宣言は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。部品の側で文字の大きさを選ぶ書き方は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章を見てください。

## spacingとshape

`spacing`は余白の倍率です。既定は8で、`theme.spacing(2)`は`'16px'`を返します。`spacing`には数（`4`）、関数、配列を渡せます。配列にした場合は正の整数しか受け付けず、`theme.spacing(0.5)`や`theme.spacing(1, 'auto')`は使えません。`theme.spacing(1, 2)`のように4つまで引数を渡すと、`'8px 16px'`のような値をまとめて作れます。

sxの`p`や`m`も、この倍率を掛けた値になります。余白を倍数で書く理由は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「余白は'16px'でなく、テーマの間隔の倍数で書く」の章にあります。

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

ライトとダークの両方の色を1つのテーマに持たせるには`colorSchemes`を使い、`cssVariables: true`にするとテーマの値がCSS変数として書き出されます。どちらも「早わかり：テーマ」の章の「ダークモードとCSS変数のテーマ」で扱います。新しい色やキーを足したときの型の宣言は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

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

# 部品の既定値と見た目をテーマで決める

## 何を扱うか

テーマの`components`には、MUIの部品ごとに、既定のprops・既定の見た目・propsに応じた見た目を書けます。ここに書いた値は、`ThemeProvider`の下にあるすべての同じ部品に当たります。この章では、`defaultProps`・`styleOverrides`・`variants`の3つが何を決めるかと、自分で作る部品をテーマに対応させる方法を説明します。

## componentsに書く3つのキー

`components`のキーは部品の名前（`MuiButton`、`MuiChip`など）で、その中に次の3つを書きます。

| キー | 決めるもの | 使う場面 |
| --- | --- | --- |
| `defaultProps` | propsの既定値 | すべてのButtonを`variant="contained"`にしたい、など |
| `styleOverrides` | スロットごとの既定のスタイル | すべてのChipの角の丸みや文字の太さを変えたい、など |
| `variants` | propsの値に応じたスタイル | `variant="outlined"`のCardだけ枠を太くしたい、新しいvariantを足したい、など |

公式は、テーマは使わない部分を取り除く仕組み（tree-shaking）の対象にならないので、大きく作り替えるときは新しい部品を作るほうがよいとしています。

## defaultPropsで既定のpropsを決める

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiButton: { defaultProps: { variant: 'contained' } },
  },
});

export default function TaskActions() {
  return (
    <ThemeProvider theme={theme}>
      <Button>Add task</Button>
    </ThemeProvider>
  );
}
```

![見本「DefaultProps」の画面](/images/mui-complete-manual/book/tour-theme-components/DefaultProps.png =700x)

:::details DefaultProps.tsx（コード、56行）
```tsx:DefaultProps.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  {
    label: "MuiButton: { defaultProps: { variant: 'contained' } }",
    theme: createTheme({
      components: {
        MuiButtonBase: { defaultProps: { disableRipple: true } },
        MuiButton: { defaultProps: { variant: 'contained' } },
      },
    }),
  },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// どちらも<Button>Add task</Button>と書いている。違うのはテーマだけ
export default function DefaultProps() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Button>Add task</Button>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

使う側で同じpropsを渡すと、その値が既定値を置き換えます。`className`と`style`も既定では置き換えになります。テーマの値と使う側の値を合わせたいときは、`components.mergeClassNameAndStyle`を`true`にします。

## styleOverridesでスロットの見た目を決める

`styleOverrides`のキーはスロットの名前です。一番外側の要素は`root`で、部品によっては`label`や`icon`などのスロットもあります。値にはCSSのプロパティを書き、入れ子のセレクターも書けます。スロットの名前は、ブラウザの開発者ツールでクラス名を見ると分かります。MUIのクラス名は`[hash]-Mui[部品の名前]-[スロットの名前]`の形なので、`.MuiChip-label`なら`MuiChip`の`label`スロットです。

下の例の`MuiChip`は`styleOverrides`でスロットごとの見た目を決め、`MuiCard`はスロットの中の`variants`でpropsに応じた見た目を決めています（`variants`は次の節で説明します）。

```tsx
import { createTheme } from '@mui/material/styles';

let theme = createTheme();

theme = createTheme(theme, {
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          fontWeight: 600,
          '&.Mui-disabled': { color: theme.palette.text.secondary },
        },
        label: { paddingInline: theme.spacing(1) },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 2, borderColor: theme.palette.primary.main },
            },
          ],
        },
      },
    },
  },
});

export default theme;
```

![見本「ChipAndCard」の画面](/images/mui-complete-manual/book/tour-theme-components/ChipAndCard.png =700x)

:::details ChipAndCard.tsx（コード、97行）
```tsx:ChipAndCard.tsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

let theme = createTheme();

theme = createTheme(theme, {
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          fontWeight: 600,
          '&.Mui-disabled': { color: theme.palette.text.secondary },
        },
        label: { paddingInline: theme.spacing(1) },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 2, borderColor: theme.palette.primary.main },
            },
          ],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'styleOverrides + variants', theme },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function Sample() {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1}>
        <Chip label="Done" />
        <Chip label="On hold" disabled />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Card>
          <CardContent>Draft</CardContent>
        </Card>
        <Card variant="outlined">
          <CardContent>Review</CardContent>
        </Card>
      </Stack>
    </Stack>
  );
}

// 同じChipとCardを、componentsを書く前と書いた後のテーマで描く
export default function ChipAndCard() {
  return (
    <Columns>
      {THEMES.map((item) => (
        <ThemeProvider key={item.label} theme={item.theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{item.label}</Caption>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

テーマの値を使うときは、上のようにテーマを2回に分けて作り、1回めのテーマの値を2回めで参照します。公式は、`styleOverrides`の中で`theme.unstable_sx`を使ってsxの書き方をする方法も示していますが、テーマの中でのsxは実験的な機能という扱いです。

状態に応じた見た目は、`.Mui-disabled`や`.Mui-selected`のような状態のクラスで書きます。公式は、状態のクラスだけを対象にするとすべての部品に影響するので、必ず部品のクラスと組み合わせるよう求めています。`styleOverrides`の中では、上の例のように`&.Mui-disabled`と書くと、そのスロットの要素に限られます。使える状態のクラスは`.Mui-active`、`.Mui-checked`、`.Mui-disabled`、`.Mui-error`、`.Mui-expanded`、`.Mui-focused`、`.Mui-focusVisible`、`.Mui-selected`などです。

## variantsでpropsに応じた見た目を決める

propsの値に応じた見た目は、スロットの中に`variants`の配列を書き、`props`と`style`の組で指定します。`props`が一致したときに`style`が当たります。`props`には関数も渡せるので、「`color`が`secondary`でない」のような条件も書けます。配列の後ろにあるものほど優先されます。前の節の例では、`variant="outlined"`のCardだけ枠が太くなります。

以前の書き方の`root: ({ ownerState, theme }) => ({ ... })`のように、関数で`ownerState`を受け取る形は非推奨になり、`variants`に置き換えるよう案内されています。

新しいvariantの名前を足す方法と、どの見た目をvariantsにまとめるかの判断は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「何度も出てくる見た目は、テーマのvariantsにまとめる」の章にあります。

## 自分で作る部品をテーマに対応させる

自分で作った部品も、次の3つを満たすと、テーマの`components`で既定のpropsと見た目を決められます。複数のプロジェクトで使う部品集を作るときの方法で、1つのプロジェクトの中だけで使う部品なら、テーマにつなぐ必要はないと公式は書いています。

- `styled`の2つめの引数に`name`（部品の名前）と`slot`（スロットの名前）を渡す。一番外側のスロットは`root`にすることが勧められています
- 部品の中で`useThemeProps({ props: inProps, name: '...' })`を呼び、テーマの`defaultProps`を取り込む
- propsや内部の状態で見た目を変えるときは、`ownerState`としてスロットに渡す。`ownerState`という名前のpropsはDOMに渡されません

```tsx
import * as React from 'react';
import { styled, useThemeProps } from '@mui/material/styles';

export interface TaskSummaryProps { label: string; count: number; variant?: 'outlined' }
type OwnerState = { ownerState: TaskSummaryProps };

const TaskSummaryRoot = styled('div', { name: 'MuiTaskSummary', slot: 'root' })<OwnerState>(({ theme }) => ({
  padding: theme.spacing(2, 3),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  variants: [
    { props: { variant: 'outlined' }, style: { border: `1px solid ${theme.palette.divider}` } },
  ],
}));

const TaskSummaryCount = styled('div', { name: 'MuiTaskSummary', slot: 'count' })<OwnerState>(
  ({ theme }) => ({ ...theme.typography.h4 }),
);

export const TaskSummary = React.forwardRef<HTMLDivElement, TaskSummaryProps>(
  function TaskSummary(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: 'MuiTaskSummary' });
    const { label, count, variant, ...other } = props;
    const ownerState = { ...props, variant };
    return (
      <TaskSummaryRoot ref={ref} ownerState={ownerState} {...other}>
        <TaskSummaryCount ownerState={ownerState}>{count}</TaskSummaryCount>
        {label}
      </TaskSummaryRoot>
    );
  },
);
```

テーマの側では、`components.MuiTaskSummary`に`defaultProps`（たとえば`variant: 'outlined'`）や`styleOverrides`（`root`、`count`）を書けます。TypeScriptでは、`ComponentNameToClassKey`・`ComponentsPropsList`・`Components`の3つに型を足す必要があります。書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

## 公式の4段階との対応

公式の「How to customize」は、見た目を変える方法を、狭い範囲から広い範囲の順に4つ挙げています。この章が扱うのは3つめです。どれを選ぶかの判断は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「sx・styled・テーマの使い分け」の章にあります。

| 公式の段階 | 主な道具 | この本の章 |
| --- | --- | --- |
| 1. One-off customization | `sx`、`className` | 「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「1か所だけの調整はsxのまま残す」の章 |
| 2. Reusable component | `styled()` | 「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ループの中のsxは、名前の付いたstyledの部品にする」の章 |
| 3. Global theme overrides | テーマの`components` | この章 |
| 4. Global CSS override | `GlobalStyles`、`MuiCssBaseline`の`styleOverrides` | この章では扱いません |

## つまずきやすい点

- `styleOverrides`と`defaultProps`は、書き換えた箇所以外も含めて、`ThemeProvider`の下のすべての同じ部品に当たります
- sxのスタイルは`styleOverrides`のスタイルと同じクラスの後ろに書き出されるので、使う側にsxが残っていると、テーマを変えてもその箇所の見た目は変わりません。`styleOverrides`の側で`&.Mui-disabled`のように詳細度を上げた指定には、sxの同じプロパティは勝ちません
- `.Mui-disabled`のような状態のクラスを単独で対象にすると、その状態のすべての部品に影響します
- `variants`で後ろに書いたものが優先されるので、優先したい指定を後ろに置きます
- 自分の部品で`styled`に`name`と`slot`を渡していないか、`useThemeProps`を呼んでいないと、テーマの`components`に書いた値が当たりません
- 使う側で`className`や`style`を渡すと、`mergeClassNameAndStyle`が`true`でない限り、`defaultProps`の`className`と`style`は使われません

## 確かめ方

- ブラウザの開発者ツールで部品の要素を選び、`.MuiChip-root`などのクラスにテーマで書いたスタイルが当たっているか、sxで上書きされていないかを見ます
- disabledやselectedなどの状態を実際に作り、状態のクラスが付いたときの見た目を確かめます
- `styleOverrides`を変えたときは、その部品を使っているすべての画面を見ます。Storybookや画面の比較のテストがあると確かめやすくなります

## MUI公式のページ

- [Themed components](https://mui.com/material-ui/customization/theme-components/)
- [Creating themed components](https://mui.com/material-ui/customization/creating-themed-components/)
- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [Theming](https://mui.com/material-ui/customization/theming/)

# ダークモードとCSS変数のテーマ

## 何を扱うか

MUIのテーマにダークの配色を用意する方法と、利用者がライトとダークを切り替えられるようにする方法を説明します。あわせて、テーマの値をCSS変数として書き出す`cssVariables`の設定で何が変わるかを扱います。ダークのときだけ部品の見た目を変える書き方は、「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章にあります。

## ダークを用意する2つの方法

### palette.modeでダークだけのテーマにする

`palette.mode`を`'dark'`にすると、利用者の設定に関係なくダークのテーマになります。文字・背景・区切り線などの色がダーク向けの値に変わり、`ThemeProvider`の中に`CssBaseline`を置くとページの背景もダークになります。

```tsx
import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({ palette: { mode: 'dark' } });
```

この方法でダーク向けに変わるのは、既定のパレットの色だけです。`primary`などを自分で決めているときは、ダーク向けの値も自分で書きます。

### colorSchemesでライトとダークの両方を持つ

`colorSchemes`に`dark: true`を書くと、ライトとダークの2つの配色を持つテーマになります。ライトは最初から有効なので、ダークだけを足せば足ります。配色ごとに色を変えるときは、`true`の代わりに`palette`を持つオブジェクトを渡します。

```tsx
import { blue } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  colorSchemes: {
    light: { palette: { primary: { main: blue[700] } } },
    dark: { palette: { primary: { main: blue[300] } } },
  },
});
```

![見本「LightAndDark」の画面](/images/mui-complete-manual/book/tour-dark-mode-css-variables/LightAndDark.png =700x)

:::details LightAndDark.tsx（コード、61行）
```tsx:LightAndDark.tsx
import { blue } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 章のcolorSchemesの2つの配色を、見本では入れ子のテーマ2つで並べて描く
const SCHEMES = [
  { label: 'colorSchemes.light', theme: createTheme({ palette: { mode: 'light', primary: { main: blue[700] } } }) },
  { label: 'colorSchemes.dark', theme: createTheme({ palette: { mode: 'dark', primary: { main: blue[300] } } }) },
];

// 2つの配色を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// その配色の地の色と文字の色で描く面
const SchemeCard = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// ボタンとChipの並び
const Actions = styled(Stack)({ alignItems: 'center' });

export default function LightAndDark() {
  return (
    <Columns>
      {SCHEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <SchemeCard spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Typography variant="body1">Review the pull request</Typography>
            <Typography variant="body2" color="textSecondary">
              Due tomorrow
            </Typography>
            <Actions direction="row" spacing={1}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" variant="outlined" />
            </Actions>
          </SchemeCard>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

`colorSchemes`を使うと、利用者のOSやブラウザの設定に合わせた自動の切り替え、ブラウザのタブの間での同期、切り替えのときのトランジションを止める設定が使えるようになります。これらは`palette`の書き方では使えないため、公式は`colorSchemes`を勧めています。`palette`と`colorSchemes`の両方を書くと、既定の配色（`palette.mode`と同じ側。指定が無ければライト）では`palette`が優先され、`colorSchemes`の中の同じ値は使われません。もう一方の配色には、`colorSchemes`の値がそのまま使われます。

## cssVariablesを有効にすると何が変わるか

`createTheme({ cssVariables: true })`にすると、テーマの値がCSS変数として`:root`のスタイルシートに書き出されます。変数の名前は、テーマの中の道筋を`-`でつなぎ、前に`--mui`を付けたものです（`palette.primary.main`は`--mui-palette-primary-main`）。部品は色の値をそのまま持たず、`var(--mui-palette-primary-main)`のように変数を参照します。前に付く`--mui`は`cssVariables: { cssVarPrefix: 'app' }`で変えられ、空の文字列にすると付かなくなります。

公式が挙げる利点は、ダークで最初の表示がちらつくのを防げること、`light`と`dark`のほかにも配色を作れること、開発者ツールでどのテーマの値が使われているかが分かること、配色がブラウザのタブの間で同期されること、変数がページ全体から見えるのでMUIの外のCSSや道具からも使えること、画面の一部だけをダークにするためにテーマを入れ子にする必要が減ることです。

サーバーで描画するアプリでは、ライトとダークの両方の変数を書き出すぶんHTMLが大きくなり、最初の内容が出るまで（FCP）が少し長くなります。一方で、切り替えのときにスタイルシートを作り直さないため、ダークに切り替えたあとの操作できるまでの時間（TTI）は短くなります。`cssVariables: true`のテーマでは、ライトとダークを切り替えても`ThemeProvider`は描き直しをしません。描き直しが要るときは`<ThemeProvider forceThemeRerender>`にします。

### theme.varsで変数を参照する

CSS変数を有効にすると、テーマに`vars`が加わります。`theme.vars`はテーマと同じ形をしていて、それぞれの値が対応するCSS変数を指します。styledでは`theme.palette`の代わりに`theme.vars.palette`を使うのが公式の勧めです。

```tsx
import { styled } from '@mui/material/styles';

export const TaskRow = styled('li')(({ theme }) => ({
  padding: theme.spacing(1, 2),
  backgroundColor: theme.vars.palette.background.paper, // var(--mui-palette-background-paper)
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
}));
```

TypeScriptで`theme.vars`を使うには型の宣言が要ります。書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。`ThemeProvider`の外でも描かれる部品では、`(theme.vars || theme).palette.primary.main`のように、`vars`が無いときの値を用意します。MUIの外のCSSファイルからは`var(--mui-palette-primary-main)`のように直接参照できます。

半透明の色を作るために、`mainChannel`のような名前で、透明度を除いた色の数値だけを持つ値も書き出されます。使うときは`` `rgba(${theme.vars.palette.primary.mainChannel} / 0.12)` ``のように区切りを`/`にします。`,`で区切ると効きません。

## 利用者が切り替えられるようにする

`cssVariables`と`colorSchemes`の両方を有効にしただけでは、ライトとダークはCSSの`prefers-color-scheme`のメディアクエリで切り替わります。この形はサーバーでの描画でも追加の設定なしで動きますが、利用者が画面から切り替えることはできません。切り替えられるようにするには、`colorSchemeSelector`を指定します。

| 値 | `<html>`に付くもの | 書き出されるCSS |
| --- | --- | --- |
| `'class'` | クラス | `.light { ... }`、`.dark { ... }` |
| `'data'` | data属性 | `[data-light] { ... }`、`[data-dark] { ... }` |
| `'.theme-%s'`など | 指定した形のクラスか属性（`.`か`[]`で始める） | `.theme-light { ... }`、`.theme-dark { ... }` |

切り替えは`useColorScheme`の`mode`と`setMode`で行います。`mode`は`'light'`、`'dark'`、`'system'`のどれかです。

```tsx
import { createTheme, useColorScheme } from '@mui/material/styles';

export const theme = createTheme({
  colorSchemes: { light: true, dark: true },
  cssVariables: { colorSchemeSelector: 'class' },
});

export function TaskListModeSwitch() {
  const { mode, setMode } = useColorScheme();
  // 最初の描画ではmodeがundefinedになる。そのまま描くとサーバーとの描画の不一致が起きる
  if (!mode) {
    return null;
  }
  return (
    <select value={mode} onChange={(event) => setMode(event.target.value as 'light' | 'dark' | 'system')}>
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
```

Reactが画面を引き継いだあと（hydrationのあと）、`mode`は`'system'`になり、利用者の設定に従います。`mode`が`'system'`のときは、`systemMode`で実際にライトとダークのどちらになっているかが分かります。`'system'`以外のときの`systemMode`は`undefined`です。

### 保存先と既定のモード

`colorSchemes`を使うと、利用者が選んだモードはブラウザの`localStorage`に保存されます。ほかの場所に保存するときは、`get`、`set`、`subscribe`を持つ関数を`ThemeProvider`の`storageManager`に渡します。`storageManager={null}`にすると保存しなくなり、ページを読み込み直すたびに既定のモードに戻ります。

既定のモードは`'system'`で、初めて開いた利用者にはOSやブラウザの設定が使われます。変えるときは`<ThemeProvider theme={theme} defaultMode="dark">`のように`'light'`、`'dark'`、`'system'`のどれかを渡します。切り替えのときのトランジションを止めるには`disableTransitionOnChange`を付けます。ライトとダークの両方を持つテーマでは、サーバーとの描画の不一致を防ぐため`ThemeProvider`が2回描画します。ブラウザだけで動くアプリでは`noSsr`を付けると、この2回目の描画をしなくなります。

## 最初の表示で一瞬明るくなるのを防ぐ

サーバーで描画するアプリでは、サーバーは利用者が選んだモードを知りません。ダークを選んでいる利用者がページを読み込み直すと、一瞬ライトで描かれ、そのあとダークに変わります。これを防ぐ手順は次のとおりです。

1. コードから`theme.palette.mode === 'dark'`の分岐を無くし、`theme.applyStyles`に直す（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章）
2. `colorSchemeSelector`をメディアクエリ以外（`'class'`や`'data'`）にしているときは、`InitColorSchemeScript`を`<body>`の最初の子に置く。このスクリプトはReactより先に動き、利用者の設定に合うクラスや属性を`<html>`に付ける
3. `InitColorSchemeScript`の`attribute`を`colorSchemeSelector`と同じ値にし、`defaultMode`を変えたときは`ThemeProvider`と同じ値にする

Next.jsのApp Routerでは、ルートの`layout`に置きます。`<html>`に`suppressHydrationWarning`を付けないと、スクリプトが`<html>`を書き換えたことへの警告が出ます。

```tsx
// app/layout.tsx
import type { ReactNode } from 'react';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" />
        {props.children}
      </body>
    </html>
  );
}
```

Next.jsで使うときの全体の手順は「早わかり：アプリに組み込んで運用する」の章の「Next.jsで使う」にあります。`storageManager`で保存先を変えているときは、`InitColorSchemeScript`が読むため、`localStorage`への保存も残す必要があります。

画面の一部だけを常にダークにしたいときは、`colorSchemeSelector`で決めたクラスや属性をその要素に付けます。`'.mode-%s'`にしているなら、`mode-dark`のクラスを付けた要素の中の部品はダークで描かれます。

![見本「PartDark」の画面](/images/mui-complete-manual/book/tour-dark-mode-css-variables/PartDark.png =700x)

:::details PartDark.tsx（コード、56行）
```tsx:PartDark.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// この見本の外側のテーマは cssVariables: { colorSchemeSelector: 'data-theme' }。
// 要素に data-theme="dark" を付けると、その中の部品はダークの変数で描かれる
// （'.mode-%s' にしているなら className="mode-dark" を付ける）
const PARTS = ['light', 'dark'] as const;

// 2つの配色を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 色はCSS変数で参照する。data-themeを付けた要素の中では、その配色の値になる
const SchemeCard = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// ボタンとChipの並び
const Actions = styled(Stack)({ alignItems: 'center' });

export default function PartDark() {
  return (
    <Columns>
      {PARTS.map((scheme) => (
        <SchemeCard key={scheme} data-theme={scheme} spacing={1.5}>
          <Caption variant="caption">data-theme=&quot;{scheme}&quot;</Caption>
          <Typography variant="body1">Review the pull request</Typography>
          <Actions direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Chip label="In progress" color="primary" variant="outlined" />
          </Actions>
        </SchemeCard>
      ))}
    </Columns>
  );
}
```
:::

## native color

`cssVariables: { nativeColor: true }`にすると、テーマの色の計算をJavaScriptでなく、CSSの`color-mix()`と相対色で行うようになります。パレットに`oklch`、`oklab`、`display-p3`などの色空間の値や、`var(--colors-brand-primary)`のような外のCSS変数を書けるようになり、`theme.alpha()`、`theme.lighten()`、`theme.darken()`もCSSの式を返します。`main`から文字の色（`contrastText`）も自動で計算されます。新しいブラウザでしか動かない機能で、CSSとJavaScriptでは計算の方法が違うため、文字の色が以前の値と完全には一致しないことがあります。

## つまずきやすい点

- `cssVariables: true`のテーマで`theme.palette.mode`を見て色を分けると、JavaScriptから見えるテーマが切り替わらないため、ダークに切り替えてもライトの色のまま描かれます。サーバーで描画するアプリでは、ちらつきの原因にもなります
- `cssVariables`と`colorSchemes`だけを有効にし、`colorSchemeSelector`を指定しないままだと、配色はメディアクエリで決まり、利用者が画面から切り替える部品を置いても切り替えられません
- `useColorScheme`の`mode`が`undefined`の場合を扱わずに描くと、サーバーとの描画の不一致のエラーが出ることがあります
- `InitColorSchemeScript`の`attribute`や`defaultMode`が、テーマや`ThemeProvider`の値と違うと、スクリプトが付けたクラスにCSSが当たらず、ちらつきが残ります
- 色のチャンネルの値を`rgba(${...mainChannel}, 0.12)`のように`,`で区切ると、色になりません
- `createTheme`に`vars`を渡すとエラーになります。`vars`はMUIが作る値なので、自分の値には別の名前を使います

## 確かめ方

- ブラウザの開発者ツールで`<html>`の要素を選び、`--mui-palette-`で始まる変数が並んでいるかを見ます。切り替えたときに`<html>`のクラスかdata属性が変わることも確かめます
- Chromeの開発者ツールのRenderingで`prefers-color-scheme`を切り替え、`'system'`のときに配色が追従するかを見ます
- ダークを選んだ状態でページを読み込み直し、一瞬ライトで描かれないかを見ます。開発者ツールのApplicationで`localStorage`に選んだモードが残っていることも確かめます

## MUI公式のページ

- [Dark mode](https://mui.com/material-ui/customization/dark-mode/)
- [CSS theme variables - Overview](https://mui.com/material-ui/customization/css-theme-variables/overview/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [CSS theme variables - Configuration](https://mui.com/material-ui/customization/css-theme-variables/configuration/)
- [InitColorSchemeScript](https://mui.com/material-ui/react-init-color-scheme-script/)
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Theming](https://mui.com/material-ui/customization/theming/)

# テーマの型を広げる

## 何を扱うか

テーマに自分の色やvariantを足すと、JavaScriptでは動いても、TypeScriptでは型のエラーになります。MUIの型が、既定の値しか知らないためです。この章では、足した値を型に知らせる宣言を、場面ごとに説明します。テーマの値の決め方そのものは「早わかり：テーマ」の章の「テーマを作る」と「早わかり：テーマ」の章の「部品の既定値と見た目をテーマで決める」にあります。

## module augmentationとは何をすることか

TypeScriptでは、ほかのモジュールが公開しているinterfaceに、外からメンバーを足せます。これをmodule augmentationと呼びます。`declare module '@mui/material/styles' { interface ... }`と書くと、MUIの型定義の同じ名前のinterfaceに、書いたメンバーが加わります。MUIは、利用者が広げることを前提にしたinterface（名前が`Overrides`で終わるものなど）を用意していて、そこに足すと`createTheme`の引数や部品のpropsで新しい名前が使えるようになります。

MUIの型は、TypeScript 5以降で動きます。公式は`tsconfig.json`で少なくとも`noImplicitAny`、`noImplicitThis`、`strictNullChecks`、`allowSyntheticDefaultImports`を有効にし、できれば`"strict": true`にすることを勧めています。

## 場面ごとに広げるinterface

| 場面 | 宣言するモジュール | 広げるinterface |
| --- | --- | --- |
| paletteに色を足す | `@mui/material/styles` | `Palette`と`PaletteOptions` |
| 足した色をButtonの`color`に使う | `@mui/material/Button` | `ButtonPropsColorOverrides` |
| 既存の色に段階（`darker`など）を足す | `@mui/material/styles` | `PaletteColor`と`SimplePaletteColorOptions` |
| typographyにvariantを足す | `@mui/material/styles`と`@mui/material/Typography` | `TypographyVariants`と`TypographyVariantsOptions`、`TypographyPropsVariantOverrides` |
| 部品のvariantを足す | `@mui/material/Button`など | `ButtonPropsVariantOverrides`など |
| ブレークポイントを足す、替える | `@mui/material/styles` | `BreakpointOverrides` |
| テーマに自分の値を足す | `@mui/material/styles` | `Theme`と`ThemeOptions` |
| `theme.vars`を型で使う | `@mui/material/themeCssVarsAugmentation`をimportする | なし（importだけで有効になる） |
| `slotProps`に`data-*`属性を渡す | `@mui/material/utils` | `DataAttributesOverrides` |

`Theme`と`ThemeOptions`のように対になっているものは、両方に足します。`ThemeOptions`などの`Options`が付く側は`createTheme`に渡すときの型で、付かない側は作られたテーマ（`useTheme`やstyledで受け取る`theme`）の型です。

## 場面ごとの宣言

### paletteに色を足し、Buttonの`color`で使う

完了を表す色`done`を足し、`<Button color="done">`で使えるようにします。自分で足した色は、`light`、`dark`、`contrastText`が自動では作られません。すべて書くか、`augmentColor`で`main`から作ります。

```tsx
// theme.ts
import { green } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette { done: Palette['primary'] }
  interface PaletteOptions { done?: PaletteOptions['primary'] }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides { done: true }
}

const base = createTheme();
export const theme = createTheme(base, {
  palette: { done: base.palette.augmentColor({ color: { main: green[700] }, name: 'done' }) },
});
```

使う側は`<Button color="done" variant="contained">Mark as done</Button>`と書けます。`Palette`だけを広げると、`theme.palette.done`は使えても、Buttonの`color`には渡せません。部品ごとの`...PropsColorOverrides`も広げます。既存の色に段階を足すときは、`PaletteColor`と`SimplePaletteColorOptions`に`darker?: string`のように足します。

### typographyにvariantを足す

タスクの名前に使うvariant`taskTitle`を足します。テーマ側の型（`TypographyVariants`）と、Typographyの`variant`に渡せる値（`TypographyPropsVariantOverrides`）の両方を宣言します。`TypographyPropsVariantOverrides`で既定のvariantを`false`にすると、そのvariantを型の上で使えなくできます。variantを使う理由は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章にあります。

```tsx
// theme.ts
import type { CSSProperties } from 'react';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants { taskTitle: CSSProperties }
  interface TypographyVariantsOptions { taskTitle?: CSSProperties }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides { taskTitle: true }
}

export const theme = createTheme({
  typography: { taskTitle: { fontSize: '1rem', fontWeight: 600 } },
  components: { MuiTypography: { defaultProps: { variantMapping: { taskTitle: 'h3' } } } },
});
```

### 部品のvariantを足す

テーマの`components`に新しい`variant`の見た目を登録したら、その名前を部品の`...PropsVariantOverrides`に足します。Buttonなら`ButtonPropsVariantOverrides`に`taskAction: true`のように書きます。テーマ側の書き方と、Chipでの例は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「何度も出てくる見た目は、テーマのvariantsにまとめる」の章にあります。

### ブレークポイントを足す、替える

ブレークポイントの値を変えるときは、すべてのキーを書きます。名前を替えるときは、`BreakpointOverrides`で使わない既定の名前を`false`にし、新しい名前を`true`にします。

```tsx
// theme.ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false; sm: false; md: false; lg: false; xl: false;
    phone: true; tablet: true; desktop: true;
  }
}

export const theme = createTheme({
  breakpoints: { values: { phone: 0, tablet: 640, desktop: 1024 } },
});
```

### テーマに自分の値を足す

`palette`の外に自分の値を置くときは、`Theme`と`ThemeOptions`を広げます。`vars`はMUIが使う名前なので、自分の値には使えません。styledなどでは`theme.taskStatus.overdue`のように読めます。

```tsx
// theme.ts
import { red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme { taskStatus: { overdue: string } }
  interface ThemeOptions { taskStatus?: { overdue?: string } }
}

export const theme = createTheme({ taskStatus: { overdue: red[700] } });
```

### theme.varsを型で使う

`cssVariables: true`のテーマで`theme.vars`を使うには、次のimportを書きます。公式は、このimportを`tsconfig.json`に含まれるどのファイルに書いてもよいとしています。`colorSchemes`の`palette`に自分の値を足したときは、上の`Palette`と`PaletteOptions`を同じように広げます。`theme.vars`がどういう値かは「早わかり：テーマ」の章の「ダークモードとCSS変数のテーマ」にあります。

```tsx
import type {} from '@mui/material/themeCssVarsAugmentation';
import { styled } from '@mui/material/styles';

export const TaskRow = styled('li')(({ theme }) => ({
  backgroundColor: theme.vars.palette.background.paper,
}));
```

宣言を置くファイルについて、公式のページに書かれているのは、`themeCssVarsAugmentation`のimportは`tsconfig.json`に含まれるファイルならどこでもよい、という点だけです。`declare module`の宣言を置くファイルの決まりは書かれていません。この章では、値と型を並べて見られるよう、`theme.ts`に`createTheme`とまとめています。

## componentを替えたときの型

`styled()`でMUIの部品を包むと、TypeScriptの制限で、作った部品に`component`を渡したときの型がうまく推論されないことがあります。公式は、作った部品を元の部品の型にキャストする書き方を示しています。

```tsx
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

export const TaskLinkButton = styled(Button)(({ theme }) => ({
  gap: theme.spacing(1),
})) as typeof Button;
```

キャストしたあとは`<TaskLinkButton component="a" href="/tasks">Tasks</TaskLinkButton>`のように書けます。MUIの部品を自分の部品で包む方法は「早わかり：画面を作る」の章の「部品を組み合わせる」にあります。styledで新しいpropsを足すときの型は、公式のTypeScriptのページには書かれていません。

## つまずきやすい点

- `Palette`だけを広げて`PaletteOptions`を広げないと、`createTheme`に新しい色を渡すところで型のエラーになります。逆に`PaletteOptions`だけだと、`theme.palette.done`を読むところでエラーになります。部品の`color`に渡すには、部品ごとの`...PropsColorOverrides`も要ります
- 自分で足した色は`light`や`dark`が自動では作られません。型の上では`Palette['primary']`なので`theme.palette.done.dark`と書けますが、`main`だけを渡していると値がありません。`augmentColor`を使うか、すべて書きます
- 公式は、ブレークポイントの値を変えるときはすべてのキーを書くよう求めています。名前を替えたときに既定の名前を`false`にし忘れると、使わない`xs`などが型の上で使えるまま残ります
- `theme.vars`の型は既定では有効になっていません。`themeCssVarsAugmentation`をimportしないと、`theme.vars`は省略可能な型のままなので、`theme.vars.palette`と書くところで`undefined`かもしれないというエラーになります

## 確かめ方

- `tsc --noEmit`で型の検査を通します。宣言が効いていることは、わざと使えない名前を書いて確かめられます。`// @ts-expect-error`を付けた行で`<Button color="notDefined">`と書き、検査が通れば、型が既定にない名前を拒んでいることが分かります。足した名前（`done`など）には付けずに通ることを確かめます
- 宣言を消して`tsc --noEmit`を実行すると、足した名前を使っている箇所がエラーになり、宣言がどこに効いているかが分かります

## MUI公式のページ

- [TypeScript](https://mui.com/material-ui/guides/typescript/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Typography](https://mui.com/material-ui/customization/typography/)
- [Themed components](https://mui.com/material-ui/customization/theme-components/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [Breakpoints](https://mui.com/material-ui/customization/breakpoints/)
- [Theming](https://mui.com/material-ui/customization/theming/)

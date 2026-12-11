---
title: 部品の既定値と見た目をテーマで決める
---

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

{{demo tour-theme-components/DefaultProps}}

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

{{demo tour-theme-components/ChipAndCard}}

テーマの値を使うときは、上のようにテーマを2回に分けて作り、1回めのテーマの値を2回めで参照します。公式は、`styleOverrides`の中で`theme.unstable_sx`を使ってsxの書き方をする方法も示していますが、テーマの中でのsxは実験的な機能という扱いです。

状態に応じた見た目は、`.Mui-disabled`や`.Mui-selected`のような状態のクラスで書きます。公式は、状態のクラスだけを対象にするとすべての部品に影響するので、必ず部品のクラスと組み合わせるよう求めています。`styleOverrides`の中では、上の例のように`&.Mui-disabled`と書くと、そのスロットの要素に限られます。使える状態のクラスは`.Mui-active`、`.Mui-checked`、`.Mui-disabled`、`.Mui-error`、`.Mui-expanded`、`.Mui-focused`、`.Mui-focusVisible`、`.Mui-selected`などです。

## variantsでpropsに応じた見た目を決める

propsの値に応じた見た目は、スロットの中に`variants`の配列を書き、`props`と`style`の組で指定します。`props`が一致したときに`style`が当たります。`props`には関数も渡せるので、「`color`が`secondary`でない」のような条件も書けます。配列の後ろにあるものほど優先されます。前の節の例では、`variant="outlined"`のCardだけ枠が太くなります。

以前の書き方の`root: ({ ownerState, theme }) => ({ ... })`のように、関数で`ownerState`を受け取る形は非推奨になり、`variants`に置き換えるよう案内されています。

新しいvariantの名前を足す方法と、どの見た目をvariantsにまとめるかの判断は[何度も出てくる見た目は、テーマのvariantsにまとめる](theme-variants.md)にあります。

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

テーマの側では、`components.MuiTaskSummary`に`defaultProps`（たとえば`variant: 'outlined'`）や`styleOverrides`（`root`、`count`）を書けます。TypeScriptでは、`ComponentNameToClassKey`・`ComponentsPropsList`・`Components`の3つに型を足す必要があります。書き方は[テーマの型を広げる](theme-typescript.md)にあります。

## 公式の4段階との対応

公式の「How to customize」は、見た目を変える方法を、狭い範囲から広い範囲の順に4つ挙げています。この章が扱うのは3つめです。どれを選ぶかの判断は[sx・styled・テーマの使い分け](choosing.md)にあります。

| 公式の段階 | 主な道具 | この本の章 |
| --- | --- | --- |
| 1. One-off customization | `sx`、`className` | [1か所だけの調整はsxのまま残す](one-off-sx.md) |
| 2. Reusable component | `styled()` | [ループの中のsxは、名前の付いたstyledの部品にする](loop-sx-to-styled.md) |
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

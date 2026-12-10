---
title: 画面の幅で見た目を変える
---

## 何を扱うか

MUIは、画面の幅の区切り（ブレークポイント）をテーマに持っています。この章は、既定のブレークポイント、propsとstyledでブレークポイントごとに値を変える書き方、JavaScriptで幅を調べるuseMediaQuery、親の入れ物の幅で切り替えるコンテナクエリ、ブレークポイントを自分で決める方法を説明します。

## 既定のブレークポイント

ブレークポイントの名前ごとに、その区切りが始まる画面の幅が決まっています。たとえば`md`は「画面の幅が900px以上、1200px未満」の区切りを指します。

| 名前 | 始まる幅 |
| --- | --- |
| xs | 0px |
| sm | 600px |
| md | 900px |
| lg | 1200px |
| xl | 1536px |

## propsにブレークポイントごとの値を渡す

StackとGridのpropsには、ブレークポイントの名前をキーにしたオブジェクトを渡せます。値は、その幅以上のすべての幅に当たり、大きいブレークポイントの値が小さいほうの値を上書きします。

```tsx
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

type Summary = { label: string; value: number };

export function TaskSummary({ summaries }: { summaries: Summary[] }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }}>
      <Typography variant="h5" component="h1">Tasks</Typography>
      <Grid container spacing={{ xs: 1, md: 2 }}>
        {summaries.map((summary) => (
          <Grid key={summary.label} size={{ xs: 12, sm: 4 }}>
            <Paper>
              <Typography variant="overline">{summary.label}</Typography>
              <Typography variant="h4">{summary.value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
```

`size={{ xs: 12, sm: 4 }}`は、600px未満では12列ぶん（1枚で1行）、600px以上では4列ぶん（3枚で1行）になります。Gridでこの書き方ができるpropsは、`size`、`columns`、`columnSpacing`、`direction`、`rowSpacing`、`spacing`、`offset`です。Stackでは`direction`と`spacing`です。

## styledの中でブレークポイントを使う

styledの中では、`theme.breakpoints`の関数でメディアクエリの文字列を作り、オブジェクトのキーにします。

| 関数 | 当たる幅 |
| --- | --- |
| `up('md')` | 900px以上（900pxを含む） |
| `down('md')` | 900px未満（900pxを含まない） |
| `only('md')` | 900px以上、1200px未満 |
| `not('md')` | 900px未満と、1200px以上 |
| `between('sm', 'md')` | 600px以上、900px未満 |

```tsx
import { styled } from '@mui/material/styles';

export const TaskBoard = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(2),
  [theme.breakpoints.up('md')]: { gridTemplateColumns: '1fr 1fr' },
}));
```

`up`、`down`、`between`には、名前の代わりにpxの数も渡せます。`down('md')`が900pxを含まないのは、テーマの`breakpoints.step`（既定は5）のぶん小さい幅で区切るためです。公式の例では、`down(500)`が`(max-width: 499.95px)`になります。

## useMediaQueryで幅を調べる

CSSだけでは足りず、描く部品の組み立てそのものを幅で変えたいときは、`useMediaQuery`を使います。引数はCSSのメディアクエリの文字列か、テーマを受け取って文字列を返す関数です。

```tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import type { Theme } from '@mui/material/styles';

type Task = { id: string; name: string; done: boolean };

export function TaskPreview({ tasks }: { tasks: Task[] }) {
  // 狭い画面では、描く行の数そのものを減らす
  const wide = useMediaQuery((theme: Theme) => theme.breakpoints.up('md'));
  const visible = wide ? tasks : tasks.slice(0, 3);

  return (
    <Stack spacing={1}>
      {visible.map((task) => (
        <Typography key={task.id} variant="body1">{task.name}</Typography>
      ))}
    </Stack>
  );
}
```

テーマを受け取る関数の書き方には既定のテーマがありません。親にThemeProviderが必要です。印刷用の`'print'`を渡す書き方は使えず、公式は`sx`の`displayPrint`を使うよう案内しています。

### サーバーで描くとき

サーバーには`window.matchMedia()`が無いので、最初の描画では`defaultMatches`（既定は`false`）を返し、ブラウザでもう一度描き直します。2回描くぶん遅くなります。値をブラウザでしか使わないなら`{ noSsr: true }`を渡すと、この2回目を省けます。テーマの`components.MuiUseMediaQuery.defaultProps`に書けば全体に効きます。`createRoot()`だけで描くアプリでは`noSsr`は効果がありません。

公式は、サーバーで描くこととブラウザのメディアクエリは根本から相いれず、対応は部分的にしかできないと書いています。そのうえで、先にCSSのメディアクエリで済ませるよう勧めています。挙げている代わりの手段は、Boxの`display`、`theme.breakpoints.up()`、`sx`です。どうしても要るときは、サーバーでuser agentなどから画面の幅を推し量り、`ssrMatchMedia`に自前の`matchMedia`を渡します。ブラウザにも同じものを渡さないと、描いた結果が食い違います。

## コンテナクエリ

メディアクエリは画面の幅で切り替えますが、コンテナクエリは親の入れ物の幅で切り替えます。同じ部品を広い本文と狭い横のパネルの両方に置くときに使えます。`theme.containerQueries`には`theme.breakpoints`と同じ関数があります。

```tsx
import { styled } from '@mui/material/styles';

// 祖先のどれかにcontainer-typeが要る
export const TaskPanel = styled('section')({ containerType: 'inline-size' });

export const TaskRowBody = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  // TaskPanelの幅が600px以上なら横に並べる
  [theme.containerQueries.up('sm')]: { flexDirection: 'row' },
}));
```

{{demo tour-responsive/ContainerQuery}}

`theme.containerQueries.up('sm')`は`@container (min-width: 600px)`になります。名前を付けた入れ物を指すときは`theme.containerQueries('sidebar').up('500px')`と書き、`@container sidebar (min-width: 500px)`になります。`sx`では、テーマを参照せずに`@<幅>`か`@<幅>/<名前>`と書けます。`<Box sx={{ p: { '@': 1, '@sm': 2 } }}>`は、入れ物の幅が600px以上で余白を広げます。

## ブレークポイントを自分で決める

テーマの`breakpoints.values`に、名前とその区切りが始まる幅を書きます。名前も数も自由です。既定の値の一部だけを変えるときも、すべての名前を書く必要があります。

```tsx
import { createTheme } from '@mui/material/styles';

// TypeScriptでは、新しい名前を足し、使わない既定の名前を外す
declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false; sm: false; md: false; lg: false; xl: false;
    mobile: true; tablet: true; laptop: true; desktop: true;
  }
}

export const theme = createTheme({
  breakpoints: {
    values: { mobile: 0, tablet: 640, laptop: 1024, desktop: 1200 },
  },
});
```

決めた名前は、Gridの`size={{ mobile: 12, tablet: 6 }}`のように、ブレークポイントごとの値を書くすべての場所で使えます。TypeScriptでは、上の例のように`BreakpointOverrides`を広げないと、新しい名前が型のエラーになります。宣言の書き方は[テーマの型を広げる](theme-typescript.md)にあります。

## つまずきやすい点

- `down('md')`は900pxを含みません。900pxちょうどの画面では`down('md')`は当たらず、`up('md')`が当たります
- 表示を出し分けるだけのことに`useMediaQuery`を使うと、サーバーで描くアプリでは最初の描画が`defaultMatches`の値で行われ、ブラウザでもう一度描き直されます。公式はCSSのメディアクエリを先に使うよう勧めているので、CSSで済むならpropsのオブジェクトか`theme.breakpoints`で書きます
- コンテナクエリは、祖先に`container-type`が無いと当たりません
- `sx`のコンテナクエリで`'@40em'`と`'@50'`のように単位を混ぜると、並び順が正しく決まりません。単位をそろえます

## 確かめ方

- ブラウザの開発者ツールで画面の幅を599px、600px、899px、900pxに変え、区切りの前後で見た目が切り替わるかを見ます
- コンテナクエリは、画面の幅ではなく入れ物の幅を変えて確かめます。開発者ツールで要素を選ぶと、`@container`の規則が当たっているかが分かります
- `useMediaQuery`を使う部品のテストでは、jsdomに`matchMedia`が無いので`window.matchMedia`を自前で用意します。公式はcss-mediaqueryで代わりを作る方法を示しています

## MUI公式のページ

- [Breakpoints](https://mui.com/material-ui/customization/breakpoints/)
- [Responsive UI](https://mui.com/material-ui/guides/responsive-ui/)
- [useMediaQuery](https://mui.com/material-ui/react-use-media-query/)
- [Container queries](https://mui.com/material-ui/customization/container-queries/)
- [Grid](https://mui.com/material-ui/react-grid/)
- [Stack](https://mui.com/material-ui/react-stack/)

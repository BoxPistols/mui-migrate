---
title: Box・Stack・Grid・Containerで並べる
---

## 何を扱うか

MUIには、部品を並べるための入れ物が4つあります。Box、Stack、Grid、Containerです。この章は、それぞれの役割と使い分け、よく使うprops、Gridの古い書き方からの移り方を説明し、最後にタスク一覧の画面を組みます。画面の幅で並べ方を変える書き方は[画面の幅で見た目を変える](responsive.md)で扱います。

## 4つの入れ物の使い分け

| 部品 | 使う場面 | 主なprops |
| --- | --- | --- |
| Stack | 縦か横の1方向に並べる | `direction`、`spacing`、`divider`、`useFlexGap` |
| Grid | 列に分けて2次元に並べる | `container`、`size`、`spacing`、`offset`、`columns` |
| Container | ページの内容の幅を決め、横の中央に置く | `maxWidth`、`fixed`、`disableGutters` |
| Box | どれにも当たらない入れ物 | `component`、`sx` |

公式のStackのページは、Stackを1次元の並び、Gridを縦と横の両方を扱う2次元の並びに使うものとしています。Boxのページは、Containerを画面の大枠に、Stackを1次元の並びに、Paperを浮いた面に使う部品として挙げ、Boxは`<div>`と同じように用途を決めない入れ物だと説明しています。

## Stack

Stackは、直下の子を縦か横に並べます。既定の`direction`は`column`で、縦に積みます。横に並べるときは`direction="row"`にします。

- `spacing`は子の間の間隔です。数（小数も可）か文字列を渡し、`theme.spacing()`で長さに変わります
- `divider`は子と子の間に入れる要素です。Dividerの部品と組み合わせます。横に並べるときは`<Divider orientation="vertical" flexItem />`を渡します
- `useFlexGap`を付けると、間隔をCSSのflexboxの`gap`で付けます。付けないときは、子を選ぶCSSのセレクタで余白を付けます

`useFlexGap`を付けない既定の書き方では、子に付けたmarginが効きません。公式は、この制限を外すには`useFlexGap`を付けるよう説明しています。すべてのStackで使うときは、テーマの`components.MuiStack.defaultProps`に`useFlexGap: true`を書けます。テーマで既定値を決める方法は[部品の既定値と見た目をテーマで決める](theme-components.md)にあります。

## Grid

Gridは列を数えて並べる部品です。公式のページには次のことが書かれています。

- 内部はCSS Gridではなく、CSSのFlexboxで組まれています
- Gridは常に並べられる側（item）です。`container`を付けると、子を並べる側にもなります
- 列の数は既定で12です。子の`size`に1から12の整数を渡し、何列ぶんを使うかを決めます。`size={6}`は親の幅の半分です
- `spacing`は子の間の間隔で、CSSの`gap`で付けます。縦と横を別にするときは`rowSpacing`と`columnSpacing`を使います
- `size="grow"`は残りの幅を分け合い、`size="auto"`は中身の幅に合わせます
- `offset`は子を右へ寄せます。数を渡すとその列数だけ右へずれ、`"auto"`を渡すと右端に寄ります
- `columns`で列の数を変えられます。`container`の直下にある`container`は、親の`columns`と`spacing`を受け継ぎます

行をまたぐ配置と、子を空いた場所へ自動で置く機能はありません。公式は、それが要るならCSS Gridを使うよう勧めています。

{{demo tour-layout/GridSizes}}

### 古い書き方との違い

v7で、古いGridは`GridLegacy`という名前になり、非推奨になりました。今の`Grid`へ移るときの違いは次のとおりです。

| 古い書き方（GridLegacy） | 今の書き方（Grid） |
| --- | --- |
| `import Grid from '@mui/material/GridLegacy'` | `import Grid from '@mui/material/Grid'` |
| `<Grid item zeroMinWidth>` | `<Grid>`（`item`と`zeroMinWidth`は無くなった） |
| `<Grid xs={12} sm={6}>` | `<Grid size={{ xs: 12, sm: 6 }}>` |
| `<Grid xs={6}>` | `<Grid size={6}>` |
| `<Grid xs>` | `<Grid size="grow">` |

公式は、sizeのpropsを書き換えるcodemodとして`npx @mui/codemod@latest v7.0.0/grid-props <path/to/folder>`を示しています。importを先に書き換えておく必要があります。`styled(Grid)`や、Gridを包んだ自前の部品はcodemodの対象外なので、手で直します。

今のGridは、CSS変数を使っていてクラスのセレクタの詳細度の問題がなく、負のmarginを使わないので親からはみ出しません。

## Container

Containerは内容を横の中央に置き、幅の上限を決めます。

- `maxWidth`は幅の上限です。`'xs'`から`'xl'`までのブレークポイントの名前か、`false`か、文字列を渡します。既定は`'lg'`で、`false`にすると上限を外します
- `fixed`を付けると、幅の上限が、今のブレークポイントの最小の幅に合わせて段階的に変わります。既定は付けない状態で、幅は画面に合わせて連続して変わります
- `disableGutters`を付けると、左右の内側の余白を外します

入れ子にもできますが、公式は、多くの画面では入れ子にする必要は無いとしています。

## Box

Boxは、既定で`<div>`として描かれる入れ物です。`component`で描く要素を変えられます。`component="section"`と書けば`<section>`になります。`sx`を受け取り、`bgcolor: 'primary.main'`のようにテーマの値を参照できます。この本では、`sx`は1か所だけの小さな調整に使い、くり返す見た目は名前を付けたstyledの部品に、どの画面でも同じ見た目はテーマに書きます。理由と判断の基準は[sx・styled・テーマの使い分け](choosing.md)にあります。

## タスク一覧の画面を組む

見出しとボタンを横に並べ、集計のカードを3列に並べ、その下にタスクを縦に並べます。

```tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Task = { id: string; name: string; progress: number; done: boolean };

// 集計のカードは3つ並ぶので、余白はstyledの部品に持たせる
const SummaryCard = styled(Paper)(({ theme }) => ({ padding: theme.spacing(2) }));

function TaskRow({ task }: { task: Task }) {
  return (
    <Stack direction="row" spacing={2}>
      <Typography variant="body1">{task.name}</Typography>
      <Typography variant="body2">{task.done ? 'Done' : `${task.progress}%`}</Typography>
    </Stack>
  );
}

export function TaskList({ tasks }: { tasks: Task[] }) {
  const doneCount = tasks.filter((task) => task.done).length;
  const summaries = [
    { label: 'Tasks', value: tasks.length },
    { label: 'In progress', value: tasks.length - doneCount },
    { label: 'Done', value: doneCount },
  ];

  return (
    <Container maxWidth="md">
      <Stack spacing={3}>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" component="h1">Tasks</Typography>
          <Button variant="contained">Add task</Button>
        </Stack>
        <Grid container spacing={2}>
          {summaries.map((summary) => (
            <Grid key={summary.label} size={4}>
              <SummaryCard>
                <Typography variant="overline">{summary.label}</Typography>
                <Typography variant="h4">{summary.value}</Typography>
              </SummaryCard>
            </Grid>
          ))}
        </Grid>
        <Box component="section" aria-label="Task list">
          <Stack spacing={1} divider={<Divider />}>
            {tasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}
```

{{demo tour-layout/TaskListScreen}}

見出しの行は横の1方向なのでStack、集計のカードは列に分けるのでGrid、ページの幅はContainer、一覧を`<section>`にするだけの入れ物はBoxにしています。画面が狭いときにカードを縦に積むには、`size`に幅ごとの値を渡します。書き方は[画面の幅で見た目を変える](responsive.md)にあります。

## つまずきやすい点

- Stackの子に`sx={{ marginTop: 4 }}`のようなmarginを付けても、`useFlexGap`が無いと効きません
- 横に並べたStackの中で`<Typography noWrap>`を使うと、長い文字が入れ物からはみ出します。flexの子の既定の`min-width: auto`が原因で、文字を包む側に`minWidth: 0`を付けると収まります
- Gridに`direction="column"`や`direction="column-reverse"`を渡す書き方は使えません。縦に積むときは、Gridの子の中にStackを置きます
- GridLegacyから移ると、`container`のGridが親の幅いっぱいに広がらなくなることがあります。公式は`sx={{ width: '100%' }}`か、親がflexなら`sx={{ flexGrow: 1 }}`を付けるよう説明しています
- `<Grid item xs={6}>`のまま今の`Grid`に変えると、`item`と`xs`は効きません。`size`に書き換えます
- `container`のGridは、Gridの子を包むための入れ物です。子の中身を中央に寄せたいときは、`container`ではなく、子のGridの`sx`に`display: 'flex'`と`justifyContent`、`alignItems`を書きます

## 確かめ方

- ブラウザの開発者ツールでStackを選び、子の間隔が`gap`（`useFlexGap`あり）か、子のmargin（なし）かを見ます
- Gridの子の幅が、`size`の列数どおりの割合になっているかを見ます。`size={4}`なら親の3分の1です
- Containerの幅の上限が`maxWidth`のブレークポイントの幅になっているかを、画面の幅を変えながら見ます
- GridLegacyから移したあとは、`item`、`zeroMinWidth`、`xs={`などが残っていないかを検索します

## MUI公式のページ

- [Box](https://mui.com/material-ui/react-box/)
- [Stack](https://mui.com/material-ui/react-stack/)
- [Grid](https://mui.com/material-ui/react-grid/)
- [Container](https://mui.com/material-ui/react-container/)
- [Container API](https://mui.com/material-ui/api/container/)
- [Upgrade to Grid v2](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)

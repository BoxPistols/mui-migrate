---
title: "早わかり：レイアウトとレスポンシブ"
---

# Box・Stack・Grid・Containerで並べる

## 何を扱うか

MUIには、部品を並べるための入れ物が4つあります。Box、Stack、Grid、Containerです。この章は、それぞれの役割と使い分け、よく使うprops、Gridの古い書き方からの移り方を説明し、最後にタスク一覧の画面を組みます。画面の幅で並べ方を変える書き方は「早わかり：レイアウトとレスポンシブ」の章の「画面の幅で見た目を変える」で扱います。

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

`useFlexGap`を付けない既定の書き方では、子に付けたmarginが効きません。公式は、この制限を外すには`useFlexGap`を付けるよう説明しています。すべてのStackで使うときは、テーマの`components.MuiStack.defaultProps`に`useFlexGap: true`を書けます。テーマで既定値を決める方法は「早わかり：テーマ」の章の「部品の既定値と見た目をテーマで決める」にあります。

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

```html-embed
<div class="mui-demo"><div class="x1"><div class="x0"><div class="x2"><div class="x3"><span class="x4">size=6</span></div></div><div class="x2"><div class="x3"><span class="x4">size=6</span></div></div><div class="x5"><div class="x3"><span class="x4">size=4</span></div></div><div class="x5"><div class="x3"><span class="x4">size=4</span></div></div><div class="x5"><div class="x3"><span class="x4">size=4</span></div></div><div class="x6"><div class="x3"><span class="x4">size="auto"</span></div></div><div class="x7"><div class="x3"><span class="x4">size="grow"</span></div></div><div class="x8"><div class="x3"><span class="x4">size=3 offset=3</span></div></div><div class="x9"><div class="x3"><span class="x4">offset="auto"</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%}.x2,.x5,.x8,.x9{flex-grow:0;flex-basis:auto}.x2{width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.x5{width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.x8,.x9{width:calc(100% * 3 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 3) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.x8{margin-left:calc(100% * 3 / var(--Grid-parent-columns) + var(--Grid-parent-columnSpacing) * 3 / var(--Grid-parent-columns))}.x9{margin-left:auto}.x3{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);padding:var(--mui-spacing) calc(1.5 * var(--mui-spacing))}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x6{flex-basis:auto;flex-grow:0;flex-shrink:0;max-width:none;width:auto;min-width:0;box-sizing:border-box}.x7{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.x0 > *{--Grid-parent-columns:12}.x0 > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:GridSizes.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 列の幅が見えるように、枠を付けたマス
const CellPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
}));

const CellLabel = styled(Typography)({ fontFamily: 'monospace' });

function Cell({ children }: { children: ReactNode }) {
  return (
    <CellPaper variant="outlined">
      <CellLabel variant="caption">{children}</CellLabel>
    </CellPaper>
  );
}

// 12列を、sizeとoffsetで分ける
export default function GridSizes() {
  return (
    <Box sx={{ width: '100%' }}>
      <Grid container spacing={2}>
        <Grid size={6}><Cell>size=6</Cell></Grid>
        <Grid size={6}><Cell>size=6</Cell></Grid>
        <Grid size={4}><Cell>size=4</Cell></Grid>
        <Grid size={4}><Cell>size=4</Cell></Grid>
        <Grid size={4}><Cell>size=4</Cell></Grid>
        <Grid size="auto"><Cell>size=&quot;auto&quot;</Cell></Grid>
        <Grid size="grow"><Cell>size=&quot;grow&quot;</Cell></Grid>
        <Grid size={3} offset={3}><Cell>size=3 offset=3</Cell></Grid>
        <Grid size={3} offset="auto"><Cell>offset=&quot;auto&quot;</Cell></Grid>
      </Grid>
    </Box>
  );
}
```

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

Boxは、既定で`<div>`として描かれる入れ物です。`component`で描く要素を変えられます。`component="section"`と書けば`<section>`になります。`sx`を受け取り、`bgcolor: 'primary.main'`のようにテーマの値を参照できます。この本では、`sx`は1か所だけの小さな調整に使い、くり返す見た目は名前を付けたstyledの部品に、どの画面でも同じ見た目はテーマに書きます。理由と判断の基準は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「sx・styled・テーマの使い分け」の章にあります。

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

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><div class="x4"><h1 class="x5">Tasks</h1><span class="x0" role="button" style="text-align: center;">Add task</span></div><div class="x1"><div class="x6"><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><span class="x8">Tasks</span><h4 class="x9">3</h4></div></div><div class="x6"><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><span class="x8">In progress</span><h4 class="x9">2</h4></div></div><div class="x6"><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><span class="x8">Done</span><h4 class="x9">1</h4></div></div></div><section aria-label="Task list"><div class="xa"><div class="xb"><p class="xc">Write the release notes</p><p class="xd">40%</p></div><hr class="xe"><div class="xb"><p class="xc">Review the pull request</p><p class="xd">Done</p></div><hr class="xe"><div class="xb"><p class="xc">Fix the login bug</p><p class="xd">10%</p></div></div></section></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;margin-left:auto;box-sizing:border-box;margin-right:auto;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}.x3,.xa,.xb,.x4{display:flex}.x3,.xa{flex-direction:column}.xb,.x4{flex-direction:row}.x4{justify-content:space-between;align-items:center}.x5,.x8,.x9,.xc,.xd,.xe{margin:0}.x5,.x8,.x9,.xc,.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:1.5rem;line-height:1.334;letter-spacing:0em}.x8{font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase}.x9{font-size:2.125rem;line-height:1.235;letter-spacing:0.00735em}.xc{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xd{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xe{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x6{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:calc(2 * var(--mui-spacing))}.x1 > *{--Grid-parent-columns:12}.x1 > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x2{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:900px){.x2{max-width:900px}}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.x4>:not(style):not(style){margin:0}.x4>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.xa>:not(style):not(style){margin:0}.xa>:not(style)~:not(style){margin-top:var(--mui-spacing)}.xb>:not(style):not(style){margin:0}.xb>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

:::details TaskListScreen.tsx（コード、67行）
```tsx:TaskListScreen.tsx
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

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
];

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

// 章のTaskListに、3件のタスクを渡して描いたもの
export default function TaskListScreen() {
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
:::

見出しの行は横の1方向なのでStack、集計のカードは列に分けるのでGrid、ページの幅はContainer、一覧を`<section>`にするだけの入れ物はBoxにしています。画面が狭いときにカードを縦に積むには、`size`に幅ごとの値を渡します。書き方は「早わかり：レイアウトとレスポンシブ」の章の「画面の幅で見た目を変える」にあります。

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

# 画面の幅で見た目を変える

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

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" style="--frame-width: 660px;"><span class="x2">TaskPanel 660px</span><div class="x3"><section class="x4"><div class="x5"><p class="x6">Review the pull request</p><p class="x7">Due tomorrow</p><div><div class="x8"><span class="x9">In progress</span></div></div></div></section></div></div><div class="x1" style="--frame-width: 260px;"><span class="x2">TaskPanel 260px</span><div class="x3"><section class="x4"><div class="x5"><p class="x6">Review the pull request</p><p class="x7">Due tomorrow</p><div><div class="x8"><span class="x9">In progress</span></div></div></div></section></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x5{display:flex;flex-direction:column}.x0{width:100%}.x5{gap:var(--mui-spacing)}.x1{width:var(--frame-width);max-width:100%}.x2,.x6,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:calc(0.5 * var(--mui-spacing));font-family:monospace;color:var(--mui-palette-text-secondary)}.x6{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1}.x7{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.x3{padding:calc(1.5 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:4px}.x4{container-type:inline-size}.x8{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x9{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}@container (min-width:600px){.x5{flex-direction:row}}</style>
```

:::details ContainerQuery.tsx（コード、70行）
```tsx:ContainerQuery.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 祖先のどれかにcontainer-typeが要る
const TaskPanel = styled('section')({ containerType: 'inline-size' });

const TaskRowBody = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  // TaskPanelの幅が600px以上なら横に並べる
  [theme.containerQueries.up('sm')]: { flexDirection: 'row' },
}));

// 横に並んだとき、残りの幅を名前が取る
const TaskName = styled(Typography)({ flex: 1 });

// 入れ物の幅を見本ごとに変える。幅はCSS変数で受け取る
const Frame = styled('div')({ width: 'var(--frame-width)', maxWidth: '100%' });

// 入れ物の範囲が分かるようにする枠
const FrameBorder = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(0.5),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

function Row() {
  return (
    <TaskRowBody>
      <TaskName variant="body1">Review the pull request</TaskName>
      <Typography variant="body2" color="textSecondary">Due tomorrow</Typography>
      <div>
        <Chip label="In progress" size="small" />
      </div>
    </TaskRowBody>
  );
}

// 同じ部品を、幅660pxの入れ物と幅260pxの入れ物に置く。切り替えるのは画面の幅でなく入れ物の幅
export default function ContainerQuery() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {[660, 260].map((width) => (
        <Frame key={width} style={{ '--frame-width': `${width}px` } as CSSProperties}>
          <Caption variant="caption">TaskPanel {width}px</Caption>
          <FrameBorder>
            <TaskPanel>
              <Row />
            </TaskPanel>
          </FrameBorder>
        </Frame>
      ))}
    </Stack>
  );
}
```
:::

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

決めた名前は、Gridの`size={{ mobile: 12, tablet: 6 }}`のように、ブレークポイントごとの値を書くすべての場所で使えます。TypeScriptでは、上の例のように`BreakpointOverrides`を広げないと、新しい名前が型のエラーになります。宣言の書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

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

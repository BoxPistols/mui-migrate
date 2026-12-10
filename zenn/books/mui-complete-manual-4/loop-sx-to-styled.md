---
title: "ループの中のsxは、名前の付いたstyledの部品にする"
---

.map()で件数ぶん並ぶ要素は「同じ見た目を使い回す部品」なので、styledで名前を付けます。

## 何が問題か

`.map()`の中の要素は、同じ見た目が件数ぶん繰り返されます。これはMUIの使い分けでいう「使い回す見た目」にあたり、styledで部品にする場面です。

sxのまま書くと、リストの行の見た目がJSXの中に埋もれ、行の構造（何が並ぶか）と見た目（余白や線）が同じ場所に混ざります。行を別の画面でも使いたくなったときに、sxをコピーすることになります。

速さについては、MUI公式の「Performance tradeoffs」の表で、`Box`と`sx`の組み合わせが`styled`の部品より遅いとされています。ただし、mui-migrateの測定（Q&Aの「styledにすると速くなりますか」を参照）では、要素の種類によって差の大きさが違います。速さだけを理由にせず、使い回す見た目に名前を付けることを主な目的にします。

## どう直すか

ループの中の要素のsxを、styledの部品に移します。sxの値はstyledでは書き方が変わるので（`py: 1.5`は`paddingTop`と`paddingBottom`の`theme.spacing(1.5)`）、mui-migrateの`convert`が値の意味を保って書き換えます。部品の名前は機械的に付くので、役割の名前（`TaskRow`など）に変えてください。

### もう1つの手：親の1つのsxに子セレクタで書く

MUI公式の「Performance tradeoffs」は、行がとても多く速さが問題になったときの回避策として、親に1つだけsxを置き、子セレクタで各行に当てる書き方を挙げています（原文は「use a CSS child selector to have a single "style injection" point」）。各行は`Box`ではなく素の`div`にします。スタイルを作る場所が件数ぶんではなく1か所になります。mui-migrateの測定でも、3,000行の再描画で行ごとの`Box`と`sx`の約半分の時間になり、styledの部品よりも速くなりました（画面の「速さの測定」を参照）。

ただし、この書き方では行の見た目に名前が付かず、`className`の文字列で結びつけるので、名前を打ち間違えても型の検査では気づけません。mui-migrateはこの形には自動で書き換えません。行が数千件あり、測って遅いと分かったときに選ぶ手です。

```tsx
<Box
  sx={{
    '& .row': { display: 'flex', py: 1.5, borderBottom: 1, borderColor: 'divider' },
    '& .row-name': { flex: 1 },
  }}
>
  {tasks.map((task) => (
    <div key={task.id} className="row">
      <div className="row-name">{task.name}</div>
    </div>
  ))}
</Box>
```

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
{tasks.map((task) => (
  <ListItem
    key={task.id}
    sx={{ py: 1.5, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
  >
    {task.name}
  </ListItem>
))}
```

## 正解例

```tsx
const TaskRow = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
  '&:hover': { backgroundColor: theme.vars.palette.action.hover },
}));

{tasks.map((task) => (
  <TaskRow key={task.id}>{task.name}</TaskRow>
))}
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">sx in .map()</code><ul class="x3"><li class="x4">Write the release notes</li><li class="x4">Review the pull request</li><li class="x4">Fix the login bug</li></ul></div><div class="x1"><code class="x2">styled TaskRow</code><ul class="x3"><li class="x5">Write the release notes</li><li class="x5">Review the pull request</li><li class="x5">Fix the login bug</li></ul></div><div class="x1"><code class="x2">one sx + child selector</code><div class="x6"><div class="row"><div class="row-name">Write the release notes</div></div><div class="row"><div class="row-name">Review the pull request</div></div><div class="row"><div class="row-name">Fix the login bug</div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x4,.x5{display:flex}.x0{flex-direction:row;gap:calc(2 * var(--mui-spacing));width:100%;flex-wrap:wrap}.x4,.x5{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing));border-bottom:1px solid;border-color:var(--mui-palette-divider)}.x1{padding:calc(2 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:var(--mui-spacing);font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x3{list-style:none;margin:0;padding:0;position:relative}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>*{flex:1 1 200px}.x6 .row{display:flex;padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing));border-bottom:1px solid;border-color:var(--mui-palette-divider)}.x6 .row-name{flex:1}</style>
```

```tsx:TaskRows.tsx
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
  { id: '3', name: 'Fix the login bug' },
];

// 正解例：行の見た目に名前を付ける。見本の外側のテーマはcssVariablesなのでtheme.varsがある
const TaskRow = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  '&:hover': { backgroundColor: (theme.vars ?? theme).palette.action.hover },
}));

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

// 左の2つは同じ見た目になる。右の子セレクタの例は素のdivなので、ListItemの左右の余白が無い
export default function TaskRows() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%', flexWrap: 'wrap', '& > *': { flex: '1 1 200px' } }}>
      <Column label="sx in .map()">
        <List disablePadding>
          {tasks.map((task) => (
            <ListItem
              key={task.id}
              sx={{ py: 1.5, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
            >
              {task.name}
            </ListItem>
          ))}
        </List>
      </Column>
      <Column label="styled TaskRow">
        <List disablePadding>
          {tasks.map((task) => (
            <TaskRow key={task.id}>{task.name}</TaskRow>
          ))}
        </List>
      </Column>
      <Column label="one sx + child selector">
        <Box
          sx={{
            '& .row': { display: 'flex', py: 1.5, borderBottom: 1, borderColor: 'divider' },
            '& .row-name': { flex: 1 },
          }}
        >
          {tasks.map((task) => (
            <div key={task.id} className="row">
              <div className="row-name">{task.name}</div>
            </div>
          ))}
        </Box>
      </Column>
    </Stack>
  );
}
```

## 確かめ方

`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）で、変換の前後の見た目が画素単位で同じであることを確かめます。hoverの状態も撮って比べます。

## MUI公式のページ

- [How to customize: Reusable component](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)
- [styled()](https://mui.com/system/styled/)
- [MUI System: Performance tradeoffs](https://mui.com/system/getting-started/usage/#performance-tradeoffs)

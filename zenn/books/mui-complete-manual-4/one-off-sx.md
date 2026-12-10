---
title: "1か所だけの調整はsxのまま残す"
---

1回しか使わない見た目は、styledにせずsxで書くのがMUIの勧める書き方です。

## 何が問題か

sxをすべてstyledに置き換えると、1回しか使わない部品が増えます。`TaskListTypography3`のような名前の部品がファイルの末尾に並び、どの部品がどこの見た目なのかを、上下を行き来して読むことになります。

MUIの公式ドキュメントは、1つの要素だけを調整するときはsxを使うよう勧めています（"The sx prop is the best option for adding style overrides to a single instance of a component in most cases."）。styledは、同じ見た目を複数の場所で使うときのものです。

## どう直すか

1か所だけの調整は、sxのまま残します。そのうえで、sxの中の値をテーマの値で書きます（色はパレットの名前、余白は数値）。mui-migrateの`convert`は、ループの外のsxをstyledにしません。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
// 1回しか使わない見出しのために部品を作っている
const TaskListTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

<TaskListTitle variant="h6">タスク一覧</TaskListTitle>
```

## 正解例

```tsx
<Typography variant="h6" sx={{ mb: 2 }}>
  タスク一覧
</Typography>
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">styled(Typography)</code><h6 class="x3">Tasks</h6><ul class="x4"><li class="x5">Write the release notes</li><li class="x5">Review the pull request</li></ul></div><div class="x1"><code class="x2">sx={{ mb: 2 }}</code><h6 class="x6">Tasks</h6><ul class="x4"><li class="x5">Write the release notes</li><li class="x5">Review the pull request</li></ul></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x5{display:flex}.x0{flex-direction:row;gap:calc(2 * var(--mui-spacing));width:100%;flex-wrap:wrap}.x5{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box}.x1{padding:calc(2 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x2,.x3,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:calc(1.5 * var(--mui-spacing));font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x3,.x6{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:calc(2 * var(--mui-spacing))}.x4{list-style:none;margin:0;padding:0;position:relative}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>*{flex:1 1 260px}</style>
```

```tsx:OneOff.tsx
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// アンチパターン：1回しか使わない見出しのために部品を作っている
const TaskListTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

function Rows() {
  return (
    <List disablePadding>
      <ListItem divider>Write the release notes</ListItem>
      <ListItem divider>Review the pull request</ListItem>
    </List>
  );
}

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

// どちらの書き方でも、見出しの下の余白は同じ16pxになる
export default function OneOff() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%', '& > *': { flex: '1 1 260px' }, flexWrap: 'wrap' }}>
      <Column label="styled(Typography)">
        <TaskListTitle variant="h6">Tasks</TaskListTitle>
        <Rows />
      </Column>
      <Column label="sx={{ mb: 2 }}">
        <Typography variant="h6" sx={{ mb: 2 }}>
          Tasks
        </Typography>
        <Rows />
      </Column>
    </Stack>
  );
}
```

## 確かめ方

`convert`のあとで、ループの外の要素に新しいstyledの部品ができていないことを差分で確かめます。

## MUI公式のページ

- [How to customize: The sx prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)
- [How to customize: Reusable component](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)

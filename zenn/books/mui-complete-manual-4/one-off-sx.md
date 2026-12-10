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
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">styled(Typography)</span><h6 class="x3">Tasks</h6><ul class="x4"><li class="x5">Write the release notes</li><li class="x5">Review the pull request</li></ul></div><div class="x1"><span class="x2">sx={{ mb: 2 }}</span><h6 class="x6">Tasks</h6><ul class="x4"><li class="x5">Write the release notes</li><li class="x5">Review the pull request</li></ul></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x5{display:flex}.x0{flex-direction:row;gap:calc(2 * var(--mui-spacing));width:100%;flex-wrap:wrap}.x5{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box}.x1{flex:1 1 260px;padding:calc(2 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:4px}.x2,.x3,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2{font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:calc(1.5 * var(--mui-spacing));font-family:monospace;color:var(--mui-palette-text-secondary)}.x3,.x6{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:calc(2 * var(--mui-spacing))}.x4{list-style:none;margin:0;padding:0;position:relative}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details OneOff.tsx（コード、65行）
```tsx:OneOff.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// アンチパターン：1回しか使わない見出しのために部品を作っている
const TaskListTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 2つの書き方を並べる
const Columns = styled(Stack)({ width: '100%', flexWrap: 'wrap' });

// 1つの書き方を囲む枠
const Column = styled('div')(({ theme }) => ({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

function Rows() {
  return (
    <List disablePadding>
      <ListItem divider>Write the release notes</ListItem>
      <ListItem divider>Review the pull request</ListItem>
    </List>
  );
}

// どちらの書き方でも、見出しの下の余白は同じ16pxになる
export default function OneOff() {
  return (
    <Columns direction="row" spacing={2} useFlexGap>
      <Column>
        <Caption variant="caption">styled(Typography)</Caption>
        <TaskListTitle variant="h6">Tasks</TaskListTitle>
        <Rows />
      </Column>
      <Column>
        <Caption variant="caption">{'sx={{ mb: 2 }}'}</Caption>
        {/* 正解例：1か所だけの調整は、その場にsxで書く */}
        <Typography variant="h6" sx={{ mb: 2 }}>
          Tasks
        </Typography>
        <Rows />
      </Column>
    </Columns>
  );
}
```
:::

## 確かめ方

`convert`のあとで、ループの外の要素に新しいstyledの部品ができていないことを差分で確かめます。

## MUI公式のページ

- [How to customize: The sx prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)
- [How to customize: Reusable component](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)

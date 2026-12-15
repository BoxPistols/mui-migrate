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

![見本「OneOff」の画面](/images/mui-complete-manual/book/rule-one-off-sx/OneOff.png =700x)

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

`convert --all`を付けたときは、ループの外のsxもstyledに移します。このときは、できた部品のうち1か所でしか使わないものを差分で確かめ、sxに戻すかを決めます。同じ見た目が2つ以上のファイルにあるかは、`mui-migrate similar`で分かります。

## MUI公式のページ

- [How to customize: The sx prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)
- [How to customize: Reusable component](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)

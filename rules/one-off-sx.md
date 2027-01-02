---
id: one-off-sx
title: 1か所だけの調整はsxのまま残す
summary: 1回しか使わない見た目は、styledにせずsxで書くのがMUIの勧める書き方です。
refs:
  - How to customize: The sx prop | https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop
  - How to customize: Reusable component | https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component
---

## 何が問題か

sxをすべてstyledに置き換えると、1回しか使わない部品が増えます。`TaskListTypography3`のような名前の部品がファイルの末尾に並び、どの部品がどこの見た目なのかを、上下を行き来して読むことになります。

MUIの公式ドキュメントは、1つの要素だけを調整するときはsxを使うよう勧めています（"The sx prop is the best option for adding style overrides to a single instance of a component in most cases."）。styledは、同じ見た目を複数の場所で使うときのものです。

## どう直すか

1か所だけの調整は、sxのまま残します。そのうえで、sxの中の値をテーマの値で書きます（色はパレットの名前、余白は数値）。mui-migrateの`convert`は、ループの外のsxをstyledにしません。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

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

## 確かめ方

`convert`のあとで、ループの外の要素に新しいstyledの部品ができていないことを差分で確かめます。

`convert --all`を付けたときは、ループの外のsxもstyledに移します。このときは、できた部品のうち1か所でしか使わないものを差分で確かめ、sxに戻すかを決めます。同じ見た目が2つ以上のファイルにあるかは、`mui-migrate similar`で分かります。

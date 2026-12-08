---
id: loop-sx-to-styled
title: ループの中のsxは、名前の付いたstyledの部品にする
summary: .map()で件数ぶん並ぶ要素は「同じ見た目を使い回す部品」なので、styledで名前を付けます。
refs:
  - How to customize: Reusable component | https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component
  - styled() | https://mui.com/system/styled/
  - MUI System: Performance tradeoffs | https://mui.com/system/getting-started/usage/#performance-tradeoffs
---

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

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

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

## 確かめ方

`npm run compare`（手順は[はじめに](start.md)の「見た目が変わっていないか確かめる」）で、変換の前後の見た目が画素単位で同じであることを確かめます。hoverの状態も撮って比べます。

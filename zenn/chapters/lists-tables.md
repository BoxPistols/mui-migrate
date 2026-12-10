---
title: 一覧と表を作る
---

## 何を扱うか

タスクのような項目を縦に並べる部品として、MUIにはListとTableがあります。この章では2つの使い分け、それぞれの部品の組み合わせ、並べ替えとページ送り、行が多いときの対処、読み込み中の表示を説明します。

## ListとTableの使い分け

| 部品 | 公式の説明 | 向いている場面 |
| --- | --- | --- |
| List | 文字や画像を縦に続けて並べる。項目は主な操作と補助の操作を持つ | 1件ずつ押して開く、選ぶ、横に操作のボタンを置く一覧 |
| Table | データの集まりを、見比べやすく並べる。ネイティブの`<table>`の要素にほぼそのまま対応する | 同じ項目（列）を行ごとに見比べ、列で並べ替える一覧 |

## Listの部品

- `List`: 項目を包む。既定で`<ul>`になる
- `ListItem`: 項目。既定で`<li>`になる。`secondaryAction`で行の末尾に操作を置ける
- `ListItemButton`: 項目の中に置く、押せる要素。`selected`で選んだ状態の見た目になり、`href`を渡すと`<a>`になる
- `ListItemIcon`、`ListItemAvatar`、`ListItemText`: 先頭のアイコン、アバター、文字。`ListItemText`は`primary`と`secondary`の2行を持てる。ほかに区切りの`Divider`と、入れ子の一覧の見出しの`ListSubheader`がある

押せる行は、`ListItem`に`disablePadding`を付けて余白を外し、中に`ListItemButton`を置きます。`secondaryAction`に置いたボタンは、行とは別の押す対象になります。行そのものをチェックボックスとして使うときは、公式の例のように`ListItemButton`に`role="checkbox"`と`aria-checked`を付けます。

次の例は行の区切りを`divider`で付けています。余白や背景などを行に足すときは、`.map()`の中にsxを書かず、`TaskRow`のような名前の付いたstyledの部品にします（[ループの中のsxは、名前の付いたstyledの部品にする](loop-sx-to-styled.md)）。

```tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

type Task = { id: string; name: string; progress: number; done: boolean };
type Props = { tasks: Task[]; selectedId: string | null; onSelect: (id: string) => void };

export function TaskList({ tasks, selectedId, onSelect }: Props) {
  return (
    <List>
      {tasks.map((task) => (
        <ListItem key={task.id} disablePadding divider>
          <ListItemButton selected={task.id === selectedId} onClick={() => onSelect(task.id)}>
            <ListItemText primary={task.name} secondary={task.done ? 'Done' : `${task.progress}%`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
```

{{demo tour-lists-tables/SelectableList}}

## Tableの部品

`TableContainer`（横にスクロールさせる外枠）、`Table`（`<table>`）、`TableHead`、`TableBody`、`TableFooter`、`TableRow`、`TableCell`を組み合わせます。`TableCell`は`TableHead`の中では`<th>`、`TableBody`の中では`<td>`になります。

- 並べ替え: 列の見出しの`TableCell`に`TableSortLabel`を置きます。`active`は並べ替えに使っている列で`true`にし、`direction`は`'asc'`か`'desc'`です（既定は`'asc'`）。`TableSortLabel`は見出しの見た目と押す操作を受け持つ部品で、データの並べ替えは自分で書きます
- ページ送り: `TablePagination`に`count`、`page`、`rowsPerPage`、`onPageChange`を渡します（どれも必須）。`rowsPerPageOptions`の既定は`[10, 25, 50, 100]`で、`{ value: -1, label: 'All' }`のように`-1`の値にラベルを付けて入れると、全件を出す選択肢になります。件数が分からないサーバー側のページ送りでは`count`に`-1`を渡します。公式の「Sorting & selecting」の例は、`TablePagination`を`Table`の外に置き、表を横にスクロールしてもページ送りが動かないようにしています
- 見出しを固定する: `Table`に`stickyHeader`を付けると、行をスクロールしても列の見出しが残ります
- 詰めて表示する: `Table`の`size`を`'small'`にします（既定は`'medium'`）
- 行の見出し: 行を見分ける名前のセルは`component="th"`と`scope="row"`にします。スクリーンリーダーが行と見出しを結び付けて読みます
- `Pagination`との違い: 公式は、無限読み込みを使わない一般の項目のページ送り（SEOが大事なブログなど）には`Pagination`、大量の表のデータには`TablePagination`を使うよう書いています。`Pagination`の`page`は1から、`TablePagination`の`page`は0から数えます

## 行が多いとき

公式は、仮想化（見えている行だけを描く）を性能の問題への対処として挙げています。Listにはreact-windowを使う例があり、合わないときはreact-virtuosoを検討するよう書かれています。Tableにはreact-virtuosoを使う例があります。どちらの例も200行を描き、それ以上も扱えると書かれています。

また公式は、Tableが`<table>`の要素に近い作りなので機能の多いデータの表を作るのは難しいとし、大量の表形式のデータにはMUI XのData Gridを案内しています。構造の自由さは減りますが、機能が多くなります。

## 読み込み中の表示

| 部品 | 公式の説明 | 使う場面 |
| --- | --- | --- |
| Skeleton | データが届く前に、内容の形を仮に描く | 一覧や表のように、出てくる形が決まっているとき |
| CircularProgress、LinearProgress | 処理が進んでいることを示す。長さが分かるときは`variant="determinate"`と`value`、分からないときは既定の不定の表示 | 保存や書き出しのような処理を待つとき |

Skeletonは`variant="text"`（既定）のとき文字の大きさから高さを決め、`children`を渡すとその大きさに合わせます。Progressには`aria-label`か`aria-labelledby`で名前を付ける必要があります。公式は、1秒を超える待ちから読み込みの表示を出すとよいと書いています。

{{demo tour-lists-tables/Loading}}

## タスクの表の例

並べ替え、ページ送り、見出しの固定、読み込み中のSkeletonを1つにまとめた例です。`TableContainer`の`maxHeight`は、見出しを固定するためにスクロールの範囲を決める1か所だけの指定なので、sxのままにしています（[1か所だけの調整はsxのまま残す](one-off-sx.md)）。

```tsx
import { useState, type ChangeEvent } from 'react';
import Skeleton from '@mui/material/Skeleton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';

type Task = { id: string; name: string; progress: number; done: boolean };
type SortKey = 'name' | 'progress';
const COLUMNS: { key: SortKey; label: string }[] = [{ key: 'name', label: 'Task' }, { key: 'progress', label: 'Progress' }];

export function TaskTable({ tasks, loading }: { tasks: Task[]; loading: boolean }) {
  const [orderBy, setOrderBy] = useState<SortKey>('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const sortBy = (key: SortKey) => {
    setOrder(orderBy === key && order === 'asc' ? 'desc' : 'asc');
    setOrderBy(key);
  };
  const changeRowsPerPage = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };
  const sign = order === 'asc' ? 1 : -1;
  const visible = [...tasks]
    .sort((a, b) => sign * (orderBy === 'name' ? a.name.localeCompare(b.name) : a.progress - b.progress))
    .slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell key={column.key}>
                  <TableSortLabel active={orderBy === column.key} direction={orderBy === column.key ? order : 'asc'} onClick={() => sortBy(column.key)}>
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? [0, 1, 2].map((i) => <TableRow key={i}><TableCell colSpan={3}><Skeleton /></TableCell></TableRow>)
              : visible.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell component="th" scope="row">{task.name}</TableCell>
                    <TableCell>{task.progress}%</TableCell>
                    <TableCell>{task.done ? 'Done' : 'In progress'}</TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination component="div" count={tasks.length} page={page} rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10, 25]} onPageChange={(_event, next) => setPage(next)} onRowsPerPageChange={changeRowsPerPage} />
    </>
  );
}
```

{{demo tour-lists-tables/TaskTable}}

## つまずきやすい点

- `Pagination`と同じつもりで`TablePagination`の`page`を1から数えると、表示が1ページずれます。`TablePagination`は0から数えます
- `TableSortLabel`を置いただけでは行の順は変わりません。`active`と`direction`に合わせて、データを自分で並べ替えます
- 押せる行を作るときは、`ListItem`の中に`ListItemButton`を置きます。`selected`や`href`は`ListItemButton`のpropsです
- 行の見た目を`.map()`の中のsxで書くと、件数ぶん同じ指定が並びます。名前の付いたstyledの部品にします

## 確かめ方

- キーボードだけで、行を選ぶ、列の見出しで並べ替える、ページを送ることを確かめます。スクリーンリーダーで、行の見出しのセルと列の見出しが読まれることを確かめます

## MUI公式のページ

- [Lists](https://mui.com/material-ui/react-list/)
- [Table](https://mui.com/material-ui/react-table/)
- [Pagination](https://mui.com/material-ui/react-pagination/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)
- [Progress](https://mui.com/material-ui/react-progress/)
- [ListItem API](https://mui.com/material-ui/api/list-item/)
- [ListItemButton API](https://mui.com/material-ui/api/list-item-button/)
- [ListItemText API](https://mui.com/material-ui/api/list-item-text/)
- [Table API](https://mui.com/material-ui/api/table/)
- [TableSortLabel API](https://mui.com/material-ui/api/table-sort-label/)
- [TablePagination API](https://mui.com/material-ui/api/table-pagination/)

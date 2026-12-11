---
title: "早わかり：画面を作る（2/2）タスクの表の例"
---

## タスクの表の例

並べ替え、ページ送り、見出しの固定、読み込み中のSkeletonを1つにまとめた例です。`TableContainer`の`maxHeight`は、見出しを固定するためにスクロールの範囲を決める1か所だけの指定なので、sxのままにしています（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「1か所だけの調整はsxのまま残す」の章）。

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

![見本「TaskTable」の画面](/images/mui-complete-manual/book/tour-lists-tables/TaskTable.png =700x)

:::details TaskTable.tsx（コード、72行）
```tsx:TaskTable.tsx
import { useState, type ChangeEvent } from 'react';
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

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
  { id: '4', name: 'Update the onboarding guide', progress: 75, done: false },
];

// 章のTaskTableを、読み込みが済んだ状態（loading=false）で描いたもの
export default function TaskTable() {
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
    <div style={{ width: '100%' }}>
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
            {visible.map((task) => (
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
    </div>
  );
}
```
:::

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

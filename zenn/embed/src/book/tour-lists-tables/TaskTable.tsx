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

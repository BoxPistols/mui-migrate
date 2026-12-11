import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const SUMMARY = [
  { label: 'Open', count: 12 },
  { label: 'Due this week', count: 5 },
  { label: 'Done', count: 31 },
];

type Task = { id: string; name: string; status: string; tone: ChipProps['color']; due: string; done: boolean };

const TASKS: Task[] = [
  { id: 'a', name: 'Write the weekly report', status: 'In progress', tone: 'primary', due: 'Jan 15', done: false },
  { id: 'b', name: 'Book the meeting room', status: 'Done', tone: 'success', due: 'Jan 9', done: true },
];

// 上のバーの題。残りの幅を取り、ボタンを右に寄せる
const Title = styled(Typography)({
  flexGrow: 1,
});

// 上のバーの下に並ぶ中身
const Content = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// 件数のカードを、幅を等分して横に並べる
const SummaryGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.spacing(1.5),
}));

// 件数のカードの中身。左に名前、右に数を置く
const SummaryRow = styled(Stack)({
  alignItems: 'baseline',
  justifyContent: 'space-between',
});

// 入力欄とボタンの行。高さの違う部品の下の辺をそろえる
const FormRow = styled(Stack)({
  alignItems: 'flex-end',
});

// 残りの幅を取る入力欄
const GrowField = styled(TextField)({
  flex: 1,
});

// 選ぶ値の長さに合わせた、幅の決まった入力欄
const StatusField = styled(TextField)(({ theme }) => ({
  width: theme.spacing(20),
}));

export function TaskBoard() {
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Title variant="h6">Tasks</Title>
          <Tooltip title="Download the list as CSV">
            <Button color="inherit">Export</Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
      <Content spacing={1.5}>
        <SummaryGrid>
          {SUMMARY.map((item) => (
            <Card key={item.label}>
              <CardContent>
                <SummaryRow direction="row">
                  <Typography variant="body2" color="textSecondary">
                    {item.label}
                  </Typography>
                  <Typography variant="subtitle2">{item.count}</Typography>
                </SummaryRow>
              </CardContent>
            </Card>
          ))}
        </SummaryGrid>
        <FormRow direction="row" spacing={1.5}>
          <GrowField label="Title" placeholder="What needs to be done?" />
          <StatusField select label="Status" defaultValue="open">
            <MenuItem value="open">Not started</MenuItem>
            <MenuItem value="progress">In progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </StatusField>
          <Button variant="contained">Add task</Button>
        </FormRow>
        <TableContainer component={Paper}>
          <Table aria-label="Tasks">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox" />
                <TableCell>Task</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Due</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {TASKS.map((task) => (
                <TableRow key={task.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox defaultChecked={task.done} slotProps={{ input: { 'aria-label': `Select ${task.name}` } }} />
                  </TableCell>
                  <TableCell>{task.name}</TableCell>
                  <TableCell>
                    <Chip label={task.status} color={task.tone} />
                  </TableCell>
                  <TableCell align="right">{task.due}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Content>
    </div>
  );
}

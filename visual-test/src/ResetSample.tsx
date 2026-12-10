// 「MUIリセット」の画面で、段ごとのテーマを当てて見せる1つの画面（タスクの管理）。
// テーマの効果を見せるので、部品の大きさ・影・角・文字はここでは指定しない（JSXやスタイルに書いた値はテーマより優先される）。
// 入力欄も`<TextField label="…" />`のままにして、ラベルの位置はテーマに決めさせる
import { useState } from 'react';
import {
  Alert,
  AppBar,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
  type ChipProps,
} from '@mui/material';
import { styled } from '@mui/material/styles';

// 見本に出すデータ。実在の名前は使わない
const SUMMARY = [
  { label: 'Open', count: 12 },
  { label: 'Due this week', count: 5 },
  { label: 'Done', count: 31 },
];

const TASKS: { id: string; name: string; assignee: string; status: string; tone: ChipProps['color']; due: string; done: boolean }[] = [
  { id: 'a', name: 'Write the weekly report', assignee: 'Sample user 1', status: 'In progress', tone: 'primary', due: 'Jan 15', done: false },
  { id: 'b', name: 'Review the budget sheet', assignee: 'Sample user 2', status: 'In review', tone: 'warning', due: 'Jan 16', done: false },
  { id: 'c', name: 'Update the onboarding guide', assignee: 'Sample user 3', status: 'Not started', tone: 'default', due: 'Jan 20', done: false },
  { id: 'd', name: 'Book the meeting room', assignee: 'Sample user 1', status: 'Done', tone: 'success', due: 'Jan 9', done: true },
];

// 見本の外側の面。まわりのページの配色ではなく、入れ子のテーマの地の色と文字の色で塗る
const Screen = styled('div')(({ theme }) => ({
  color: (theme.vars || theme).palette.text.primary,
  backgroundColor: (theme.vars || theme).palette.background.default,
}));

// 上のバーの下に並ぶ中身
const Content = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: { padding: theme.spacing(2) },
}));

// 上のバーの題。残りの幅を取り、ボタンを右に寄せる
const TitleSlot = styled('div')({
  flexGrow: 1,
  minWidth: 0,
});

// 一覧を絞るタブ。下の線で中身と区切る
const FilterTabs = styled(Tabs)(({ theme }) => ({
  borderBottom: `1px solid ${(theme.vars || theme).palette.divider}`,
}));

// 件数のカードを、幅に入るだけ横に並べる
const SummaryGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
  gap: theme.spacing(2),
}));

// タスクを足すフォームを載せる面
const FormPanel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: { padding: theme.spacing(2) },
}));

// 横に並べたとき、幅を等分する入力欄
const GrowField = styled(TextField)({
  flex: 1,
  minWidth: 0,
});

// 見出しの語とChipを、上下の中央をそろえて並べる行
const LabelRow = styled(Stack)({
  alignItems: 'center',
  flexWrap: 'wrap',
});

// 左にスイッチ、右にボタンを置く行。狭い幅では折り返す
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
});

export function ResetSample() {
  const [tab, setTab] = useState(0);
  return (
    <Screen>
      <AppBar position="static">
        <Toolbar>
          <TitleSlot>
            <Typography variant="h6" component="div">
              Tasks
            </Typography>
          </TitleSlot>
          <Stack direction="row" spacing={1}>
            <Tooltip title="Download the list as CSV">
              <Button color="inherit">Export</Button>
            </Tooltip>
            <Button color="inherit" variant="outlined">
              New task
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>
      <Content spacing={3}>
        <FilterTabs value={tab} onChange={(_, value: number) => setTab(value)} variant="scrollable" scrollButtons="auto" aria-label="Task filters">
          <Tab label="All tasks" />
          <Tab label="Assigned to me" />
          <Tab label="Archived" />
        </FilterTabs>
        <SummaryGrid>
          {SUMMARY.map((item) => (
            <Card key={item.label}>
              <CardContent>
                <Typography variant="body2" color="textSecondary">
                  {item.label}
                </Typography>
                <Typography variant="h5" component="p">
                  {item.count}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </SummaryGrid>
        <FormPanel>
          <Stack spacing={3}>
            <Typography variant="subtitle1" component="div">
              Add a task
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <GrowField label="Title" defaultValue="Write the weekly report" />
              <GrowField label="Assignee" />
              <GrowField select label="Status" defaultValue="open">
                <MenuItem value="open">Not started</MenuItem>
                <MenuItem value="progress">In progress</MenuItem>
                <MenuItem value="review">In review</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </GrowField>
            </Stack>
            <TextField label="Due date" placeholder="2026-01-15" helperText="Use the format YYYY-MM-DD" />
            <LabelRow direction="row" spacing={1} useFlexGap>
              <Typography variant="body2" color="textSecondary">
                Labels
              </Typography>
              <Chip label="Design" />
              <Chip label="Docs" />
              <Chip label="Release" variant="outlined" />
            </LabelRow>
            <Actions direction="row" spacing={2} useFlexGap>
              <FormControlLabel control={<Switch defaultChecked />} label="Notify the assignee" />
              <Stack direction="row" spacing={1}>
                <Button variant="outlined">Cancel</Button>
                <Button variant="contained">Add task</Button>
              </Stack>
            </Actions>
          </Stack>
        </FormPanel>
        <Alert severity="info" action={<Button color="inherit">Review</Button>}>
          3 tasks are due this week.
        </Alert>
        <TableContainer component={Paper}>
          <Table aria-label="Tasks">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox indeterminate slotProps={{ input: { 'aria-label': 'Select all tasks' } }} />
                </TableCell>
                <TableCell>Task</TableCell>
                <TableCell>Assignee</TableCell>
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
                  <TableCell>{task.assignee}</TableCell>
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
    </Screen>
  );
}

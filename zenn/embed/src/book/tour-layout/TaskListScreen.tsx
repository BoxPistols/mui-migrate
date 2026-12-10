import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Task = { id: string; name: string; progress: number; done: boolean };

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
];

// 集計のカードは3つ並ぶので、余白はstyledの部品に持たせる
const SummaryCard = styled(Paper)(({ theme }) => ({ padding: theme.spacing(2) }));

function TaskRow({ task }: { task: Task }) {
  return (
    <Stack direction="row" spacing={2}>
      <Typography variant="body1">{task.name}</Typography>
      <Typography variant="body2">{task.done ? 'Done' : `${task.progress}%`}</Typography>
    </Stack>
  );
}

// 章のTaskListに、3件のタスクを渡して描いたもの
export default function TaskListScreen() {
  const doneCount = tasks.filter((task) => task.done).length;
  const summaries = [
    { label: 'Tasks', value: tasks.length },
    { label: 'In progress', value: tasks.length - doneCount },
    { label: 'Done', value: doneCount },
  ];

  return (
    <Container maxWidth="md">
      <Stack spacing={3}>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" component="h1">Tasks</Typography>
          <Button variant="contained">Add task</Button>
        </Stack>
        <Grid container spacing={2}>
          {summaries.map((summary) => (
            <Grid key={summary.label} size={4}>
              <SummaryCard>
                <Typography variant="overline">{summary.label}</Typography>
                <Typography variant="h4">{summary.value}</Typography>
              </SummaryCard>
            </Grid>
          ))}
        </Grid>
        <Box component="section" aria-label="Task list">
          <Stack spacing={1} divider={<Divider />}>
            {tasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}

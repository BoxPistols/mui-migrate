import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

type Task = { id: string; name: string; progress: number; done: boolean };

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
];

// 章のTaskListに、2件めを選んだ状態（selectedId="2"）を渡して描いたもの
export default function SelectableList() {
  const selectedId = '2';
  return (
    <List sx={{ width: '100%', maxWidth: 420 }}>
      {tasks.map((task) => (
        <ListItem key={task.id} disablePadding divider>
          <ListItemButton selected={task.id === selectedId}>
            <ListItemText primary={task.name} secondary={task.done ? 'Done' : `${task.progress}%`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}

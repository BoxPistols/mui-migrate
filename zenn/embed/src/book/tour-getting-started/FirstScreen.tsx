import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

type Task = { id: number; name: string };

const tasks: Task[] = [
  { id: 1, name: 'Write the release notes' },
  { id: 2, name: 'Review the pull request' },
];

// 章のTaskList.tsxと同じ画面。createTheme()に何も渡さない既定のテーマで描く
export default function FirstScreen() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h6" component="h1">Tasks</Typography>
      <List>
        {tasks.map((task) => (
          <ListItem
            key={task.id}
            secondaryAction={
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            }
          >
            <ListItemText primary={task.name} />
          </ListItem>
        ))}
      </List>
      <Button variant="contained">Add task</Button>
    </Container>
  );
}

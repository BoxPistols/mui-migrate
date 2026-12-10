// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
];

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 一覧と、開いたときの中身を並べる。まわりの余白は、Paperの影が切れないようにするため
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(1),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// DialogとSnackbarは別の場所へ描くので見本に出ない。開いたときの中身を、同じ影の段のPaperとSnackbarContentで描く
export default function ConfirmAndNotice() {
  return (
    <Columns>
      <div>
        <Caption variant="caption">List</Caption>
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} divider secondaryAction={<Button>Delete</Button>}>
              <ListItemText primary={task.name} />
            </ListItem>
          ))}
        </List>
      </div>
      <Stack spacing={3}>
        <div>
          <Caption variant="caption">Dialog (open)</Caption>
          <Paper elevation={24}>
            <DialogTitle id="delete-task-title">Delete this task?</DialogTitle>
            <DialogContent>
              <DialogContentText id="delete-task-description">
                Review the pull request will be removed from Tasks.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button>Cancel</Button>
              <Button>Delete</Button>
            </DialogActions>
          </Paper>
        </div>
        <div>
          <Caption variant="caption">Snackbar (open)</Caption>
          <SnackbarContent message="Task deleted" />
        </div>
      </Stack>
    </Columns>
  );
}

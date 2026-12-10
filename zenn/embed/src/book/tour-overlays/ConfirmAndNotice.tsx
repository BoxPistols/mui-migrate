import Box from '@mui/material/Box';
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
import type { ReactNode } from 'react';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
];

function Label({ children }: { children: ReactNode }) {
  return (
    <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
      {children}
    </Typography>
  );
}

// DialogとSnackbarは別の場所へ描くので見本に出ない。開いたときの中身を、同じ影の段のPaperとSnackbarContentで描く
export default function ConfirmAndNotice() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 3, p: 1 }}>
      <Box>
        <Label>List</Label>
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} divider secondaryAction={<Button>Delete</Button>}>
              <ListItemText primary={task.name} />
            </ListItem>
          ))}
        </List>
      </Box>
      <Stack spacing={3}>
        <Box>
          <Label>Dialog (open)</Label>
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
        </Box>
        <Box>
          <Label>Snackbar (open)</Label>
          <SnackbarContent message="Task deleted" />
        </Box>
      </Stack>
    </Box>
  );
}

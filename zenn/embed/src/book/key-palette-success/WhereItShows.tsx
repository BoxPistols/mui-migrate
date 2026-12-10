import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* severityを指定しないAlertはsuccessになる */}
      <Alert>The task was marked as done.</Alert>
      <Alert variant="outlined">3 tasks were archived.</Alert>
      <Alert variant="filled">All tasks for today are done.</Alert>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="success">
          Complete
        </Button>
        <Button variant="outlined" color="success">
          Reopen
        </Button>
        <Chip label="Done" color="success" />
        <Switch defaultChecked color="success" slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
      </Stack>
      <LinearProgress variant="determinate" value={100} color="success" aria-label="Completed tasks" />
    </Stack>
  );
}

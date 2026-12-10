import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Radio from '@mui/material/Radio';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained">Save</Button>
        <Button variant="outlined">Cancel</Button>
        <Button>Details</Button>
        <Fab color="primary" size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Chip label="In progress" color="primary" />
        <Badge badgeContent={4} color="primary">
          <MailIcon color="action" />
        </Badge>
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Radio checked slotProps={{ input: { 'aria-label': 'High priority' } }} />
        <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Link href="#tasks">Open task</Link>
      </Stack>
      <Slider defaultValue={40} aria-label="Progress" />
      <LinearProgress variant="determinate" value={60} aria-label="Completed tasks" />
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
    </Stack>
  );
}

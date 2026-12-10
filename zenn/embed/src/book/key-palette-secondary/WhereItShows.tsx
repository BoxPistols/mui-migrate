import AddIcon from '@mui/icons-material/Add';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

// secondaryは既定の色ではないので、どの部品にもcolorなどのpropで指定する
export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Tabs value={1} textColor="secondary" indicatorColor="secondary" aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="secondary">
          Assign
        </Button>
        <Button variant="outlined" color="secondary">
          Snooze
        </Button>
        <Fab color="secondary" size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Chip avatar={<Avatar>AK</Avatar>} label="Reviewer" color="secondary" />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Checkbox defaultChecked color="secondary" slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Switch defaultChecked color="secondary" slotProps={{ input: { 'aria-label': 'Notify me' } }} />
      </Stack>
      <Pagination count={5} page={2} color="secondary" />
    </Stack>
  );
}

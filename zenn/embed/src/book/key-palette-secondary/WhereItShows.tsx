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
import { styled } from '@mui/material/styles';

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

// secondaryは既定の色ではないので、どの部品にもcolorなどのpropで指定する
export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Tabs value={1} textColor="secondary" indicatorColor="secondary" aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
      <ControlRow direction="row" spacing={2} useFlexGap>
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
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Checkbox defaultChecked color="secondary" slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Switch defaultChecked color="secondary" slotProps={{ input: { 'aria-label': 'Notify me' } }} />
      </ControlRow>
      <Pagination count={5} page={2} color="secondary" />
    </Stack>
  );
}

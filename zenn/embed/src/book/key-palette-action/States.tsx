import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 左右に同じ幅で並べる2列。列の高さは中身に合わせ、上でそろえる
const TwoColumns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

export default function States() {
  return (
    <TwoColumns>
      <Paper variant="outlined">
        <List dense disablePadding aria-label="Task states">
          <ListItemButton>
            <ListItemText primary="Default" secondary="no state" />
          </ListItemButton>
          {/* 見本は動かないので、ポインターを乗せたときの地をsxで当てる */}
          <ListItemButton sx={{ bgcolor: 'action.hover' }}>
            <ListItemText primary="Hover" secondary="action.hover" />
          </ListItemButton>
          {/* Mui-focusVisibleのクラスを付けると、キーボードでフォーカスしたときの地になる */}
          <ListItemButton className="Mui-focusVisible">
            <ListItemText primary="Focus" secondary="action.focus" />
          </ListItemButton>
          <ListItemButton selected>
            <ListItemText primary="Selected" secondary="primary.main × selectedOpacity" />
          </ListItemButton>
          <ListItemButton selected className="Mui-focusVisible">
            <ListItemText primary="Selected + focus" secondary="selectedOpacity + focusOpacity" />
          </ListItemButton>
          <ListItemButton disabled>
            <ListItemText primary="Disabled" secondary="opacity: disabledOpacity" />
          </ListItemButton>
        </List>
      </Paper>
      <Stack spacing={2}>
        <Typography variant="body2" color="textSecondary">
          Disabled: action.disabled and action.disabledBackground
        </Typography>
        <ControlRow direction="row" spacing={1} useFlexGap>
          <Button variant="contained" disabled>
            Save
          </Button>
          <Button variant="outlined" disabled>
            Cancel
          </Button>
          <IconButton disabled aria-label="Delete task">
            <DeleteIcon />
          </IconButton>
          <Checkbox disabled defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
          <Chip label="Archived" disabled />
        </ControlRow>
        <Typography variant="body2" color="textSecondary">
          Active and selected: action.active and action.selected
        </Typography>
        <ControlRow direction="row" spacing={1} useFlexGap>
          <IconButton aria-label="Delete task">
            <DeleteIcon />
          </IconButton>
          <Chip label="Backlog" />
          <ToggleButtonGroup value="week" exclusive size="small" aria-label="Range">
            <ToggleButton value="day">Day</ToggleButton>
            <ToggleButton value="week">Week</ToggleButton>
            <ToggleButton value="month" disabled>
              Month
            </ToggleButton>
          </ToggleButtonGroup>
        </ControlRow>
        <Pagination count={5} page={2} size="small" aria-label="Task pages" />
      </Stack>
    </TwoColumns>
  );
}

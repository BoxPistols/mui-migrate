import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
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

export default function States() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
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
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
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
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Active and selected: action.active and action.selected
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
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
        </Stack>
        <Pagination count={5} page={2} size="small" aria-label="Task pages" />
      </Stack>
    </Box>
  );
}

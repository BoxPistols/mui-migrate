import FlagIcon from '@mui/icons-material/Flag';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export default function DefaultColors() {
  return (
    <Stack spacing={2.5} sx={{ width: '100%', maxWidth: 560 }}>
      {/* AppBar.defaultBg。ダークではenableColorOnDarkを付けたときに出る */}
      <AppBar position="static" color="default" enableColorOnDark>
        <Toolbar variant="dense">
          <Typography variant="subtitle1" component="div">
            Tasks
          </Typography>
        </Toolbar>
      </AppBar>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        {/* 画像の無いAvatarの地がAvatar.defaultBg */}
        <Avatar>AK</Avatar>
        <Avatar>MT</Avatar>
        {/* color="inherit"のcontainedの地がButton.inheritContainedBg */}
        <Button variant="contained" color="inherit">
          Archive
        </Button>
        {/* 枠がChip.defaultBorder、アイコンがChip.defaultIconColor、Avatarの文字がChip.defaultAvatarColor */}
        <Chip variant="outlined" icon={<FlagIcon />} label="Priority" />
        <Chip variant="outlined" avatar={<Avatar>R</Avatar>} label="Review" />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {/* FilledInput.bgとFilledInput.disabledBg。この色を読むのはfilledだけなので、この2つだけfilledで描く */}
        {/* ラベルは付けず、hiddenLabelでラベルのぶんの上の余白を詰める */}
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Write release notes"
          slotProps={{ htmlInput: { 'aria-label': 'Task name' } }}
        />
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Unassigned"
          disabled
          slotProps={{ htmlInput: { 'aria-label': 'Owner' } }}
        />
      </Stack>
    </Stack>
  );
}

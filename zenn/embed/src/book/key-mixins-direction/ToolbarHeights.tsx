import AppBar from '@mui/material/AppBar';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

// regularのToolbarはtheme.mixins.toolbarの高さになる。denseは48pxで固定
export default function ToolbarHeights() {
  return (
    <Stack spacing={2}>
      <AppBar position="static">
        <Toolbar>
          <Typography sx={{ fontSize: 16 }}>Tasks (regular)</Typography>
        </Toolbar>
      </AppBar>
      <AppBar position="static">
        <Toolbar variant="dense">
          <Typography sx={{ fontSize: 16 }}>Tasks (dense)</Typography>
        </Toolbar>
      </AppBar>
    </Stack>
  );
}

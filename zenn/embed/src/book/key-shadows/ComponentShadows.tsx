import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Fab from '@mui/material/Fab';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const CELL_MIN_WIDTH = 190;

const ShadowGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${CELL_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 部品の名前と影の段は等幅で見せる。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const Label = styled((props: TypographyProps) => <Typography component="code" {...props} />)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品ごとの影の段。Menu・Dialog・Drawerは別の場所へ描くので、同じ段のPaperで代わりに見せる
const Sheet = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
}));

export default function ComponentShadows() {
  return (
    <ShadowGrid>
      <div>
        <Label>Paper (1)</Label>
        <Sheet>Today: 3 tasks</Sheet>
      </div>
      <div>
        <Label>Card (1) / raised (8)</Label>
        <Stack direction="row" spacing={2}>
          <Card>
            <CardContent>Draft</CardContent>
          </Card>
          <Card raised>
            <CardContent>Pinned</CardContent>
          </Card>
        </Stack>
      </div>
      <div>
        <Label>Button contained (2)</Label>
        <Button variant="contained">Add task</Button>
      </div>
      <div>
        <Label>AppBar (4)</Label>
        <AppBar position="static">
          <Toolbar variant="dense">Tasks</Toolbar>
        </AppBar>
      </div>
      <div>
        <Label>Fab (6)</Label>
        <Fab color="primary" size="medium" aria-label="Add task">
          <AddIcon />
        </Fab>
      </div>
      <div>
        <Label>SnackbarContent (6)</Label>
        <SnackbarContent message="Task saved" />
      </div>
      <div>
        <Label>Menu, Popover (8)</Label>
        <Sheet elevation={8}>Sort by date</Sheet>
      </div>
      <div>
        <Label>Drawer temporary (16)</Label>
        <Sheet elevation={16}>Filters</Sheet>
      </div>
      <div>
        <Label>Dialog (24)</Label>
        <Sheet elevation={24}>Delete this task?</Sheet>
      </div>
    </ShadowGrid>
  );
}

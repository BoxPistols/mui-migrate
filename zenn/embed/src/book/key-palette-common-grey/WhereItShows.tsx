import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Switch from '@mui/material/Switch';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

const STEPS = ['Draft', 'Review', 'Publish'];

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {/* color="default" のAppBarはgrey.100（ダークはgrey.900） */}
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar variant="dense">
          <Typography variant="subtitle1">Tasks</Typography>
        </Toolbar>
      </AppBar>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Fab size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Button variant="contained" color="inherit">
          Archive
        </Button>
        <Avatar />
        <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        <ButtonGroup variant="contained" aria-label="Sort">
          <Button>Name</Button>
          <Button>Date</Button>
        </ButtonGroup>
      </ControlRow>
      {/* maxItemsで畳むと、省略の印がgrey.100の地で出る */}
      <Breadcrumbs maxItems={2} aria-label="Location">
        <Link href="#home" underline="hover" color="inherit">
          Home
        </Link>
        <Link href="#projects" underline="hover" color="inherit">
          Projects
        </Link>
        <Link href="#docs" underline="hover" color="inherit">
          Docs
        </Link>
        <Typography color="textPrimary">Release notes</Typography>
      </Breadcrumbs>
      <Stepper activeStep={1} alternativeLabel>
        {STEPS.map((step) => (
          <Step key={step}>
            <StepLabel>{step}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <Switch slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': 'Repeat weekly' } }} />
      </ControlRow>
      <Slider defaultValue={30} disabled aria-label="Progress (locked)" />
      {/* 値のラベルの地はgrey.600。見本は動かないので、いつも出す */}
      <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" sx={{ mt: 3 }} />
    </Stack>
  );
}

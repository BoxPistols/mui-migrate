import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 入力の部品を横に並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
});

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* Typographyのcolorにtext.*を指定する */}
      <Stack spacing={0.5}>
        <Typography color="textPrimary">Write the release notes</Typography>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Typography variant="body2" color="textDisabled">
          Archived task
        </Typography>
      </Stack>
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" disabled />
      </Tabs>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
        <TextField label="Owner" defaultValue="Unassigned" helperText="Locked" disabled />
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
        <FormControlLabel control={<Checkbox />} label="Repeat weekly" disabled />
      </ControlRow>
    </Stack>
  );
}

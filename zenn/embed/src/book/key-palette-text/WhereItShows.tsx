import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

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
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
        <TextField label="Owner" defaultValue="Unassigned" helperText="Locked" disabled />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
        <FormControlLabel control={<Checkbox />} label="Repeat weekly" disabled />
      </Stack>
    </Stack>
  );
}

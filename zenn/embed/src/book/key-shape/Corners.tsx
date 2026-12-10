import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const THEMES = [
  { label: 'shape.borderRadius: 4 (default)', theme: createTheme() },
  { label: 'shape.borderRadius: 12', theme: createTheme({ shape: { borderRadius: 12 } }) },
];

export default function Corners() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ width: 300, maxWidth: '100%', p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Avatar variant="rounded">TL</Avatar>
            </Stack>
            <TextField size="small" label="Task name" defaultValue="Write report" />
            <ToggleButtonGroup size="small" value="all" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <Paper variant="outlined" sx={{ p: 1.5 }}>
              Paper: 3 tasks due today
            </Paper>
            <Alert severity="info">Alert: 1 task is overdue</Alert>
            <Box>
              {/* Chipの角はshape.borderRadiusを使わない（高さの半分の16px） */}
              <Chip label="Chip: not affected" />
            </Box>
          </Stack>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

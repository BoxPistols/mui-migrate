import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる。mui-migrate modernize の flat レシピと同じ式
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const SMALL = { defaultProps: { size: 'small' } } as const;

// mui-migrate modernize の全レシピ（flat、ripple、compact、corners、text、spacing、label、motion）と同じ設定
const reset = createTheme({
  shadows: softShadows(),
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiButtonGroup: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }) },
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiIconButton: SMALL,
    MuiFab: SMALL,
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: SMALL,
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) },
    },
    MuiCheckbox: SMALL,
    MuiRadio: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: SMALL,
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
    MuiTable: SMALL,
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: { styleOverrides: { root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }) } },
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'Reset theme', theme: reset },
];

const TASKS = [
  { title: 'Write report', status: 'Open' },
  { title: 'Review budget', status: 'Done' },
];

function Screen() {
  return (
    <Stack spacing={2}>
      <AppBar position="static">
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>Tasks</Typography>
          <Button color="inherit">New task</Button>
        </Toolbar>
      </AppBar>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1}>
              <TextField label="Title" defaultValue="Write report" sx={{ flex: 1, minWidth: 0 }} />
              <TextField select label="Status" defaultValue="open" sx={{ flex: 1, minWidth: 0 }}>
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </TextField>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Chip label="Due Fri" />
              <Box sx={{ flexGrow: 1 }} />
              <Button variant="outlined">Cancel</Button>
              <Button variant="contained">Save</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.title}>
              <TableCell>{task.title}</TableCell>
              <TableCell>{task.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function BeforeAfter() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 1, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Screen />
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

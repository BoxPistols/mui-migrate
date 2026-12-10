import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows, Theme, ThemeOptions } from '@mui/material/styles';

// 「MUIリセット」の6章で作ったテーマの設定。mui-migrate modernize の全レシピ（focusRing は theme）と同じ値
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

const resetOptions: ThemeOptions = {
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
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Reset theme (light)', theme: createTheme({ palette: { mode: 'light' } }, resetOptions) },
  { label: 'Reset theme (dark)', theme: createTheme({ palette: { mode: 'dark' } }, resetOptions) },
];

export default function LightDark() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Chip label="Open" color="primary" />
                    <Box sx={{ flexGrow: 1 }} />
                    <Button variant="outlined">Cancel</Button>
                    <Button variant="contained">Save</Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
                  </TableCell>
                  <TableCell>Review budget</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox slotProps={{ input: { 'aria-label': 'Done' } }} />
                  </TableCell>
                  <TableCell>Plan sprint</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            {/* Menu（8段）は別の場所に描かれるので、同じ段のPaperで見せる */}
            <Paper elevation={8}>
              <MenuList>
                <MenuItem>Edit</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuList>
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

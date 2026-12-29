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
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme, ThemeOptions } from '@mui/material/styles';

// 「MUIリセット」の7章で作ったテーマの設定。mui-migrate modernize の全レシピ（focusRing は theme）と同じ値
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
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiButtonGroup: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'default' },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }),
        colorDefault: ({ theme }) => ({ backgroundColor: (theme.vars || theme).palette.background.paper, color: (theme.vars || theme).palette.text.primary }),
      },
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiIconButton: { ...SMALL, styleOverrides: { sizeSmall: { padding: 4 } } },
    MuiFab: SMALL,
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: {
      ...SMALL,
      styleOverrides: { root: { '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': { paddingTop: 2, paddingBottom: 2 } } },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
        filled: ({ theme, ownerState: { color } }) => {
          const { palette } = theme.vars || theme;
          const main = color && color !== 'default' ? palette[color]?.main : undefined;
          if (!main) return {};
          const text = `color-mix(in srgb, ${main} 35%, ${palette.text.primary})`;
          const active = { backgroundColor: `color-mix(in srgb, ${main} 20%, ${palette.background.paper})` };
          return {
            backgroundColor: `color-mix(in srgb, ${main} 12%, ${palette.background.paper})`,
            color: text,
            '&.MuiChip-clickable:hover': active,
            '&.Mui-focusVisible': active,
            '& .MuiChip-deleteIcon, & .MuiChip-deleteIcon:hover': { color: text },
          };
        },
      },
    },
    MuiCheckbox: SMALL,
    MuiRadio: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: { ...SMALL, styleOverrides: { sizeSmall: { minHeight: 32, paddingTop: 3, paddingBottom: 3 } } },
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
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        root: ({ ownerState }) => (ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: ({ ownerState }) => (ownerState.multiline && ownerState.hiddenLabel && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.hiddenLabel && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
};

function createResetTheme(base: ThemeOptions = {}) {
  // transitions.create()の既定の長さは、createTheme()の1つめの引数で決まる。2つめ以降に書いても変わらないので、transitionsだけは1つめに入れる
  const { transitions, ...rest } = resetOptions;
  return createTheme({ ...base, transitions: { ...base.transitions, ...transitions } }, rest);
}

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Reset theme (light)', theme: createResetTheme({ palette: { mode: 'light' } }) },
  { label: 'Reset theme (dark)', theme: createResetTheme({ palette: { mode: 'dark' } }) },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

export default function LightDark() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Actions direction="row">
                    <Chip label="Open" color="primary" />
                    <Stack direction="row" spacing={1}>
                      <Button variant="outlined">Cancel</Button>
                      <Button variant="contained">Save</Button>
                    </Stack>
                  </Actions>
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
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

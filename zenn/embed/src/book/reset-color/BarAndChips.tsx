import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme, ThemeOptions } from '@mui/material/styles';

// mui-migrate modernize の color のレシピと同じ設定
const color: ThemeOptions = {
  components: {
    MuiAppBar: {
      defaultProps: { color: 'default' },
      styleOverrides: {
        colorDefault: ({ theme }) => ({
          backgroundColor: (theme.vars || theme).palette.background.paper,
          color: (theme.vars || theme).palette.text.primary,
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        filled: ({ theme, ownerState: { color } }) => {
          const { palette } = theme.vars || theme;
          const main = color && color !== 'default' ? palette[color]?.main : undefined;
          if (!main) return {};
          const text = `color-mix(in srgb, ${main} 40%, ${palette.text.primary})`;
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
  },
};

// 影と線の違いが混ざらないように、4つとも、上のバーの影を外して下に線を引く
const bar: ThemeOptions = {
  components: {
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }) },
    },
  },
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default (light)', theme: createTheme({}, bar) },
  { label: 'With color (light)', theme: createTheme({}, bar, color) },
  { label: 'Default (dark)', theme: createTheme({ palette: { mode: 'dark' } }, bar) },
  { label: 'With color (dark)', theme: createTheme({ palette: { mode: 'dark' } }, bar, color) },
];

const STATUSES: { label: string; color: ChipProps['color'] }[] = [
  { label: 'Not started', color: 'default' },
  { label: 'In progress', color: 'primary' },
  { label: 'Planned', color: 'secondary' },
  { label: 'New', color: 'info' },
  { label: 'Done', color: 'success' },
  { label: 'In review', color: 'warning' },
  { label: 'Overdue', color: 'error' },
];

// 4つのテーマを2列に並べる
const ThemeGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// テーマの名前
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 題が残りの幅を取り、ボタンを右に寄せる
const BarTitle = styled(Typography)({
  flexGrow: 1,
});

// 状態のChipを並べ、入らないぶんは折り返す
const Statuses = styled(Stack)({
  flexWrap: 'wrap',
});

export default function BarAndChips() {
  return (
    <ThemeGrid>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <AppBar position="static">
              <Toolbar variant="dense">
                <BarTitle>Tasks</BarTitle>
                <Button color="inherit">Export</Button>
              </Toolbar>
            </AppBar>
            <Statuses direction="row" spacing={1} useFlexGap>
              {STATUSES.map((status) => (
                <Chip key={status.label} label={status.label} color={status.color} size="small" />
              ))}
            </Statuses>
          </Surface>
        </ThemeProvider>
      ))}
    </ThemeGrid>
  );
}

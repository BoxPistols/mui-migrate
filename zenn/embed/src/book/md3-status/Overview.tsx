import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右: 色・角・影・文字の形だけを MD3 の基準の値に寄せたテーマ。部品の構造は変えていない
const md3Like = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff' },
    secondary: { main: '#625b71', contrastText: '#ffffff' },
    background: { default: '#fef7ff', paper: '#f7f2fa' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
  },
  typography: {
    button: { textTransform: 'none', letterSpacing: '0.00625rem' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 9999, paddingInline: 24 } },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 8 } } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent' },
    },
    MuiFab: {
      styleOverrides: {
        root: { borderRadius: 16, backgroundColor: '#eaddff', color: '#21005d', '&:hover': { backgroundColor: '#d0bcff' } },
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme (Material Design 2)', theme: createTheme() },
  { label: 'Theme moved toward MD3', theme: md3Like },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 下にCardActionsが続くので、下の余白を詰める
const TaskCardContent = styled(CardContent)(({ theme }) => ({
  paddingBottom: theme.spacing(1),
}));

// タスクの題と状態のChipを1行に並べる
const TaskHeader = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  marginBottom: theme.spacing(0.5),
}));

// 題が残りの幅を取り、Chipを右の端に寄せる
const TaskTitle = styled(Typography)({ flexGrow: 1 });

// 絞り込みのスイッチを左に、タスクを足すFabを右に置く
const FooterRow = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

// Switchと、その右の文字を縦の中央でそろえる
const FilterSwitch = styled(Stack)({ alignItems: 'center' });

export default function Overview() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <AppBar position="static">
              <Toolbar variant="dense">
                <Typography variant="h6" component="span">
                  Tasks
                </Typography>
              </Toolbar>
            </AppBar>
            <Card>
              <TaskCardContent>
                <TaskHeader direction="row" spacing={1}>
                  <TaskTitle variant="subtitle1">Write release notes</TaskTitle>
                  <Chip size="small" label="Open" />
                </TaskHeader>
                <Typography variant="body2" color="textSecondary">
                  Assignee: Alex, due Friday
                </Typography>
              </TaskCardContent>
              <CardActions>
                <Button variant="contained" size="small">
                  Mark done
                </Button>
                <Button size="small">Edit</Button>
              </CardActions>
            </Card>
            <FooterRow direction="row" spacing={1}>
              <FilterSwitch direction="row">
                <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
                <Typography variant="body2">Show done</Typography>
              </FilterSwitch>
              <Fab color="primary" size="medium" aria-label="Add task">
                <AddIcon />
              </Fab>
            </FooterRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

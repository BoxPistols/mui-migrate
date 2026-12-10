import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import OutlinedInput from '@mui/material/OutlinedInput';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: shape.borderRadius を MD3 の extra large（28）にしたテーマ。角を読む部品がすべて28pxになる
const globalCorners = createTheme({ shape: { borderRadius: 28 } });

// 右: Button の角だけを丸くしたテーマ。ButtonGroup の外側の箱と ToggleButton は shape.borderRadius（4）のまま
const buttonOnly = createTheme({
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 9999 } } },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'shape.borderRadius: 28', theme: globalCorners },
  { label: 'MuiButton borderRadius: 9999 only', theme: buttonOnly },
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

// 列の見出しにする等幅のコードのラベル。
// 見本の高さが上限の500pxに近いので、行の高さが増えるcaptionにせず、body1の行の高さのまま文字だけ12pxにする
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body1,
  fontFamily: 'monospace',
  fontSize: theme.typography.pxToRem(12),
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// Surfaceは子を横いっぱいに広げるので、ボタンのグループは中身の幅のまま左に寄せる
const TaskActions = styled(ButtonGroup)({ alignSelf: 'flex-start' });
const TaskFilter = styled(ToggleButtonGroup)({ alignSelf: 'flex-start' });

// Menuの面（PopoverのPaper）と同じく、はみ出しを隠す。Menuは別の場所に描かれて見本に出ない
const MenuSurface = styled(Paper)({
  overflowX: 'hidden',
  overflowY: 'auto',
});

// sxの数で書いた角がshape.borderRadiusの倍になることを見せる箱なので、ここだけsxで書く。
// sxのborderRadius: 1は、shape.borderRadiusの1倍になる
function SxCorner() {
  return (
    <Paper variant="outlined" sx={{ p: 1, borderRadius: 1 }}>
      sx borderRadius: 1
    </Paper>
  );
}

export default function LargeCorners() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <OutlinedInput defaultValue="Write report" inputProps={{ 'aria-label': 'Task name' }} />
            <TaskActions variant="contained" aria-label="Task actions">
              <Button>Edit</Button>
              <Button>Move</Button>
              <Button>Archive</Button>
            </TaskActions>
            <TaskFilter size="small" value="open" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </TaskFilter>
            <Alert severity="warning">2 tasks are overdue</Alert>
            <MenuSurface elevation={8}>
              <MenuList dense>
                <MenuItem selected>Sort by due date</MenuItem>
                <MenuItem>Sort by assignee</MenuItem>
              </MenuList>
            </MenuSurface>
            <SxCorner />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

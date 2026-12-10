import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// typography.button を読む部品（Button、Tab、ToggleButton、Fab）は、ここを変えるとまとめて変わる。text レシピと同じ値
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default (uppercase)', theme: createTheme() },
  {
    label: "textTransform: 'none'",
    theme: createTheme({ typography: { button: { textTransform: 'none', letterSpacing: 0 } } }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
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

// 幅が足りないときに折り返すボタンの並び
const ButtonRow = styled(Stack)({
  flexWrap: 'wrap',
});

// Fabの文字の前に置くアイコン
const LeadingIcon = styled(AddIcon)(({ theme }) => ({
  marginRight: theme.spacing(1),
}));

export default function ButtonText() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <ButtonRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Export CSV</Button>
              <Button>Show details</Button>
            </ButtonRow>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All tasks" />
              <Tab label="Assigned to me" />
            </Tabs>
            <ToggleButtonGroup size="small" value="list" aria-label="View">
              <ToggleButton value="list">List view</ToggleButton>
              <ToggleButton value="board">Board view</ToggleButton>
            </ToggleButtonGroup>
            <Fab variant="extended" size="medium" color="primary">
              <LeadingIcon />
              New task
            </Fab>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

import AppBar from '@mui/material/AppBar';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Toolbar from '@mui/material/Toolbar';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// compact レシピのうち、Toolbar・Table・List のぶん
const compact = createTheme({
  components: {
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'compact recipe', theme: compact },
];

const TASKS = [
  { title: 'Write report', owner: 'Alex', due: 'Fri' },
  { title: 'Review budget', owner: 'Sam', due: 'Mon' },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function TableList() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <AppBar position="static" elevation={0}>
              <Toolbar>Tasks</Toolbar>
            </AppBar>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Owner</TableCell>
                  <TableCell>Due</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TASKS.map((task) => (
                  <TableRow key={task.title}>
                    <TableCell>{task.title}</TableCell>
                    <TableCell>{task.owner}</TableCell>
                    <TableCell>{task.due}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Paper variant="outlined">
              <List disablePadding>
                {TASKS.map((task) => (
                  <ListItemButton key={task.title}>
                    <ListItemText primary={task.title} secondary={`Due ${task.due}`} />
                  </ListItemButton>
                ))}
              </List>
            </Paper>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

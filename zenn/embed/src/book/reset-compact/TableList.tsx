import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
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
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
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

export default function TableList() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 1, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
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
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

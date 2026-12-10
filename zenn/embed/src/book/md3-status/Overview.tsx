import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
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
import { ThemeProvider, createTheme } from '@mui/material/styles';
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

export default function Overview() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <AppBar position="static">
              <Toolbar variant="dense">
                <Typography variant="h6" component="span">
                  Tasks
                </Typography>
              </Toolbar>
            </AppBar>
            <Card>
              <CardContent sx={{ pb: 1 }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="subtitle1" sx={{ flexGrow: 1 }}>
                    Write release notes
                  </Typography>
                  <Chip size="small" label="Open" />
                </Stack>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Assignee: Alex, due Friday
                </Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained" size="small">
                  Mark done
                </Button>
                <Button size="small">Edit</Button>
              </CardActions>
            </Card>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
              <Stack direction="row" sx={{ alignItems: 'center' }}>
                <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
                <Typography variant="body2">Show done</Typography>
              </Stack>
              <Fab color="primary" size="medium" aria-label="Add task">
                <AddIcon />
              </Fab>
            </Stack>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

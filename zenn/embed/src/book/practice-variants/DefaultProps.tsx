import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// 同じJSXを、既定のテーマと、defaultProps・styleOverridesを書いたテーマで描く
const compact = createTheme({
  components: {
    MuiButton: {
      defaultProps: { size: 'small', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small', variant: 'outlined' },
    },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
    },
    MuiList: {
      defaultProps: { dense: true },
    },
    MuiListItemText: {
      // slotPropsは、使う側で書いたslotPropsとスロットごとに混ぜられる
      defaultProps: {
        slotProps: {
          primary: { sx: { fontWeight: 500 } },
          secondary: { variant: 'caption' },
        },
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'defaultProps + styleOverrides', theme: compact },
];

function Sample() {
  return (
    <Paper sx={{ p: 1.5 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
        <Typography sx={{ flex: 1, fontWeight: 500 }}>Tasks</Typography>
        <Chip label="3 open" />
        <Button variant="contained">Add task</Button>
      </Stack>
      <List disablePadding>
        <ListItem disableGutters>
          <ListItemText primary="Write tests" secondary="Alex · Due Dec 14" />
        </ListItem>
        <ListItem disableGutters>
          <ListItemText primary="Review the release notes" secondary="Sam · Due Dec 18" />
        </ListItem>
      </List>
    </Paper>
  );
}

export default function DefaultProps() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Sample />
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

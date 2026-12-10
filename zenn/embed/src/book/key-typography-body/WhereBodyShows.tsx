import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// body1はListItemTextの主な文字とTextFieldの入力欄、body2は副の文字とAlertとTableCellに出る
const customTheme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem' },
    body2: { fontSize: '0.8125rem', lineHeight: 1.5 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme (body1: 16px, body2: 14px)', createTheme()],
  ['body1: 15px, body2: 13px', customTheme],
];

export default function WhereBodyShows() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <List disablePadding>
              <ListItem disableGutters>
                <ListItemText primary="Write tests" secondary="Due Friday · 2 comments" />
              </ListItem>
            </List>
            <TextField size="small" label="Task name" sx={{ my: 1.5 }} />
            <Alert severity="info" sx={{ mb: 1.5 }}>
              3 tasks are due this week.
            </Alert>
            <Table size="small" aria-label="Tasks">
              <TableBody>
                <TableRow>
                  <TableCell>Review the release notes</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

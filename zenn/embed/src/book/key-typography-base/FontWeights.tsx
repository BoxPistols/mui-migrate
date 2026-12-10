import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontWeightMedium: 500 (default)', createTheme()],
  // h6・subtitle2・buttonの太さと、fontWeightMediumを直接読む部品が変わる
  ['fontWeightMedium: 700', createTheme({ typography: { fontWeightMedium: 700 } })],
];

export default function FontWeights() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', my: 1.5 }}>
              <Button variant="contained">Add task</Button>
              <Badge badgeContent={4} color="primary">
                <Typography>Inbox</Typography>
              </Badge>
            </Stack>
            <Table size="small" aria-label="Tasks">
              <TableHead>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>Write tests</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <Alert variant="filled" severity="success" sx={{ mt: 1.5 }}>
              2 tasks completed today.
            </Alert>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

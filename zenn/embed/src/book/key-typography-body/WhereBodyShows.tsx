import Alert from '@mui/material/Alert';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// body1はListItemTextの主な文字と入力欄の文字、body2は副の文字とAlertとTableCellに出る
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

// 2つのテーマを左右に並べて比べる
const PanelGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

export default function WhereBodyShows() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5} useFlexGap>
            <div>
              <Typography variant="overline" component="p" color="textSecondary">
                {label}
              </Typography>
              <List disablePadding>
                <ListItem disableGutters>
                  <ListItemText primary="Write tests" secondary="Due Friday · 2 comments" />
                </ListItem>
              </List>
            </div>
            {/* 縦に並べたStackは子を幅いっぱいに伸ばすので、入力欄も箱の幅になる */}
            <OutlinedInput size="small" defaultValue="Draft the outline" inputProps={{ 'aria-label': 'Task name' }} />
            <Alert severity="info">3 tasks are due this week.</Alert>
            <Table size="small" aria-label="Tasks">
              <TableBody>
                <TableRow>
                  <TableCell>Review the release notes</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}

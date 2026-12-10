import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontWeightMedium: 500 (default)', createTheme()],
  // h6・subtitle2・buttonの太さと、fontWeightMediumを直接読む部品が変わる
  ['fontWeightMedium: 700', createTheme({ typography: { fontWeightMedium: 700 } })],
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
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const ActionRow = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  alignItems: 'center',
  marginTop: theme.spacing(1.5),
  marginBottom: theme.spacing(1.5),
}));

const SummaryAlert = styled(Alert)(({ theme }) => ({
  marginTop: theme.spacing(1.5),
}));

export default function FontWeights() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <ActionRow direction="row" spacing={3} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Badge badgeContent={4} color="primary">
                <Typography>Inbox</Typography>
              </Badge>
            </ActionRow>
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
            <SummaryAlert variant="filled" severity="success">
              2 tasks completed today.
            </SummaryAlert>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}

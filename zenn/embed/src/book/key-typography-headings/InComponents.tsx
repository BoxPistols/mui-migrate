import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// CardHeaderのtitleはh5、DialogTitleはh6のバリアントで描かれる
const customTheme = createTheme({
  typography: {
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1.125rem', fontWeight: 700 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['h5: 1.25rem / 600, h6: 1.125rem / 700', customTheme],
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

// CardHeaderのすぐ下に置く本文。上の余白はCardHeaderの下の余白に任せる
const CardBody = styled(CardContent)({
  paddingTop: 0,
});

// DialogContentの代わりに、DialogTitleと同じ左右の余白を持たせる
const DialogBody = styled(DialogContentText)(({ theme }) => ({
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  paddingBottom: theme.spacing(2),
}));

export default function InComponents() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Stack spacing={2}>
              <Card variant="outlined">
                <CardHeader title="Release tasks" subheader="Due Friday" />
                <CardBody>
                  <Typography variant="body2">4 of 6 tasks are done.</Typography>
                </CardBody>
              </Card>
              {/* DialogTitleはDialogの外でも描ける。見本は動かないので、開いたDialogの代わりにPaperに置く */}
              <Paper variant="outlined">
                <DialogTitle>Delete this task?</DialogTitle>
                <DialogBody>The task and its comments will be removed.</DialogBody>
              </Paper>
            </Stack>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}

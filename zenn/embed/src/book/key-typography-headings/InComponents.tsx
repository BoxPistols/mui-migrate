import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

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

export default function InComponents() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Stack spacing={2}>
              <Card variant="outlined">
                <CardHeader title="Release tasks" subheader="Due Friday" />
                <CardContent sx={{ pt: 0 }}>
                  <Typography variant="body2">4 of 6 tasks are done.</Typography>
                </CardContent>
              </Card>
              {/* DialogTitleはDialogの外でも描ける。見本は動かないので、開いたDialogの代わりにPaperに置く */}
              <Paper variant="outlined">
                <DialogTitle>Delete this task?</DialogTitle>
                <DialogContentText sx={{ px: 3, pb: 2 }}>The task and its comments will be removed.</DialogContentText>
              </Paper>
            </Stack>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

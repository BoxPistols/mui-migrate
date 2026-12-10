import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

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
          secondary: { variant: 'caption' },
        },
      },
      // どの画面でも同じにする見た目は、defaultPropsのsxでなくstyleOverridesに書く
      styleOverrides: {
        primary: ({ theme }) => ({ fontWeight: theme.typography.fontWeightMedium }),
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'defaultProps + styleOverrides', theme: compact },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で囲む箱。入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル。箱の1行めに置く
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
}));

function Sample() {
  return (
    <Paper sx={{ p: 1.5 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
        <Typography variant="subtitle1" component="p" sx={{ flex: 1, fontWeight: 'medium' }}>
          Tasks
        </Typography>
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
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <CodeLabel>{label}</CodeLabel>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

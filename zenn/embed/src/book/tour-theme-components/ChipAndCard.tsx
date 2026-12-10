import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

let theme = createTheme();

theme = createTheme(theme, {
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          fontWeight: 600,
          '&.Mui-disabled': { color: theme.palette.text.secondary },
        },
        label: { paddingInline: theme.spacing(1) },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 2, borderColor: theme.palette.primary.main },
            },
          ],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'styleOverrides + variants', theme },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function Sample() {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1}>
        <Chip label="Done" />
        <Chip label="On hold" disabled />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Card>
          <CardContent>Draft</CardContent>
        </Card>
        <Card variant="outlined">
          <CardContent>Review</CardContent>
        </Card>
      </Stack>
    </Stack>
  );
}

// 同じChipとCardを、componentsを書く前と書いた後のテーマで描く
export default function ChipAndCard() {
  return (
    <Columns>
      {THEMES.map((item) => (
        <ThemeProvider key={item.label} theme={item.theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{item.label}</Caption>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

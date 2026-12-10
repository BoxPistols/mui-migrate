import { blue } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 章のcolorSchemesの2つの配色を、見本では入れ子のテーマ2つで並べて描く
const SCHEMES = [
  { label: 'colorSchemes.light', theme: createTheme({ palette: { mode: 'light', primary: { main: blue[700] } } }) },
  { label: 'colorSchemes.dark', theme: createTheme({ palette: { mode: 'dark', primary: { main: blue[300] } } }) },
];

// 2つの配色を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// その配色の地の色と文字の色で描く面
const SchemeCard = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// ボタンとChipの並び
const Actions = styled(Stack)({ alignItems: 'center' });

export default function LightAndDark() {
  return (
    <Columns>
      {SCHEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <SchemeCard spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Typography variant="body1">Review the pull request</Typography>
            <Typography variant="body2" color="textSecondary">
              Due tomorrow
            </Typography>
            <Actions direction="row" spacing={1}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" variant="outlined" />
            </Actions>
          </SchemeCard>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

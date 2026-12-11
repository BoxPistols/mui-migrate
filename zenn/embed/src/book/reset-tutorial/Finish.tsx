import { ThemeProvider, styled } from '@mui/material/styles';
import { TaskBoard } from './TaskBoard';
// この章の6つの手順を終えたときのテーマ
import { theme } from './theme';

// 見本の箱。読んでいるページがダークでも、このテーマの地の色と文字の色で描く
const Frame = styled('div')(({ theme }) => ({
  width: '100%',
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.default,
}));

const Caption = styled('p')(({ theme }) => ({
  ...theme.typography.caption,
  margin: 0,
  padding: theme.spacing(0.5, 2),
  color: theme.palette.text.secondary,
}));

export default function Finish() {
  return (
    <ThemeProvider theme={theme}>
      <Frame>
        <Caption>After the six steps: createTheme(reset)</Caption>
        <TaskBoard />
      </Frame>
    </ThemeProvider>
  );
}

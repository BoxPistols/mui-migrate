import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { TaskBoard } from './TaskBoard';

// 何も渡さないテーマ。MUIの既定の見た目になる
const theme = createTheme();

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

export default function Start() {
  return (
    <ThemeProvider theme={theme}>
      <Frame>
        <Caption>Default theme: createTheme()</Caption>
        <TaskBoard />
      </Frame>
    </ThemeProvider>
  );
}

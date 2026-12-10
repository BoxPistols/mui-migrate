// このデモはsxに足した省略形toneの説明なので、toneだけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// paletteの色の名前1つで、地の色と文字の色を決める省略形toneを足す
const theme = createTheme({
  unstable_sxConfig: {
    tone: {
      themeKey: 'palette',
      cssProperty: false,
      transform: (value) => {
        // paletteに無い名前ではvalueが文字のままになるので、何も出さない
        if (typeof value !== 'object' || value === null) return {};
        const color = value as { main: string; contrastText: string };
        return { backgroundColor: color.main, color: color.contrastText };
      },
    },
  },
});

const TITLE_WIDTH = 120;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

const TaskRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

const TaskTitle = styled(Typography)({
  width: TITLE_WIDTH,
});

// 状態のラベルの形。地の色と文字の色は、sxのtoneで決める
const StatusBadge = styled('div')(({ theme }) => ({
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  ...theme.typography.body2,
}));

const ToneCode = styled(Typography)({
  fontFamily: 'monospace',
});

function TaskLine({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  return (
    <TaskRow direction="row" spacing={2} useFlexGap>
      <TaskTitle variant="body2">{title}</TaskTitle>
      {children}
      <ToneCode variant="caption">{code}</ToneCode>
    </TaskRow>
  );
}

export default function CustomShorthand() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={1}>
        <TaskLine title="Write report" code="tone: 'success'">
          <StatusBadge sx={{ tone: 'success' }}>Done</StatusBadge>
        </TaskLine>
        <TaskLine title="Review PR" code="tone: 'warning'">
          <StatusBadge sx={{ tone: 'warning' }}>Waiting</StatusBadge>
        </TaskLine>
        <TaskLine title="Fix login bug" code="tone: 'error'">
          <StatusBadge sx={{ tone: 'error' }}>Blocked</StatusBadge>
        </TaskLine>
        <TaskLine title="Plan sprint" code="tone: 'info'">
          <StatusBadge sx={{ tone: 'info' }}>Next</StatusBadge>
        </TaskLine>
      </Surface>
    </ThemeProvider>
  );
}

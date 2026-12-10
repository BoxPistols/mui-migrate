import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const tasks = [
  { id: '1', name: 'Fix the login bug', progress: 10 },
  { id: '2', name: 'Write the release notes', progress: 45 },
  { id: '3', name: 'Review the pull request', progress: 90 },
];

// 複数の画面で同じ見た目：テーマのstyleOverrides（どの画面でも同じ角の丸さのChip）
const theme = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } } },
  },
});

// この見本のテーマはcssVariablesを有効にしていないので、色は(theme.vars ?? theme)で読む

// .map()で件数ぶん並ぶ要素：styledで名前を付けた部品（タスク一覧の各行）
const TaskRow = styled(ListItem)(({ theme }) => ({
  gap: theme.spacing(2),
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// 行の中で、名前とバーが残りの幅を取る
const TaskBody = styled(Stack)({ flex: 1 });

// 行のデータで見た目が変わる：状態はpropsとvariants、連続した値はCSS変数
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: (theme.vars ?? theme).palette.error.light } }],
}));
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--progress)',
  height: theme.spacing(0.75),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

// 色・余白の値：テーマの値（'#333'ではなく、テーマのtext.secondary）
const DueDate = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function ThreePlaces() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {/* 1か所だけの調整：sxのまま（見出しの下だけ余白を広げる）。文字の大きさはvariant */}
        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
          Tasks
        </Typography>
        <List disablePadding>
          {tasks.map((task) => (
            <TaskRow key={task.id}>
              <ProgressChip label={`${task.progress}%`} late={task.progress < 20} />
              <TaskBody spacing={0.5}>
                <Typography variant="body2">{task.name}</Typography>
                <Bar style={{ '--progress': `${task.progress}%` } as CSSProperties} />
              </TaskBody>
              <DueDate variant="caption">Due Fri</DueDate>
            </TaskRow>
          ))}
        </List>
      </Surface>
    </ThemeProvider>
  );
}

// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
  { id: '3', name: 'Fix the login bug' },
];

// 正解例：行の見た目に名前を付ける。見本の外側のテーマはcssVariablesなのでtheme.varsがある
const TaskRow = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
  '&:hover': { backgroundColor: theme.vars.palette.action.hover },
}));

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 200;

// 3つの書き方を並べる
const Columns = styled(Stack)({ width: '100%', flexWrap: 'wrap' });

// 1つの書き方を囲む枠
const Column = styled('div')(({ theme }) => ({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// 左の2つは同じ見た目になる。右の子セレクタの例は素のdivなので、ListItemの左右の余白が無い
export default function TaskRows() {
  return (
    <Columns direction="row" spacing={2} useFlexGap>
      <Column>
        <Caption variant="caption">sx in .map()</Caption>
        <List disablePadding>
          {tasks.map((task) => (
            // 直す前の書き方。行の数だけ同じsxを書いている
            <ListItem
              key={task.id}
              sx={{ py: 1.5, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
            >
              {task.name}
            </ListItem>
          ))}
        </List>
      </Column>
      <Column>
        <Caption variant="caption">styled TaskRow</Caption>
        <List disablePadding>
          {tasks.map((task) => (
            <TaskRow key={task.id}>{task.name}</TaskRow>
          ))}
        </List>
      </Column>
      <Column>
        <Caption variant="caption">one sx + child selector</Caption>
        {/* 親の1つのsxに子セレクタで書く。スタイルを作る場所が1か所になる */}
        <Box
          sx={{
            '& .row': { display: 'flex', py: 1.5, borderBottom: 1, borderColor: 'divider' },
            '& .row-name': { flex: 1 },
          }}
        >
          {tasks.map((task) => (
            <div key={task.id} className="row">
              <div className="row-name">{task.name}</div>
            </div>
          ))}
        </Box>
      </Column>
    </Columns>
  );
}

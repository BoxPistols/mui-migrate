// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// アンチパターン：1回しか使わない見出しのために部品を作っている
const TaskListTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 2つの書き方を並べる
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
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

function Rows() {
  return (
    <List disablePadding>
      <ListItem divider>Write the release notes</ListItem>
      <ListItem divider>Review the pull request</ListItem>
    </List>
  );
}

// どちらの書き方でも、見出しの下の余白は同じ16pxになる
export default function OneOff() {
  return (
    <Columns direction="row" spacing={2} useFlexGap>
      <Column>
        <Caption variant="caption">styled(Typography)</Caption>
        <TaskListTitle variant="h6">Tasks</TaskListTitle>
        <Rows />
      </Column>
      <Column>
        <Caption variant="caption">{'sx={{ mb: 2 }}'}</Caption>
        {/* 正解例：1か所だけの調整は、その場にsxで書く */}
        <Typography variant="h6" sx={{ mb: 2 }}>
          Tasks
        </Typography>
        <Rows />
      </Column>
    </Columns>
  );
}

// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 境目の19と20を含むデータ
const tasks = [
  { id: '1', name: 'Fix the login bug', progress: 10 },
  { id: '2', name: 'Write the release notes', progress: 19 },
  { id: '3', name: 'Update the guide', progress: 20 },
  { id: '4', name: 'Review the pull request', progress: 80 },
];

// 状態に名前を付け、見た目は variants で切り替える
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: theme.vars.palette.error.light } }],
}));

// 連続した値はCSS変数で渡す
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--progress)',
  height: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.primary.main,
}));

// Chipとタスクの名前を横に並べた1行
const TaskLine = styled(Stack)({ alignItems: 'center' });

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 2つの渡し方を並べる
const Columns = styled(Stack)({ width: '100%', flexWrap: 'wrap' });

// 1つの渡し方を囲む枠
const Column = styled(Stack)(({ theme }) => ({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

export default function ProgressChips() {
  return (
    <Columns direction="row" spacing={2} useFlexGap>
      <Column spacing={1.5}>
        <Caption variant="caption">props + variants</Caption>
        {tasks.map((t) => (
          <TaskLine key={t.id} direction="row" spacing={1}>
            <ProgressChip label={`${t.progress}%`} late={t.progress < 20} />
            <Typography variant="body2">{t.name}</Typography>
          </TaskLine>
        ))}
      </Column>
      <Column spacing={1.5}>
        <Caption variant="caption">CSS variable --progress</Caption>
        {tasks.map((t) => (
          <div key={t.id}>
            <Typography variant="body2">{t.name}</Typography>
            <Bar style={{ '--progress': `${t.progress}%` } as CSSProperties} />
          </div>
        ))}
      </Column>
    </Columns>
  );
}

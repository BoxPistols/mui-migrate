import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();

// 引数の数ごとに、paddingの値として使ったときの見え方を並べる
const CALLS: { label: string; args: number[] }[] = [
  { label: 'spacing(2)', args: [2] },
  { label: 'spacing(1, 3)', args: [1, 3] },
  { label: 'spacing(1, 3, 2)', args: [1, 3, 2] },
  { label: 'spacing(1, 2, 3, 4)', args: [1, 2, 3, 4] },
];

function call(args: number[]) {
  const [a, b, c, d] = args;
  if (args.length === 1) return plain.spacing(a);
  if (args.length === 2) return plain.spacing(a, b);
  if (args.length === 3) return plain.spacing(a, b, c);
  return plain.spacing(a, b, c, d);
}

const CALL_COLUMN_WIDTH = 150;

const CallColumn = styled(Stack)({
  width: CALL_COLUMN_WIDTH,
});

// 呼び方と戻り値は等幅で見せる。等幅の13pxと12pxに当たるvariantが無いので、大きさをここで決める
const CallLabel = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const ReturnValue = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
})) as typeof Typography;

// 色の付いた部分がpadding。値は呼び方ごとに違うので、CSS変数で受け取る
const PaddingArea = styled('div')(({ theme }) => ({
  alignSelf: 'flex-start',
  padding: 'var(--padding)',
  backgroundColor: (theme.vars ?? theme).palette.primary.light,
  borderRadius: theme.shape.borderRadius,
}));

// paddingの内側に置くタスクの行
const TaskCell = styled('div')(({ theme }) => ({
  padding: theme.spacing(0.5, 1),
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  fontSize: 13,
}));

export default function Arguments() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {CALLS.map(({ label, args }) => (
        <CallColumn key={label} spacing={0.5}>
          <CallLabel component="code">{label}</CallLabel>
          <ReturnValue component="code">&quot;{call(args)}&quot;</ReturnValue>
          <PaddingArea style={{ '--padding': call(args) } as CSSProperties}>
            <TaskCell>Task</TaskCell>
          </PaddingArea>
        </CallColumn>
      ))}
    </Stack>
  );
}

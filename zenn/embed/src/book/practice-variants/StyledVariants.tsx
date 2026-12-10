import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Status = 'todo' | 'doing' | 'done' | 'blocked';
type Size = 'sm' | 'md';

interface StatusLabelProps {
  status: Status;
  size?: Size;
}

// 自分の部品にバリアントを持たせる。propsの値ごとのスタイルをvariantsに並べる。
// statusとsizeはDOMに渡さない（spanの属性にならないようにする）
const StatusLabel = styled('span', {
  shouldForwardProp: (prop) => prop !== 'status' && prop !== 'size',
})<StatusLabelProps>(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: 999,
  fontWeight: theme.typography.fontWeightMedium,
  lineHeight: 1.5,
  border: '1px solid transparent',
  variants: [
    { props: { size: 'sm' }, style: { padding: '0 8px', fontSize: theme.typography.pxToRem(12) } },
    // sizeを渡さないときもmdにする（propsの関数で、undefinedも当てはまるようにする）
    { props: ({ size }) => size === undefined || size === 'md', style: { padding: '2px 10px', fontSize: theme.typography.pxToRem(13) } },
    {
      props: { status: 'todo' },
      style: { color: (theme.vars ?? theme).palette.text.secondary, borderColor: (theme.vars ?? theme).palette.divider },
    },
    {
      props: { status: 'doing' },
      style: {
        color: (theme.vars ?? theme).palette.info.dark,
        backgroundColor: theme.alpha((theme.vars ?? theme).palette.info.main, 0.12),
      },
    },
    {
      props: { status: 'done' },
      style: {
        color: (theme.vars ?? theme).palette.success.dark,
        backgroundColor: theme.alpha((theme.vars ?? theme).palette.success.main, 0.12),
      },
    },
    {
      props: { status: 'blocked' },
      style: {
        color: (theme.vars ?? theme).palette.error.dark,
        backgroundColor: theme.alpha((theme.vars ?? theme).palette.error.main, 0.12),
      },
    },
  ],
}));

// タスクの行。並べ方はStackのprops（direction、spacing）で書き、枠と余白をここに書く
const TaskRow = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  padding: theme.spacing(1, 1.5),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
}));

// 題は残りの幅を取る。minWidth: 0が無いと、長い題が省略されずに行からはみ出す
const TaskTitle = styled(Typography)({
  flex: 1,
  minWidth: 0,
});

const TASKS: { title: string; status: Status }[] = [
  { title: 'Plan the sprint', status: 'done' },
  { title: 'Write tests', status: 'doing' },
  { title: 'Review the release notes', status: 'todo' },
  { title: 'Update the CI image', status: 'blocked' },
];

export default function StyledVariants() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 420 }}>
      {TASKS.map((task) => (
        <TaskRow key={task.title} direction="row" spacing={1.5} useFlexGap>
          <TaskTitle noWrap>{task.title}</TaskTitle>
          <StatusLabel status={task.status}>{task.status}</StatusLabel>
        </TaskRow>
      ))}
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="textSecondary">
          size=&quot;sm&quot;
        </Typography>
        <StatusLabel status="doing" size="sm">
          doing
        </StatusLabel>
        <StatusLabel status="done" size="sm">
          done
        </StatusLabel>
      </Stack>
    </Stack>
  );
}

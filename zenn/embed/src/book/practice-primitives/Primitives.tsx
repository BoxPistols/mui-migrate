import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack, { type StackProps } from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

// 並べ方の部品。向きとuseFlexGapは部品が決めるので、使う側からは渡せないようにする
type FlexProps = Omit<StackProps, 'direction' | 'useFlexGap'>;

// 横に並べ、縦の中央にそろえる（Tailwind CSSのflex items-center gap-2）
const RowRoot = styled(Stack)({ alignItems: 'center' });

function Row(props: FlexProps) {
  return <RowRoot direction="row" spacing={1} useFlexGap {...props} />;
}

// 縦に並べる（flex flex-col gap-2）
function Column(props: FlexProps) {
  return <Stack spacing={1} useFlexGap {...props} />;
}

// 横に並べ、入りきらないぶんを折り返す（flex flex-wrap items-center gap-2）
const ClusterRoot = styled(Stack)({ alignItems: 'center', flexWrap: 'wrap' });

function Cluster(props: FlexProps) {
  return <ClusterRoot direction="row" spacing={1} useFlexGap {...props} />;
}

// 中身を縦横の中央に置く（flex items-center justify-center）
const Center = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Rowの中で残りの幅を埋め、後ろの要素を右端へ寄せる（flex-auto）
const Spacer = styled('div')({ flex: '1 1 auto' });

// ここから下は、この画面の部品。並べ方の部品に見た目を足し、役目の名前を付ける
const AVATAR_SIZE = 28;
const DROP_ZONE_HEIGHT = 72;

const TaskList = styled(Column)({
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

const TaskRow = styled(Row)(({ theme }) => ({
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

const AssigneeAvatar = styled(Avatar)(({ theme }) => ({
  width: AVATAR_SIZE,
  height: AVATAR_SIZE,
  fontSize: theme.typography.body2.fontSize,
}));

// minWidth: 0が無いと、長い題が省略されずに行を押し広げる
const TaskTitle = styled(Typography)({ minWidth: 0 });

const DropZone = styled(Center)(({ theme }) => ({
  height: DROP_ZONE_HEIGHT,
  border: '1px dashed',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

const TASKS = [
  { title: 'Write tests', assignee: 'A', tags: ['backend', 'ci'] },
  { title: 'Review the release notes', assignee: 'S', tags: ['docs'] },
];

export default function Primitives() {
  return (
    <Column spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      <Row>
        <Typography variant="h6" component="h2">
          Tasks
        </Typography>
        <Spacer />
        <Button variant="outlined" size="small">
          Filter
        </Button>
        <Button variant="contained" size="small">
          Add task
        </Button>
      </Row>
      <TaskList component="ul">
        {TASKS.map((task) => (
          <TaskRow component="li" key={task.title} spacing={1.5}>
            <AssigneeAvatar>{task.assignee}</AssigneeAvatar>
            <TaskTitle noWrap>{task.title}</TaskTitle>
            <Spacer />
            <Cluster spacing={0.5}>
              {task.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Cluster>
          </TaskRow>
        ))}
      </TaskList>
      <DropZone>
        <Typography variant="body2" component="span" color="textSecondary">
          Drop files here
        </Typography>
      </DropZone>
    </Column>
  );
}

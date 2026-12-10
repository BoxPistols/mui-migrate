import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

const TASKS = [
  { title: 'Write tests', assignee: 'Alex', due: 'Dec 14', status: 'In progress' },
  { title: 'Review the release notes', assignee: 'Sam', due: 'Dec 18', status: 'Todo' },
];

// 右のコメントは、同じ見た目をTailwind CSS（余白の1が4px）で書いたときのクラス。
// Tailwind CSSで要素に並べるクラスを、MUIでは名前を付けたstyledの部品に1回だけ書く

// カードの外側
const TaskCard = styled('div')(({ theme }) => ({
  display: 'flex', // flex
  alignItems: 'center', // items-center
  justifyContent: 'space-between', // justify-between
  gap: theme.spacing(2), // gap-4
  padding: theme.spacing(1.5, 2), // py-3 px-4
  border: '1px solid', // border
  borderColor: theme.vars.palette.divider, // border-gray-200にあたる、テーマの区切り線の色
  // rounded-lg。角の基準の値（shape.borderRadius、既定は4px）の2倍で8px
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 2)`,
  backgroundColor: theme.vars.palette.background.paper, // bg-white
  boxShadow: theme.vars.shadows[1], // shadow-smの代わりに、テーマの影の1段め（値は同じではない）
}));

// 題と補足の文字の列。min-w-0が無いと、長い題が省略されずにカードを押し広げる
const TaskText = styled('div')({
  minWidth: 0, // min-w-0
});

// 状態のラベル
const StatusBadge = styled('span')(({ theme }) => ({
  ...theme.typography.caption, // text-xs
  fontWeight: theme.typography.fontWeightMedium, // font-medium
  flexShrink: 0, // shrink-0
  padding: theme.spacing(0.25, 1), // py-0.5 px-2
  borderRadius: 9999, // rounded-full
  color: theme.vars.palette.primary.dark, // text-blue-800にあたる、テーマの主色の暗い色
  backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.12), // bg-blue-500/10にあたる
}));

export default function TaskCardList() {
  return (
    // flex flex-col gap-3 w-full max-w-[480px]。縦に並べるだけなので、Stackのpropsで書く
    <Stack spacing={1.5} useFlexGap sx={{ width: '100%', maxWidth: 480 }}>
      {TASKS.map((task) => (
        <TaskCard key={task.title}>
          <TaskText>
            {/* text-sm font-medium truncate。大きさと太さはvariant、省略はnoWrapで指定する */}
            <Typography variant="subtitle2" component="p" noWrap>
              {task.title}
            </Typography>
            {/* text-xs text-gray-500 */}
            <Typography variant="caption" component="p" color="textSecondary">
              {task.assignee} · Due {task.due}
            </Typography>
          </TaskText>
          <StatusBadge>{task.status}</StatusBadge>
        </TaskCard>
      ))}
    </Stack>
  );
}

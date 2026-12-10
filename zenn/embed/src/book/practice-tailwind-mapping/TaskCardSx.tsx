import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const TASKS = [
  { title: 'Write tests', assignee: 'Alex', due: 'Dec 14', status: 'In progress' },
  { title: 'Review the release notes', assignee: 'Sam', due: 'Dec 18', status: 'Todo' },
];

// 右のコメントは、同じ見た目をTailwind CSS（余白の1が4px）で書いたときのクラス
export default function TaskCardSx() {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 480, // max-w-[480px]
        display: 'flex', // flex
        flexDirection: 'column', // flex-col
        gap: 1.5, // gap-3
      }}
    >
      {TASKS.map((task) => (
        <Box
          key={task.title}
          sx={{
            display: 'flex', // flex
            alignItems: 'center', // items-center
            justifyContent: 'space-between', // justify-between
            gap: 2, // gap-4
            px: 2, // px-4
            py: 1.5, // py-3
            border: 1, // border
            borderColor: 'divider', // border-gray-200にあたる、テーマの区切り線の色
            borderRadius: 2, // rounded-lg（shape.borderRadius 4pxの2倍で8px）
            bgcolor: 'background.paper', // bg-white
            boxShadow: 1, // shadow-smの代わりに、テーマの影の1段め（値は同じではない）
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: '0.875rem', // text-sm
                fontWeight: 'medium', // font-medium（typography.fontWeightMedium）
                overflow: 'hidden', // truncate
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {task.title}
            </Typography>
            <Typography
              sx={{
                fontSize: '0.75rem', // text-xs
                color: 'text.secondary', // text-gray-500にあたる、テーマの2番めの文字色
              }}
            >
              {task.assignee} · Due {task.due}
            </Typography>
          </Box>
          <Box
            component="span"
            sx={{
              flexShrink: 0, // shrink-0
              px: 1, // px-2
              py: 0.25, // py-0.5
              borderRadius: '9999px', // rounded-full
              fontSize: '0.75rem', // text-xs
              fontWeight: 'medium', // font-medium
              color: 'primary.dark', // text-blue-800にあたる、テーマの主色の暗い色
              // bg-blue-500/10にあたる。theme.varsを先に読むと、ダークの配色でも変数で切り替わる
              bgcolor: (theme) => theme.alpha((theme.vars ?? theme).palette.primary.main, 0.12),
            }}
          >
            {task.status}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

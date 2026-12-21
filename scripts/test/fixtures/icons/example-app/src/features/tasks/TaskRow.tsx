// 名前空間のimportと、独自のSVGアイコンを使う行
import * as Icons from '@mui/icons-material';
import TaskBadgeIcon from '../../icons/TaskBadgeIcon';

export function TaskRow({ kind }: { kind: keyof typeof Icons }) {
  const KindIcon = Icons[kind];
  return (
    <li>
      <Icons.Edit fontSize="small" />
      <KindIcon />
      <TaskBadgeIcon />
      <TaskBadgeIcon color="primary" />
    </li>
  );
}

// 独自のSVGアイコン: createSvgIconで作るものと、SvgIconを返す部品
import { createSvgIcon, SvgIcon, type SvgIconProps } from '@mui/material';

const TaskBadgeIcon = createSvgIcon(<path d="M4 4h16v16H4z" />, 'TaskBadge');
export default TaskBadgeIcon;

export function SyncDotIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="4" />
    </SvgIcon>
  );
}

export const ShapeFromPropsIcon = ({ d, ...props }: SvgIconProps & { d: string }) => (
  <SvgIcon {...props}>
    <path d={d} />
  </SvgIcon>
);

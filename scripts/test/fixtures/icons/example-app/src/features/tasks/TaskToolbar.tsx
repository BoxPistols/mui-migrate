// importの書き方（1つずつと、まとめて）とフォントの書き方が混ざった画面
import AddIcon from '@mui/icons-material/Add';
import { Delete, DeleteOutlined as DeleteOutlinedIcon, ThreeDRotation } from '@mui/icons-material';
import { Button, Icon, IconButton } from '@mui/material';

export function TaskToolbar({ iconName }: { iconName: string }) {
  return (
    <div>
      <Button startIcon={<AddIcon />}>Add task</Button>
      <IconButton aria-label="Delete"><Delete /></IconButton>
      <IconButton aria-label="Delete draft"><DeleteOutlinedIcon /></IconButton>
      <Icon>add</Icon>
      <Icon baseClassName="material-icons-outlined">delete</Icon>
      <Icon>3d_rotation</Icon>
      <Icon>{'add'}</Icon>
      <Icon>{iconName}</Icon>
      <ThreeDRotation />
    </div>
  );
}

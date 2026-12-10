// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 祖先のどれかにcontainer-typeが要る
const TaskPanel = styled('section')({ containerType: 'inline-size' });

const TaskRowBody = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  // TaskPanelの幅が600px以上なら横に並べる
  [theme.containerQueries.up('sm')]: { flexDirection: 'row' },
}));

// 横に並んだとき、残りの幅を名前が取る
const TaskName = styled(Typography)({ flex: 1 });

// 入れ物の幅を見本ごとに変える。幅はCSS変数で受け取る
const Frame = styled('div')({ width: 'var(--frame-width)', maxWidth: '100%' });

// 入れ物の範囲が分かるようにする枠
const FrameBorder = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(0.5),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

function Row() {
  return (
    <TaskRowBody>
      <TaskName variant="body1">Review the pull request</TaskName>
      <Typography variant="body2" color="textSecondary">Due tomorrow</Typography>
      <div>
        <Chip label="In progress" size="small" />
      </div>
    </TaskRowBody>
  );
}

// 同じ部品を、幅660pxの入れ物と幅260pxの入れ物に置く。切り替えるのは画面の幅でなく入れ物の幅
export default function ContainerQuery() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {[660, 260].map((width) => (
        <Frame key={width} style={{ '--frame-width': `${width}px` } as CSSProperties}>
          <Caption variant="caption">TaskPanel {width}px</Caption>
          <FrameBorder>
            <TaskPanel>
              <Row />
            </TaskPanel>
          </FrameBorder>
        </Frame>
      ))}
    </Stack>
  );
}

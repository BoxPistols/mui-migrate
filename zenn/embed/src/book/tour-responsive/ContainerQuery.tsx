import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 祖先のどれかにcontainer-typeが要る
const TaskPanel = styled('section')({ containerType: 'inline-size' });

const TaskRowBody = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  // TaskPanelの幅が600px以上なら横に並べる
  [theme.containerQueries.up('sm')]: { flexDirection: 'row' },
}));

function Row() {
  return (
    <TaskRowBody>
      <Typography variant="body1" sx={{ flex: 1 }}>Review the pull request</Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>Due tomorrow</Typography>
      <Box>
        <Chip label="In progress" size="small" />
      </Box>
    </TaskRowBody>
  );
}

// 同じ部品を、幅660pxの入れ物と幅260pxの入れ物に置く。切り替えるのは画面の幅でなく入れ物の幅
export default function ContainerQuery() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {[660, 260].map((width) => (
        <Box key={width} sx={{ width, maxWidth: '100%' }}>
          <Typography component="code" sx={{ display: 'block', mb: 0.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
            TaskPanel {width}px
          </Typography>
          <Box sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <TaskPanel>
              <Row />
            </TaskPanel>
          </Box>
        </Box>
      ))}
    </Stack>
  );
}

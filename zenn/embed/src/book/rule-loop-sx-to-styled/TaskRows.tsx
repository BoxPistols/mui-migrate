import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
  { id: '3', name: 'Fix the login bug' },
];

// 正解例：行の見た目に名前を付ける。見本の外側のテーマはcssVariablesなのでtheme.varsがある
const TaskRow = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  '&:hover': { backgroundColor: (theme.vars ?? theme).palette.action.hover },
}));

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

// 左の2つは同じ見た目になる。右の子セレクタの例は素のdivなので、ListItemの左右の余白が無い
export default function TaskRows() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%', flexWrap: 'wrap', '& > *': { flex: '1 1 200px' } }}>
      <Column label="sx in .map()">
        <List disablePadding>
          {tasks.map((task) => (
            <ListItem
              key={task.id}
              sx={{ py: 1.5, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
            >
              {task.name}
            </ListItem>
          ))}
        </List>
      </Column>
      <Column label="styled TaskRow">
        <List disablePadding>
          {tasks.map((task) => (
            <TaskRow key={task.id}>{task.name}</TaskRow>
          ))}
        </List>
      </Column>
      <Column label="one sx + child selector">
        <Box
          sx={{
            '& .row': { display: 'flex', py: 1.5, borderBottom: 1, borderColor: 'divider' },
            '& .row-name': { flex: 1 },
          }}
        >
          {tasks.map((task) => (
            <div key={task.id} className="row">
              <div className="row-name">{task.name}</div>
            </div>
          ))}
        </Box>
      </Column>
    </Stack>
  );
}

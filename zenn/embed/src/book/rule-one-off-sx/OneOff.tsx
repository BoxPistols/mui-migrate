import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// アンチパターン：1回しか使わない見出しのために部品を作っている
const TaskListTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

function Rows() {
  return (
    <List disablePadding>
      <ListItem divider>Write the release notes</ListItem>
      <ListItem divider>Review the pull request</ListItem>
    </List>
  );
}

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

// どちらの書き方でも、見出しの下の余白は同じ16pxになる
export default function OneOff() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%', '& > *': { flex: '1 1 260px' }, flexWrap: 'wrap' }}>
      <Column label="styled(Typography)">
        <TaskListTitle variant="h6">Tasks</TaskListTitle>
        <Rows />
      </Column>
      <Column label="sx={{ mb: 2 }}">
        <Typography variant="h6" sx={{ mb: 2 }}>
          Tasks
        </Typography>
        <Rows />
      </Column>
    </Stack>
  );
}

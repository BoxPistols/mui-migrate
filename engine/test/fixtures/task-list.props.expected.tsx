import { Box, List, ListItem, Typography, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';

type Task = { id: string; name: string; progress: number; active: boolean };

export function TaskList({ tasks, selectedId }: { tasks: Task[]; selectedId?: string }) {
  return (
    <Box component="section" sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
      <Typography variant="h6" component="p" sx={{ mb: 2, color: 'text.primary' }}>Tasks</Typography>
      <List sx={{ width: 1, maxWidth: 'md', mx: 'auto' }}>
        {tasks.map((t) => (
          <TaskListListItem
            key={t.id}
          >
            <TaskListTypography>{t.name}</TaskListTypography>
            <TaskListChip
              label={`${t.progress}%`}
              progressBelow20={t.progress < 20}
            />
          </TaskListListItem>
        ))}
      </List>
      <Box sx={[{ mt: 2, display: 'flex', gap: 1 }, !!selectedId && { opacity: 0.6 }]} />
      <Box sx={(t) => ({ mt: 3, color: t.palette.text.secondary, [t.breakpoints.down('sm')]: { display: 'none' } })}>
        Last updated
      </Box>
    </Box>
  );
}

const TaskListListItem = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
  '&:hover': {
    backgroundColor: '#f5f7fa',
    cursor: 'pointer',
  },
  [theme.breakpoints.up('md')]: {
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
}));

const TaskListTypography = styled(Typography)(({ theme }) => ({
  flex: 1,
  fontWeight: theme.typography.fontWeightMedium,
}));

const TaskListChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'progressBelow20' && prop !== 'sx' && prop !== 'as' })<{ progressBelow20: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.success.light,
  color: theme.vars.palette.common.white,
  variants: [
    {
      props: { progressBelow20: true },
      style: {
        backgroundColor: theme.vars.palette.error.light,
      },
    },
  ],
}));

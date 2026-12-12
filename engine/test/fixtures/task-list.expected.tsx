import { Box, List, ListItem, Typography, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';

type Task = { id: string; name: string; progress: number; active: boolean };

export function TaskList({ tasks, selectedId }: { tasks: Task[]; selectedId?: string }) {
  return (
    <TaskListSection>
      <TaskListHeading>Tasks</TaskListHeading>
      <TaskListFullList>
        {tasks.map((t) => (
          <TaskListItem
            key={t.id}
          >
            <TaskListItemName>{t.name}</TaskListItemName>
            <Chip
              label={`${t.progress}%`}
              sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light', color: '#fff' }}
            />
          </TaskListItem>
        ))}
      </TaskListFullList>
      <Box sx={[{ mt: 2, display: 'flex', gap: 1 }, !!selectedId && { opacity: 0.6 }]} />
      <TaskListText>
        Last updated
      </TaskListText>
    </TaskListSection>
  );
}

const TaskListSection = styled('section')(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.vars.palette.background.paper,
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 2 : `calc(${theme.shape.borderRadius} * 2)`,
  boxShadow: theme.shadows[1],
}));

const TaskListHeading = styled(Typography)(({ theme }) => ({
  ...theme.typography.h6,
  marginBottom: theme.spacing(2),
  color: theme.vars.palette.text.primary,
}));

const TaskListFullList = styled(List)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.breakpoints.values.md,
  marginLeft: 'auto',
  marginRight: 'auto',
}));

const TaskListItem = styled(ListItem)(({ theme }) => ({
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

const TaskListItemName = styled(Typography)(({ theme }) => ({
  flex: 1,
  fontWeight: theme.typography.fontWeightMedium,
}));

const TaskListText = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(3),
  color: theme.palette.text.secondary,
  [theme.breakpoints.down('sm')]: {
    display: 'none',
  },
}));

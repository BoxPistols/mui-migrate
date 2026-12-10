import { Box, List, ListItem, Typography, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';

type Task = { id: string; name: string; progress: number; active: boolean };

export function TaskList({ tasks, selectedId }: { tasks: Task[]; selectedId?: string }) {
  return (
    <TaskListSection>
      <TaskListTypography>Tasks</TaskListTypography>
      <TaskListList>
        {tasks.map((t) => (
          <TaskListListItem
            key={t.id}
          >
            <TaskListTypography2>{t.name}</TaskListTypography2>
            <Chip
              label={`${t.progress}%`}
              sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light', color: '#fff' }}
            />
          </TaskListListItem>
        ))}
      </TaskListList>
      <Box sx={[{ mt: 2, display: 'flex', gap: 1 }, !!selectedId && { opacity: 0.6 }]} />
      <TaskListContainer2>
        Last updated
      </TaskListContainer2>
    </TaskListSection>
  );
}

const TaskListSection = styled('section')(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.vars.palette.background.paper,
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 2 : `calc(${theme.shape.borderRadius} * 2)`,
  boxShadow: theme.shadows[1],
}));

const TaskListTypography = styled(Typography)(({ theme }) => ({
  ...theme.typography.h6,
  marginBottom: theme.spacing(2),
  color: theme.vars.palette.text.primary,
}));

const TaskListList = styled(List)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.breakpoints.values.md,
  marginLeft: 'auto',
  marginRight: 'auto',
}));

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

const TaskListTypography2 = styled(Typography)(({ theme }) => ({
  flex: 1,
  fontWeight: theme.typography.fontWeightMedium,
}));

const TaskListContainer2 = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(3),
  color: theme.palette.text.secondary,
  [theme.breakpoints.down('sm')]: {
    display: 'none',
  },
}));

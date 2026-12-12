import * as React from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import ListItemButton from '@mui/material/ListItemButton';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Task = { id: number; title: string; done: boolean; status: 'open' | 'late' | 'done'; progress: number; depth: number };

export function TaskBoard({ tasks, activeId, dense }: { tasks: Task[]; activeId: number; dense: boolean }) {
  return (
    <Box>
      {tasks.map((task, index) => (
        <ListItemButton
          key={task.id}
          selected={task.id === activeId}
          sx={{
            px: 2,
            py: dense ? 0.5 : 1,
            borderLeft: '2px solid transparent',
            bgcolor: task.id === activeId ? 'action.selected' : undefined,
            opacity: task.done ? 0.6 : 1,
            '&:hover': { bgcolor: task.status === 'late' ? 'error.light' : 'action.hover' },
          }}
        >
          <Typography
            sx={{
              flexGrow: 1,
              color: task.done ? 'text.secondary' : 'text.primary',
              textDecoration: task.done ? 'line-through' : 'none',
              pl: `${task.depth * 16}px`,
            }}
          >
            {task.title}
          </Typography>
          <Chip
            size="small"
            label={`${task.progress}%`}
            sx={{ bgcolor: task.status === 'late' ? 'error.light' : task.progress >= 80 ? 'success.light' : 'grey.200', fontWeight: index === 0 ? 700 : 400 }}
          />
          <TaskBoardItemContainer>
            <Box sx={{ width: `${task.progress}%`, height: '100%', borderRadius: 1, bgcolor: task.status !== 'done' ? 'primary.main' : 'success.main' }} />
          </TaskBoardItemContainer>
          <Box sx={[{ ml: 1, width: 8, height: 8, borderRadius: '50%' }, !task.done && { bgcolor: 'warning.main' }]} />
          <Box sx={task.done ? { ml: 1, color: 'text.disabled' } : { ml: 1, color: 'text.secondary', fontWeight: 500 }}>{index + 1}</Box>
          <Box sx={{ ml: 1, mt: task.depth }}>{task.depth}</Box>
        </ListItemButton>
      ))}
    </Box>
  );
}

const TaskBoardItemContainer = styled('div')(({ theme }) => ({
  width: 80,
  height: 6,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.grey[200],
  marginLeft: theme.spacing(2),
}));

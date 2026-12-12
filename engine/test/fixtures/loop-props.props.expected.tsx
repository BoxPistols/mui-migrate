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
        <TaskBoardListItemButton
          key={task.id}
          selected={task.id === activeId}
          isDense={Boolean(dense)}
          isActive={task.id === activeId}
          done={Boolean(task.done)}
          late={task.status === 'late'}
        >
          <TaskBoardItemTitle
            done={Boolean(task.done)}
            style={{ '--TaskBoardItemTitle-pl': `${task.depth * 16}px` } as React.CSSProperties}
          >
            {task.title}
          </TaskBoardItemTitle>
          <TaskBoardItemChip
            size="small"
            label={`${task.progress}%`}
            progressAtLeast80={task.progress >= 80}
            late={task.status === 'late'}
            first={index === 0}
          />
          <TaskBoardItemContainer>
            <TaskBoardItemPrimaryContainer done={task.status === 'done'} style={{ '--TaskBoardItemPrimaryContainer-width': `${task.progress}%` } as React.CSSProperties} />
          </TaskBoardItemContainer>
          <TaskBoardItemWarningContainer done={Boolean(task.done)} />
          <TaskBoardItemMutedContainer done={Boolean(task.done)}>{index + 1}</TaskBoardItemMutedContainer>
          <Box sx={{ ml: 1, mt: task.depth }}>{task.depth}</Box>
        </TaskBoardListItemButton>
      ))}
    </Box>
  );
}

const TaskBoardListItemButton = styled(ListItemButton, { shouldForwardProp: (prop) => prop !== 'isDense' && prop !== 'isActive' && prop !== 'done' && prop !== 'late' && prop !== 'sx' && prop !== 'as' })<{ isDense: boolean; isActive: boolean; done: boolean; late: boolean }>(({ theme }) => ({
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  paddingTop: theme.spacing(1),
  paddingBottom: theme.spacing(1),
  borderLeft: '2px solid transparent',
  opacity: 1,
  '&:hover': {
    backgroundColor: theme.vars.palette.action.hover,
  },
  variants: [
    {
      props: { isDense: true },
      style: {
        paddingTop: theme.spacing(0.5),
        paddingBottom: theme.spacing(0.5),
      },
    },
    {
      props: { isActive: true },
      style: {
        backgroundColor: theme.vars.palette.action.selected,
      },
    },
    {
      props: { done: true },
      style: {
        opacity: 0.6,
      },
    },
    {
      props: { late: true },
      style: {
        '&:hover': {
          backgroundColor: theme.vars.palette.error.light,
        },
      },
    },
  ],
}));

const TaskBoardItemTitle = styled(Typography, { shouldForwardProp: (prop) => prop !== 'done' && prop !== 'sx' && prop !== 'as' })<{ done: boolean }>(({ theme }) => ({
  flexGrow: 1,
  color: theme.vars.palette.text.primary,
  textDecoration: 'none',
  paddingLeft: 'var(--TaskBoardItemTitle-pl)',
  variants: [
    {
      props: { done: true },
      style: {
        color: theme.vars.palette.text.secondary,
        textDecoration: 'line-through',
      },
    },
  ],
}));

const TaskBoardItemChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'progressAtLeast80' && prop !== 'late' && prop !== 'first' && prop !== 'sx' && prop !== 'as' })<{ progressAtLeast80: boolean; late: boolean; first: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.grey[200],
  fontWeight: 400,
  variants: [
    {
      props: { progressAtLeast80: true },
      style: {
        backgroundColor: theme.vars.palette.success.light,
      },
    },
    {
      props: { late: true },
      style: {
        backgroundColor: theme.vars.palette.error.light,
      },
    },
    {
      props: { first: true },
      style: {
        fontWeight: 700,
      },
    },
  ],
}));

const TaskBoardItemContainer = styled('div')(({ theme }) => ({
  width: 80,
  height: 6,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.grey[200],
  marginLeft: theme.spacing(2),
}));

const TaskBoardItemPrimaryContainer = styled('div', { shouldForwardProp: (prop) => prop !== 'done' && prop !== 'sx' && prop !== 'as' })<{ done: boolean }>(({ theme }) => ({
  width: 'var(--TaskBoardItemPrimaryContainer-width)',
  height: '100%',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.primary.main,
  variants: [
    {
      props: { done: true },
      style: {
        backgroundColor: theme.vars.palette.success.main,
      },
    },
  ],
}));

const TaskBoardItemWarningContainer = styled('div', { shouldForwardProp: (prop) => prop !== 'done' && prop !== 'sx' && prop !== 'as' })<{ done: boolean }>(({ theme }) => ({
  marginLeft: theme.spacing(1),
  width: 8,
  height: 8,
  borderRadius: '50%',
  variants: [
    {
      props: { done: false },
      style: {
        backgroundColor: theme.vars.palette.warning.main,
      },
    },
  ],
}));

const TaskBoardItemMutedContainer = styled('div', { shouldForwardProp: (prop) => prop !== 'done' && prop !== 'sx' && prop !== 'as' })<{ done: boolean }>(({ theme }) => ({
  variants: [
    {
      props: { done: true },
      style: {
        marginLeft: theme.spacing(1),
        color: theme.vars.palette.text.disabled,
      },
    },
    {
      props: { done: false },
      style: {
        marginLeft: theme.spacing(1),
        color: theme.vars.palette.text.secondary,
        fontWeight: 500,
      },
    },
  ],
}));

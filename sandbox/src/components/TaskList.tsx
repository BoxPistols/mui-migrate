import { Box, List, ListItem, Typography, Chip } from '@mui/material';

type Task = { id: string; name: string; progress: number; active: boolean };

export function TaskList({ tasks, selectedId }: { tasks: Task[]; selectedId?: string }) {
  return (
    <Box component="section" sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
      <Typography sx={{ typography: 'h6', mb: 2, color: 'text.primary' }}>Tasks</Typography>
      <List sx={{ width: 1, maxWidth: 'md', mx: 'auto' }}>
        {tasks.map((t) => (
          <ListItem
            key={t.id}
            sx={{
              py: 1.5,
              px: { xs: 1, md: 2 },
              borderBottom: 1,
              borderColor: 'divider',
              '&:hover': { bgcolor: '#f5f7fa', cursor: 'pointer' },
            }}
          >
            <Typography sx={{ flex: 1, fontWeight: 'medium' }}>{t.name}</Typography>
            <Chip
              label={`${t.progress}%`}
              sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light', color: '#fff' }}
            />
          </ListItem>
        ))}
      </List>
      <Box sx={[{ mt: 2, display: 'flex', gap: 1 }, !!selectedId && { opacity: 0.6 }]} />
      <Box sx={(t) => ({ mt: 3, color: t.palette.text.secondary, [t.breakpoints.down('sm')]: { display: 'none' } })}>
        Last updated
      </Box>
    </Box>
  );
}

import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Fab from '@mui/material/Fab';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

// 部品ごとの影の段。Menu・Dialog・Drawerは別の場所へ描くので、同じ段のPaperで代わりに見せる
function Label({ children }: { children: ReactNode }) {
  return (
    <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
      {children}
    </Typography>
  );
}

export default function ComponentShadows() {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
        gap: 3,
        p: 2,
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <Box>
        <Label>Paper (1)</Label>
        <Paper sx={{ p: 2 }}>Today: 3 tasks</Paper>
      </Box>
      <Box>
        <Label>Card (1) / raised (8)</Label>
        <Stack direction="row" spacing={2}>
          <Card>
            <CardContent>Draft</CardContent>
          </Card>
          <Card raised>
            <CardContent>Pinned</CardContent>
          </Card>
        </Stack>
      </Box>
      <Box>
        <Label>Button contained (2)</Label>
        <Button variant="contained">Add task</Button>
      </Box>
      <Box>
        <Label>AppBar (4)</Label>
        <AppBar position="static">
          <Toolbar variant="dense">Tasks</Toolbar>
        </AppBar>
      </Box>
      <Box>
        <Label>Fab (6)</Label>
        <Fab color="primary" size="medium" aria-label="Add task">
          <AddIcon />
        </Fab>
      </Box>
      <Box>
        <Label>SnackbarContent (6)</Label>
        <SnackbarContent message="Task saved" />
      </Box>
      <Box>
        <Label>Menu, Popover (8)</Label>
        <Paper elevation={8} sx={{ p: 2 }}>
          Sort by date
        </Paper>
      </Box>
      <Box>
        <Label>Drawer temporary (16)</Label>
        <Paper elevation={16} sx={{ p: 2 }}>
          Filters
        </Paper>
      </Box>
      <Box>
        <Label>Dialog (24)</Label>
        <Paper elevation={24} sx={{ p: 2 }}>
          Delete this task?
        </Paper>
      </Box>
    </Box>
  );
}

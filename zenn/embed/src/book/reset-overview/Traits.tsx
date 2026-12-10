import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマ（Material UI v9.6.0）のまま描く。数値は幅600px以上の画面で測った高さ
const theme = createTheme();

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box>
      <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

export default function Traits() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 3,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        <Item label="Paper: shadows[1]">
          <Paper sx={{ p: 2 }}>3 tasks due today</Paper>
        </Item>
        <Item label="AppBar: shadows[4], 64px">
          <AppBar position="static">
            <Toolbar>Tasks</Toolbar>
          </AppBar>
        </Item>
        <Item label="Button: 36.5px, uppercase">
          <Stack direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Button variant="outlined">Cancel</Button>
          </Stack>
        </Item>
        <Item label="TextField: 56px, label inside">
          <TextField label="Assignee" sx={{ width: '100%' }} />
        </Item>
        <Item label="TextField: label moves up">
          <TextField label="Assignee" defaultValue="Alex" sx={{ width: '100%' }} />
        </Item>
        <Item label="Chip: 32px, radius 16px">
          <Stack direction="row" spacing={1}>
            <Chip label="Open" />
            <Chip label="Done" color="success" />
          </Stack>
        </Item>
        <Item label="Checkbox: 42px">
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Item>
      </Box>
    </ThemeProvider>
  );
}

import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマ（Material UI v9.6.0）のまま描く。数値は幅600px以上の画面で測った高さ
const theme = createTheme();

// 既定のテーマで描く面。部品を、入るだけの列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 部品の名前と、既定の値
const TraitName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <TraitName>{label}</TraitName>
      {children}
    </div>
  );
}

export default function Traits() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          Default theme (before the reset)
        </Typography>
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
          <TextField label="Assignee" fullWidth />
        </Item>
        <Item label="TextField: label up, 12px">
          <TextField label="Assignee" defaultValue="Alex" fullWidth />
        </Item>
        {/* 見本の高さを500px以下に収めるため、小さい部品2つを1つの枠に並べる */}
        <Item label="Chip: 32px, radius 16px / Checkbox: 42px">
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Chip label="Open" />
            <Chip label="Done" color="success" />
            <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
          </Stack>
        </Item>
      </Surface>
    </ThemeProvider>
  );
}

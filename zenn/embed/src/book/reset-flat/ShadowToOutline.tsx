import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// flat レシピと同じ式。1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const flat = createTheme({
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiButtonGroup: { defaultProps: { disableElevation: true } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }) },
    },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'flat recipe', theme: flat },
];

export default function ShadowToOutline() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <AppBar position="static">
              <Toolbar variant="dense">Tasks</Toolbar>
            </AppBar>
            <Card>
              <CardContent>Card: Write report</CardContent>
            </Card>
            <Stack direction="row" spacing={1}>
              <Button variant="contained">Save</Button>
              <Button variant="contained" color="secondary">
                Assign
              </Button>
            </Stack>
            {/* Menu（8段）とDialog（24段）は別の場所に描かれるので、同じ段のPaperで見せる */}
            <Paper elevation={8}>
              <MenuList dense>
                <MenuItem>Sort by due date</MenuItem>
                <MenuItem>Sort by assignee</MenuItem>
              </MenuList>
            </Paper>
            <Paper elevation={24} sx={{ p: 2 }}>
              Delete this task?
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

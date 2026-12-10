import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: shape.borderRadius を MD3 の extra large（28）にしたテーマ。角を読む部品がすべて28pxになる
const globalCorners = createTheme({ shape: { borderRadius: 28 } });

// 右: Button の角だけを丸くしたテーマ。ButtonGroup の外側の箱と ToggleButton は shape.borderRadius（4）のまま
const buttonOnly = createTheme({
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 9999 } } },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'shape.borderRadius: 28', theme: globalCorners },
  { label: 'MuiButton borderRadius: 9999 only', theme: buttonOnly },
];

export default function LargeCorners() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <TextField label="Task name" defaultValue="Write report" />
            <ButtonGroup variant="contained" aria-label="Task actions" sx={{ alignSelf: 'flex-start' }}>
              <Button>Edit</Button>
              <Button>Move</Button>
              <Button>Archive</Button>
            </ButtonGroup>
            <ToggleButtonGroup size="small" value="open" aria-label="Task filter" sx={{ alignSelf: 'flex-start' }}>
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <Alert severity="warning">2 tasks are overdue</Alert>
            {/* Menu の面（Popover の Paper）と同じく、はみ出しを隠す。Menu は別の場所に描かれて見本に出ない */}
            <Paper elevation={8} sx={{ overflowX: 'hidden', overflowY: 'auto' }}>
              <MenuList dense>
                <MenuItem selected>Sort by due date</MenuItem>
                <MenuItem>Sort by assignee</MenuItem>
              </MenuList>
            </Paper>
            {/* sx の borderRadius: 1 は shape.borderRadius の1倍になる */}
            <Paper variant="outlined" sx={{ p: 1, borderRadius: 1 }}>
              sx borderRadius: 1
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

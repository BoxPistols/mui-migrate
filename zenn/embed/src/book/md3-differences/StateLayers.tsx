import Box from '@mui/material/Box';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, alpha, createTheme, useTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右: MD3 の状態の層の濃さ（ポインター 8%、フォーカス 10%）を hoverOpacity と focusOpacity に入れたテーマ。
// action.hover は hoverOpacity から計算されないので、既定の 4% のまま残る
const md3Opacity = createTheme({
  palette: {
    primary: { main: '#6750a4' },
    action: { hoverOpacity: 0.08, focusOpacity: 0.1 },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'hoverOpacity 0.08, focusOpacity 0.1', theme: md3Opacity },
];

// ポインターを乗せたときの地の色は見本では出せないので、部品のスタイルと同じ式で塗った箱で見せる
function Swatch({ label, color }: { label: string; color: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Box sx={{ width: 32, height: 24, borderRadius: 1, bgcolor: color, border: 1, borderColor: 'divider' }} />
      <Typography sx={{ fontSize: 12 }}>{label}</Typography>
    </Stack>
  );
}

function Swatches() {
  const theme = useTheme();
  const { action, primary } = theme.palette;
  return (
    <Stack spacing={1}>
      <Swatch label={`Button text, hover: primary ${action.hoverOpacity}`} color={alpha(primary.main, action.hoverOpacity)} />
      <Swatch label={`ListItemButton, hover: action.hover`} color={action.hover} />
    </Stack>
  );
}

export default function StateLayers() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Paper variant="outlined">
              <MenuList dense>
                <MenuItem>All tasks</MenuItem>
                <MenuItem selected>Open (selected)</MenuItem>
                <MenuItem className="Mui-focusVisible">Done (focused)</MenuItem>
              </MenuList>
            </Paper>
            <Paper variant="outlined">
              <ListItemButton selected className="Mui-focusVisible" sx={{ py: 0.5 }}>
                <ListItemText primary="Selected and focused" />
              </ListItemButton>
            </Paper>
            <Swatches />
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

import ChecklistIcon from '@mui/icons-material/Checklist';
import EventIcon from '@mui/icons-material/Event';
import PeopleIcon from '@mui/icons-material/People';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右: BottomNavigation のスタイルを、MD3 の Navigation bar の寸法と色に寄せたテーマ。
// 高さ 80px、選択中のアイコンの後ろに 64×32px の丸いインジケーター（secondary container の色）
const md3NavigationBar = createTheme({
  palette: {
    background: { default: '#fef7ff' },
  },
  components: {
    MuiBottomNavigation: {
      styleOverrides: { root: { height: 80, backgroundColor: '#f3edf7' } },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          gap: 4,
          color: '#49454f',
          '& .MuiSvgIcon-root': {
            boxSizing: 'content-box',
            padding: '4px 20px',
            borderRadius: 16,
          },
          '&.Mui-selected': { color: '#1d1b20' },
          '&.Mui-selected .MuiSvgIcon-root': { backgroundColor: '#e8def8', color: '#1d192b' },
        },
        label: {
          fontSize: '0.75rem',
          fontWeight: 500,
          '&.Mui-selected': { fontSize: '0.75rem' },
        },
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'BottomNavigation (default)', theme: createTheme() },
  { label: 'BottomNavigation styled like MD3', theme: md3NavigationBar },
];

export default function NavigationBar() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <BottomNavigation showLabels value={0}>
              <BottomNavigationAction label="Tasks" icon={<ChecklistIcon />} />
              <BottomNavigationAction label="Calendar" icon={<EventIcon />} />
              <BottomNavigationAction label="Team" icon={<PeopleIcon />} />
            </BottomNavigation>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

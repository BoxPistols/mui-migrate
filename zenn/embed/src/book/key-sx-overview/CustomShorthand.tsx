import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// paletteの色の名前1つで、地の色と文字の色を決める省略形toneを足す
const theme = createTheme({
  unstable_sxConfig: {
    tone: {
      themeKey: 'palette',
      cssProperty: false,
      transform: (value) => {
        // paletteに無い名前ではvalueが文字のままになるので、何も出さない
        if (typeof value !== 'object' || value === null) return {};
        const color = value as { main: string; contrastText: string };
        return { backgroundColor: color.main, color: color.contrastText };
      },
    },
  },
});

const TASKS = [
  { title: 'Write report', tone: 'success', status: 'Done' },
  { title: 'Review PR', tone: 'warning', status: 'Waiting' },
  { title: 'Fix login bug', tone: 'error', status: 'Blocked' },
  { title: 'Plan sprint', tone: 'info', status: 'Next' },
];

export default function CustomShorthand() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={1} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        {TASKS.map((task) => (
          <Stack key={task.title} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ width: 120 }}>
              {task.title}
            </Typography>
            <Box sx={{ tone: task.tone, px: 1, borderRadius: 1, typography: 'body2' }}>{task.status}</Box>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              {`tone: '${task.tone}'`}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </ThemeProvider>
  );
}

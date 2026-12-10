import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const base = createTheme({ palette: { contrastThreshold: 4.5 } });
// mainだけを渡し、light・dark・contrastTextをaugmentColorで作る
const done = base.palette.augmentColor({ color: { main: '#2e7d32' }, name: 'done' });

// 見本では型の宣言を足さないため、作った色をprimaryに入れてButtonに当てる
const theme = createTheme({ palette: { primary: done } });

const KEYS = ['light', 'main', 'dark', 'contrastText'] as const;

export default function AugmentColor() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {KEYS.map((key) => (
          <Box key={key} sx={{ flex: '1 1 110px' }}>
            <Box sx={{ height: 40, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: done[key] }} />
            <Typography component="code" sx={{ display: 'block', mt: 0.5, fontFamily: 'monospace', fontSize: 12 }}>
              done.{key}
            </Typography>
            <Typography component="code" sx={{ display: 'block', fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {done[key]}
            </Typography>
          </Box>
        ))}
      </Stack>
      <ThemeProvider theme={theme}>
        <Box>
          <Button variant="contained">Done</Button>
        </Box>
      </ThemeProvider>
    </Stack>
  );
}

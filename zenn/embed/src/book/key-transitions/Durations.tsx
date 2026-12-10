import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import type { Duration } from '@mui/material/styles';

const plain = createTheme();
const NAMES: (keyof Duration)[] = ['shortest', 'shorter', 'leavingScreen', 'enteringScreen', 'short', 'standard', 'complex'];
const LONGEST = Math.max(...NAMES.map((name) => plain.transitions.duration[name]));

export default function Durations() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {NAMES.map((name) => {
        const ms = plain.transitions.duration[name];
        return (
          <Stack key={name} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography component="code" sx={{ width: 120, flex: 'none', fontFamily: 'monospace', fontSize: 13 }}>
              {name}
            </Typography>
            {/* 棒の長さを時間に比例させる */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ height: 14, width: `${(ms / LONGEST) * 100}%`, bgcolor: 'primary.main', borderRadius: 0.5 }} />
            </Box>
            <Typography component="code" sx={{ width: 52, flex: 'none', textAlign: 'right', fontFamily: 'monospace', fontSize: 13 }}>
              {ms}ms
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}

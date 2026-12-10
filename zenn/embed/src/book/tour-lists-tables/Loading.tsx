import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// 見本は動かないので、不定の表示も止まった1コマで描かれる
export default function Loading() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 3 }}>
      <Stack spacing={1}>
        <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
          Skeleton
        </Typography>
        <Typography variant="h6">
          <Skeleton />
        </Typography>
        <Skeleton />
        <Skeleton />
        <Skeleton width="60%" />
      </Stack>
      <Stack spacing={2}>
        <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
          CircularProgress / LinearProgress
        </Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress aria-label="Saving tasks" />
          <CircularProgress variant="determinate" value={60} aria-label="Export progress" />
        </Stack>
        <LinearProgress aria-label="Saving tasks" />
        <LinearProgress variant="determinate" value={60} aria-label="Export progress" />
      </Stack>
    </Box>
  );
}

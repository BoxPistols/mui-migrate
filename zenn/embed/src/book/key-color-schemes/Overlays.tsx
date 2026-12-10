import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const ELEVATIONS = [0, 1, 4, 8, 16, 24];

export default function Overlays() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', p: 1 }}>
      {/* ダークではoverlays[elevation]が地に重なり、高いPaperほど明るくなる */}
      {ELEVATIONS.map((elevation) => (
        <Paper key={elevation} elevation={elevation} sx={{ width: 120, p: 2 }}>
          <Typography variant="body2">elevation {elevation}</Typography>
        </Paper>
      ))}
    </Stack>
  );
}

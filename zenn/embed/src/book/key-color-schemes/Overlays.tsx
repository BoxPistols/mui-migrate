import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const ELEVATIONS = [0, 1, 4, 8, 16, 24];

// 6つの見本を同じ幅で並べる
const SAMPLE_WIDTH = 120;

// 高さ（elevation）ごとのPaper。地の色と影はPaperのelevationが決めるので、ここでは大きさだけを決める
const ElevationSample = styled(Paper)(({ theme }) => ({
  width: SAMPLE_WIDTH,
  padding: theme.spacing(2),
}));

export default function Overlays() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', p: 1 }}>
      {/* ダークではoverlays[elevation]が地に重なり、高いPaperほど明るくなる */}
      {ELEVATIONS.map((elevation) => (
        <ElevationSample key={elevation} elevation={elevation}>
          <Typography variant="body2">elevation {elevation}</Typography>
        </ElevationSample>
      ))}
    </Stack>
  );
}

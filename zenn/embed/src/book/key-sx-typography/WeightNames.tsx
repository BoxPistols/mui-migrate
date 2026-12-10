import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// fontWeightに書いた名前は、typographyのfontWeightLightなどに読み替えられる
const WEIGHTS = [
  { name: 'light', value: 300 },
  { name: 'regular', value: 400 },
  { name: 'medium', value: 500 },
  { name: 'bold', value: 700 },
] as const;

export default function WeightNames() {
  return (
    <Stack spacing={1.5}>
      {WEIGHTS.map((weight) => (
        <Stack key={weight.name} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'baseline' }}>
          <Typography variant="caption" sx={{ fontFamily: 'monospace', width: 260 }}>
            {`fontWeight: '${weight.name}'  →  ${weight.value}`}
          </Typography>
          <Typography sx={{ fontSize: 18, fontWeight: weight.name }}>Ship version 2.0</Typography>
        </Stack>
      ))}
    </Stack>
  );
}

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="warning" variant={variant}>
          This task is due tomorrow ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="warning">
          Postpone
        </Button>
        <Button variant="outlined" color="warning">
          Reassign
        </Button>
        <Chip label="Due soon" color="warning" />
      </Stack>
      <LinearProgress variant="determinate" value={85} color="warning" aria-label="Time used" />
    </Stack>
  );
}

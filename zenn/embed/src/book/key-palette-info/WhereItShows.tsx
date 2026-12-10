import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="info" variant={variant}>
          Tasks are sorted by due date ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="info">
          Details
        </Button>
        <Button variant="outlined" color="info">
          Show history
        </Button>
        <Chip label="Read only" color="info" />
        <InfoOutlinedIcon color="info" />
        <CircularProgress color="info" size={28} aria-label="Syncing tasks" />
      </Stack>
    </Stack>
  );
}

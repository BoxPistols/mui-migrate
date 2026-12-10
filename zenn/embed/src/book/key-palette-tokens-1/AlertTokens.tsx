import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

const SEVERITIES = ['success', 'info', 'warning', 'error'] as const;

const MESSAGES = {
  success: 'All tasks for today are done.',
  info: 'Two tasks were moved to next week.',
  warning: 'Three tasks are due tomorrow.',
  error: 'The task could not be saved.',
};

export default function AlertTokens() {
  return (
    <Stack spacing={1.5} sx={{ width: '100%', maxWidth: 520 }}>
      {/* standard: 文字は<色>Color、地は<色>StandardBg、アイコンは<色>IconColor */}
      {SEVERITIES.map((severity) => (
        <Alert key={severity} severity={severity}>
          {MESSAGES[severity]}
        </Alert>
      ))}
      {/* outlined: 文字とアイコンはstandardと同じ。枠はpalette.<色>.light */}
      <Alert severity="warning" variant="outlined">
        Three tasks are due tomorrow (outlined).
      </Alert>
      {/* filled: 地は<色>FilledBg、文字とアイコンは<色>FilledColor */}
      <Alert severity="info" variant="filled">
        Two tasks were moved to next week (filled).
      </Alert>
      <Alert severity="warning" variant="filled">
        Three tasks are due tomorrow (filled).
      </Alert>
    </Stack>
  );
}

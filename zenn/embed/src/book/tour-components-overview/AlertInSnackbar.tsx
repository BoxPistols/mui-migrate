import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Snackbarは画面の隅に固定して出るので、見本では中のAlertだけを描く
export default function AlertInSnackbar() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 420 }}>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Alert inside Snackbar (variant=&quot;filled&quot;)
      </Typography>
      <Alert onClose={() => {}} severity="success" variant="filled">
        Task added
      </Alert>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Alert in the page flow
      </Typography>
      <Alert severity="success">Task added</Alert>
    </Stack>
  );
}

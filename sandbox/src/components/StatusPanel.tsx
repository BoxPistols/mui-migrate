import { Box, Grid, Paper, Typography, Stack } from '@mui/material';

type Metric = { label: string; value: string; warn?: boolean };

export const StatusPanel = ({ metrics }: { metrics: Metric[] }) => (
  <Paper sx={{ p: 2, mb: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }}>
    <Typography variant="subtitle1" mb={1}>
      Progress
    </Typography>
    <Grid container spacing={2}>
      {metrics.map((m) => (
        <Grid size={{ xs: 6, md: 3 }} key={m.label}>
          <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: 'action.hover', textAlign: 'center' }}>
            <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{m.label}</Typography>
            <Typography sx={{ typography: 'h5', color: m.warn ? 'warning.main' : 'text.primary' }}>{m.value}</Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main', mt: '6px' }} />
      <Typography sx={{ fontSize: 12 }}>All changes saved</Typography>
    </Stack>
  </Paper>
);

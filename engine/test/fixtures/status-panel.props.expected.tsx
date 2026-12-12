import { Box, Grid, Paper, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

type Metric = { label: string; value: string; warn?: boolean };

export const StatusPanel = ({ metrics }: { metrics: Metric[] }) => (
  <Paper sx={[{ p: 2, mb: 2, bgcolor: 'common.white' }, (theme) => theme.applyStyles('dark', { bgcolor: '#1c2320' })]}>
    <Typography variant="subtitle1" mb={1}>
      Progress
    </Typography>
    <Grid container spacing={2}>
      {metrics.map((m) => (
        <Grid item xs={6} md={3} key={m.label}>
          <StatusPanelMetricContainer>
            <StatusPanelMetricLabel>{m.label}</StatusPanelMetricLabel>
            <StatusPanelMetricValue warn={Boolean(m.warn)}>{m.value}</StatusPanelMetricValue>
          </StatusPanelMetricContainer>
        </Grid>
      ))}
    </Grid>
    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main', mt: '6px' }} />
      <Typography sx={{ fontSize: 12 }}>All changes saved</Typography>
    </Stack>
  </Paper>
);

const StatusPanelMetricContainer = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.action.hover,
  textAlign: 'center',
}));

const StatusPanelMetricLabel = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  color: theme.vars.palette.text.secondary,
}));

const StatusPanelMetricValue = styled(Typography, { shouldForwardProp: (prop) => prop !== 'warn' && prop !== 'sx' && prop !== 'as' })<{ warn: boolean }>(({ theme }) => ({
  ...theme.typography.h5,
  color: theme.vars.palette.text.primary,
  variants: [
    {
      props: { warn: true },
      style: {
        color: theme.vars.palette.warning.main,
      },
    },
  ],
}));

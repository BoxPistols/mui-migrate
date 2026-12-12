import { Grid, Paper, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

type Metric = { label: string; value: string; warn?: boolean };

export const StatusPanel = ({ metrics }: { metrics: Metric[] }) => (
  <StatusPanelPaper>
    <Typography variant="subtitle1" mb={1}>
      Progress
    </Typography>
    <Grid container spacing={2}>
      {metrics.map((m) => (
        <Grid item xs={6} md={3} key={m.label}>
          <StatusPanelMetricContainer>
            <StatusPanelMetricLabel>{m.label}</StatusPanelMetricLabel>
            <Typography sx={{ typography: 'h5', color: m.warn ? 'warning.main' : 'text.primary' }}>{m.value}</Typography>
          </StatusPanelMetricContainer>
        </Grid>
      ))}
    </Grid>
    <StatusPanelStack direction="row" spacing={1}>
      <StatusPanelContainer />
      <StatusPanelText>All changes saved</StatusPanelText>
    </StatusPanelStack>
  </StatusPanelPaper>
);

const StatusPanelPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  backgroundColor: theme.vars.palette.common.white,
  ...theme.applyStyles('dark', { backgroundColor: '#1c2320' }),
}));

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

const StatusPanelStack = styled(Stack)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

const StatusPanelContainer = styled('div')(({ theme }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: theme.vars.palette.success.main,
  marginTop: '6px',
}));

const StatusPanelText = styled(Typography)({
  fontSize: 12,
});

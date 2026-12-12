import * as Mui from '@mui/material';
import { Grid, Typography } from '@mui/material';
export const B = ({ dir, tone }: { dir: 'row' | 'column'; tone: string }) => (
  <>
    <Mui.Box mt={1} />
    <Typography color={"text.secondary"}>a</Typography>
    <Typography color={"textSecondary"}>b</Typography>
    <Typography color={tone}>c</Typography>
    <Grid container direction="row" />
    <Grid container direction="column" />
    <Grid container direction={dir} />
  </>
);

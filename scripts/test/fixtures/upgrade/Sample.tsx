import { Box, Stack, Typography as T, Grid, Dialog, TextField, Divider } from '@mui/material';
import Link from '@mui/material/Link';
import HelpOutline from '@mui/icons-material/HelpOutline';
export const A = () => (
  <Stack direction="row" alignItems="center" spacing={2}>
    <Box mt={2} sx={{ p: 1 }} />
    <T color="text.secondary">a</T>
    <T color="textSecondary" paragraph>b</T>
    <Link color="primary" underline="none">c</Link>
    <Grid container><Grid item xs={6} /></Grid>
    <Dialog open PaperProps={{}} disableEscapeKeyDown />
    <TextField InputProps={{}} />
    <Divider light />
    <HelpOutline />
  </Stack>
);
const theme = { components: { MuiButton: { styleOverrides: { containedPrimary: {} } } } };

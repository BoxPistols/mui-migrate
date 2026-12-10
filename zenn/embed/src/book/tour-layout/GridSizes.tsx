import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

function Cell({ children }: { children: ReactNode }) {
  return (
    <Paper variant="outlined" sx={{ px: 1.5, py: 1 }}>
      <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12 }}>
        {children}
      </Typography>
    </Paper>
  );
}

// 12列を、sizeとoffsetで分ける
export default function GridSizes() {
  return (
    <Box sx={{ width: '100%' }}>
      <Grid container spacing={2}>
        <Grid size={6}><Cell>size=6</Cell></Grid>
        <Grid size={6}><Cell>size=6</Cell></Grid>
        <Grid size={4}><Cell>size=4</Cell></Grid>
        <Grid size={4}><Cell>size=4</Cell></Grid>
        <Grid size={4}><Cell>size=4</Cell></Grid>
        <Grid size="auto"><Cell>size=&quot;auto&quot;</Cell></Grid>
        <Grid size="grow"><Cell>size=&quot;grow&quot;</Cell></Grid>
        <Grid size={3} offset={3}><Cell>size=3 offset=3</Cell></Grid>
        <Grid size={3} offset="auto"><Cell>offset=&quot;auto&quot;</Cell></Grid>
      </Grid>
    </Box>
  );
}

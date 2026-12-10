import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 列の幅が見えるように、枠を付けたマス
const CellPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
}));

const CellLabel = styled(Typography)({ fontFamily: 'monospace' });

function Cell({ children }: { children: ReactNode }) {
  return (
    <CellPaper variant="outlined">
      <CellLabel variant="caption">{children}</CellLabel>
    </CellPaper>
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

// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 2種類の表示を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// 見本は動かないので、不定の表示も止まった1コマで描かれる
export default function Loading() {
  return (
    <Columns>
      <Stack spacing={1}>
        <Caption variant="caption">Skeleton</Caption>
        <Typography variant="h6">
          <Skeleton />
        </Typography>
        <Skeleton />
        <Skeleton />
        <Skeleton width="60%" />
      </Stack>
      <Stack spacing={2}>
        <Caption variant="caption">CircularProgress / LinearProgress</Caption>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress aria-label="Saving tasks" />
          <CircularProgress variant="determinate" value={60} aria-label="Export progress" />
        </Stack>
        <LinearProgress aria-label="Saving tasks" />
        <LinearProgress variant="determinate" value={60} aria-label="Export progress" />
      </Stack>
    </Columns>
  );
}

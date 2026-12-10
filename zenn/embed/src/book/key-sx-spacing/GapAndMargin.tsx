// このデモはsxのキー（gap・rowGap・columnGap・負のmargin）の説明なので、ラベルに出したキーだけはsxで書いている
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const TASKS = ['Write report', 'Review PR', 'Plan sprint', 'Fix login bug'];
const OVERLAP_WIDTH = 160;

const Label = styled((props: TypographyProps) => <Typography variant="caption" component="div" {...props} />)(({ theme }) => ({
  fontFamily: 'monospace',
  marginBottom: theme.spacing(0.5),
}));

// 折り返して並べるChipの入れ物。間隔はsxで足す
const ChipWrap = styled('div')({
  display: 'flex',
  flexWrap: 'wrap',
});

const SprintBox = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  padding: theme.spacing(1),
  ...theme.typography.body2,
}));

// 上の箱に重ねる箱。重なる量は、sxの負のmtで決める
const OverlapBox = styled('div')(({ theme }) => ({
  marginLeft: theme.spacing(2),
  width: OVERLAP_WIDTH,
  padding: theme.spacing(1),
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  ...theme.typography.body2,
}));

export default function GapAndMargin() {
  return (
    <Stack spacing={3}>
      <div>
        {/* gapもspacingを通る。gap: 1は8px。ラベルに出しているので、displayもここだけsxで書く */}
        <Label>{"sx: display: 'flex', gap: 1  →  gap: 8px"}</Label>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} />
          ))}
        </Box>
      </div>
      <div>
        {/* rowGapとcolumnGapを別の値にする */}
        <Label>{'sx: rowGap: 2, columnGap: 0.5  →  row-gap: 16px; column-gap: 4px'}</Label>
        <ChipWrap sx={{ rowGap: 2, columnGap: 0.5 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} variant="outlined" />
          ))}
        </ChipWrap>
      </div>
      <div>
        {/* 負の数は、spacingの値に負の符号を付けた値になる */}
        <Label>{'sx: mt: -1  →  margin-top: -8px'}</Label>
        <SprintBox>Sprint 12</SprintBox>
        <OverlapBox sx={{ mt: -1 }}>Overlaps by 8px</OverlapBox>
      </div>
    </Stack>
  );
}

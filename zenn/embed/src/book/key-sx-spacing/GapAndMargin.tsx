import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const TASKS = ['Write report', 'Review PR', 'Plan sprint', 'Fix login bug'];

function Label({ children }: { children: string }) {
  return (
    <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace', mb: 0.5 }}>
      {children}
    </Typography>
  );
}

export default function GapAndMargin() {
  return (
    <Stack spacing={3}>
      <div>
        {/* gapもspacingを通る。gap: 1は8px */}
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
        <Box sx={{ display: 'flex', flexWrap: 'wrap', rowGap: 2, columnGap: 0.5 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} variant="outlined" />
          ))}
        </Box>
      </div>
      <div>
        {/* 負の数は、spacingの値に負の符号を付けた値になる */}
        <Label>{'sx: mt: -1  →  margin-top: -8px'}</Label>
        <Box sx={{ border: 1, borderColor: 'divider', p: 1, typography: 'body2' }}>Sprint 12</Box>
        <Box sx={{ mt: -1, ml: 2, width: 160, p: 1, bgcolor: 'primary.main', color: 'primary.contrastText', typography: 'body2' }}>
          Overlaps by 8px
        </Box>
      </div>
    </Stack>
  );
}

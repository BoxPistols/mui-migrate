import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SxProps, Theme } from '@mui/material/styles';

const COLUMNS: { label: string; sx: SxProps<Theme> }[] = [
  { label: "Anti-pattern: p: '16px', mt: '13px'", sx: { p: '16px', mt: '13px' } },
  { label: 'Correct: p: 2, mt: 1.5', sx: { p: 2, mt: 1.5 } },
];

// 色の付いた部分がp、枠の上端との隙間がmt。p: '16px'とp: 2は同じ16px、mt: '13px'は丸めてmt: 1.5（12px）にしたので1px狭い
export default function SpacingMultiples() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map((column) => (
        <Stack key={column.label}>
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
            {column.label}
          </Typography>
          {/* 上の余白（mt）が見えるよう、外側に枠を付ける */}
          <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1, overflow: 'hidden' }}>
            <Box sx={[{ bgcolor: 'primary.light' }, column.sx] as SxProps<Theme>}>
              <Box sx={{ bgcolor: 'background.paper', color: 'text.primary', px: 1 }}>
                <Typography variant="body2">Review the pull request</Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      ))}
    </Box>
  );
}

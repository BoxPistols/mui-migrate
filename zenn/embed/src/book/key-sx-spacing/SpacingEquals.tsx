import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { CSSProperties } from 'react';

// 左はsxの省略形、右は同じ値をCSSで直接書いた箱。既定のテーマでは同じ大きさになる
const ROWS: { sx: string; css: string; left: { p?: number; px?: number; py?: number; pl?: number }; right: CSSProperties }[] = [
  { sx: 'p: 2', css: 'padding: 16px', left: { p: 2 }, right: { padding: 16 } },
  { sx: 'px: 3, py: 1', css: 'padding: 8px 24px', left: { px: 3, py: 1 }, right: { padding: '8px 24px' } },
  { sx: 'pl: 0.5', css: 'padding-left: 4px', left: { pl: 0.5 }, right: { paddingLeft: 4 } },
];

const frame = { border: 1, borderColor: 'divider', bgcolor: 'action.hover', borderRadius: 1 } as const;

function Task() {
  // 内側の箱の地を変えて、余白の大きさが見えるようにする
  return <Box sx={{ bgcolor: 'background.paper', px: 1, typography: 'body2' }}>Write report</Box>;
}

export default function SpacingEquals() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <Stack key={row.sx} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Stack spacing={0.5} sx={{ width: 140 }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              sx: {row.sx}
            </Typography>
            <Box sx={{ ...frame, ...row.left }}>
              <Task />
            </Box>
          </Stack>
          <Stack spacing={0.5} sx={{ width: 140 }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              CSS: {row.css}
            </Typography>
            <Box sx={frame} style={row.right}>
              <Task />
            </Box>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { CSSProperties } from 'react';
import type { SystemStyleObject, Theme } from '@mui/system';

// 上はsxの値、下は同じ結果をCSSで書いたバー。0〜1の数は割合、それより大きい数はpxになる
const ROWS: { sx: string; css: string; left: SystemStyleObject<Theme>; right: CSSProperties }[] = [
  { sx: 'width: 0.5', css: 'width: 50%', left: { width: 0.5 }, right: { width: '50%' } },
  { sx: 'width: 1', css: 'width: 100%', left: { width: 1 }, right: { width: '100%' } },
  { sx: 'width: 120', css: 'width: 120px', left: { width: 120 }, right: { width: 120 } },
  { sx: "width: 1, maxWidth: 'sm'", css: 'width: 100%; max-width: 600px', left: { width: 1, maxWidth: 'sm' }, right: { width: '100%', maxWidth: 600 } },
];

function Bar({ sx, style, label }: { sx?: SystemStyleObject<Theme>; style?: CSSProperties; label: string }) {
  // ラベルはバーの外に置く。幅の狭いバーでも読めるようにする
  return (
    <div>
      <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
        {label}
      </Typography>
      <Box sx={{ height: 12, bgcolor: 'primary.main', ...sx }} style={style} />
    </div>
  );
}

export default function SizeEquals() {
  return (
    <Stack spacing={1}>
      {ROWS.map((row) => (
        <Stack key={row.sx} spacing={0.5} sx={{ p: 1, border: 1, borderColor: 'divider' }}>
          <Bar sx={row.left} label={`sx: ${row.sx}`} />
          <Bar style={row.right} label={`CSS: ${row.css}`} />
        </Stack>
      ))}
    </Stack>
  );
}

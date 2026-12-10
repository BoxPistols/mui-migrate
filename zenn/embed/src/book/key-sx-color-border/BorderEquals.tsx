import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';
import type { SystemStyleObject, Theme } from '@mui/system';

export default function BorderEquals() {
  const theme = useTheme();
  const vars = theme.vars ?? theme;

  // 左はsxの数値、右は同じ結果をCSSで書いた箱。枠の色は親から受け継いだ文字の色になる
  const rows: { sx: string; css: string; left: SystemStyleObject<Theme>; right: CSSProperties }[] = [
    { sx: 'border: 2', css: 'border: 2px solid', left: { border: 2 }, right: { border: '2px solid' } },
    {
      sx: 'border: 1, borderRadius: 2',
      css: 'border: 1px solid; border-radius: 8px',
      left: { border: 1, borderRadius: 2 },
      right: { border: '1px solid', borderRadius: 8 },
    },
    {
      sx: 'boxShadow: 3',
      css: 'box-shadow: theme.shadows[3]',
      left: { boxShadow: 3, bgcolor: 'background.paper' },
      right: { boxShadow: vars.shadows[3], backgroundColor: vars.palette.background.paper },
    },
    {
      sx: "outline: 2, outlineColor: 'warning.main'",
      css: `outline: 2px solid ${vars.palette.warning.main}`,
      left: { outline: 2, outlineColor: 'warning.main' },
      right: { outline: `2px solid ${vars.palette.warning.main}` },
    },
  ];

  return (
    <Stack spacing={2.5}>
      {rows.map((row) => (
        <Stack key={row.sx} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Stack spacing={1} sx={{ width: 300, maxWidth: '100%' }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              sx: {row.sx}
            </Typography>
            <Box sx={{ p: 1.5, typography: 'body2', ...row.left }}>Plan sprint</Box>
          </Stack>
          <Stack spacing={1} sx={{ width: 300, maxWidth: '100%' }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
              CSS: {row.css}
            </Typography>
            <Box sx={{ p: 1.5, typography: 'body2' }} style={row.right}>
              Plan sprint
            </Box>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}

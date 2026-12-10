import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';
import type { SystemStyleObject, Theme } from '@mui/system';

export default function ColorEquals() {
  const theme = useTheme();
  // CSSテーマ変数を有効にしたテーマではvarsにvar(--mui-…)が入る。無ければ色の値そのもの
  const palette = (theme.vars ?? theme).palette;

  const rows: { sx: string; css: string; left: SystemStyleObject<Theme>; right: CSSProperties }[] = [
    {
      sx: "bgcolor: 'primary.main'",
      css: `background-color: ${palette.primary.main}`,
      left: { bgcolor: 'primary.main', color: 'primary.contrastText' },
      right: { backgroundColor: palette.primary.main, color: palette.primary.contrastText },
    },
    {
      sx: "color: 'text.secondary'",
      css: `color: ${palette.text.secondary}`,
      left: { color: 'text.secondary' },
      right: { color: palette.text.secondary },
    },
    {
      sx: "border: 1, borderColor: 'error.main'",
      css: `border: 1px solid ${palette.error.main}`,
      left: { border: 1, borderColor: 'error.main' },
      right: { border: `1px solid ${palette.error.main}` },
    },
  ];

  return (
    <Stack spacing={2}>
      {rows.map((row) => (
        <Stack key={row.sx} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Stack spacing={0.5} sx={{ width: 300, maxWidth: '100%' }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              sx: {row.sx}
            </Typography>
            <Box sx={{ p: 1, typography: 'body2', ...row.left }}>Review PR #12</Box>
          </Stack>
          <Stack spacing={0.5} sx={{ width: 300, maxWidth: '100%' }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
              CSS: {row.css}
            </Typography>
            <Box sx={{ p: 1, typography: 'body2' }} style={row.right}>
              Review PR #12
            </Box>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}

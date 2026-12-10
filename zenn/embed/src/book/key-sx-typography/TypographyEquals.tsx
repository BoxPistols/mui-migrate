import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { CSSProperties } from 'react';
import type { SystemStyleObject, Theme } from '@mui/system';

const ROBOTO = '"Roboto", "Helvetica", "Arial", sans-serif';

// 左はsxにテーマの名前を書いた文字、右は既定のテーマでの結果をCSSで書いた文字
const ROWS: { sx: string; css: string; left: SystemStyleObject<Theme>; right: CSSProperties }[] = [
  {
    sx: "typography: 'h6'",
    css: 'font: 500 1.25rem/1.6 Roboto; letter-spacing: 0.0075em',
    left: { typography: 'h6' },
    right: { fontFamily: ROBOTO, fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.6, letterSpacing: '0.0075em' },
  },
  {
    sx: "font: 'h6'",
    css: 'font: var(--mui-font-h6)',
    left: { font: 'h6' },
    right: { font: `500 1.25rem/1.6 ${ROBOTO}` },
  },
  {
    sx: "fontWeight: 'bold'",
    css: 'font-weight: 700',
    left: { typography: 'body1', fontWeight: 'bold' },
    right: { fontFamily: ROBOTO, fontSize: '1rem', lineHeight: 1.5, fontWeight: 700 },
  },
  {
    sx: "fontSize: 'fontSize'",
    css: 'font-size: 14px',
    left: { fontFamily: 'default', fontSize: 'fontSize' },
    right: { fontFamily: ROBOTO, fontSize: 14 },
  },
];

export default function TypographyEquals() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <Stack key={row.sx} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Stack spacing={0.5} sx={{ width: 300, maxWidth: '100%' }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              sx: {row.sx}
            </Typography>
            <Box sx={row.left}>Write release notes</Box>
          </Stack>
          <Stack spacing={0.5} sx={{ width: 300, maxWidth: '100%' }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
              CSS: {row.css}
            </Typography>
            <Box style={row.right}>Write release notes</Box>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}

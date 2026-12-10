import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SystemStyleObject, Theme } from '@mui/system';

// 表で読み替えるキーと、表に中身が無い・表に無いキーを並べる
const ROWS: { sx: string; result: string; style: SystemStyleObject<Theme> }[] = [
  { sx: 'ml: 2', result: 'margin-left: 16px (theme.spacing)', style: { ml: 2 } },
  { sx: "position: 'relative', left: 2", result: 'left: 2px (written as is)', style: { position: 'relative', left: 2 } },
  { sx: "bgcolor: 'primary.main'", result: 'background-color: palette.primary.main', style: { bgcolor: 'primary.main', color: 'primary.contrastText' } },
  { sx: "background: 'primary.main'", result: 'background: primary.main (invalid CSS)', style: { background: 'primary.main' } },
];

export default function InTableOrNot() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <div key={row.sx}>
          <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
            {`sx: ${row.sx}  →  ${row.result}`}
          </Typography>
          <Box sx={{ border: 1, borderColor: 'divider', bgcolor: 'action.hover', maxWidth: 320 }}>
            <Box sx={{ width: 200, p: 1, border: 1, borderColor: 'text.secondary', typography: 'body2', ...row.style }}>Review PR</Box>
          </Box>
        </div>
      ))}
    </Stack>
  );
}

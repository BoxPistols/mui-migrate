import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme, TypographyVariant } from '@mui/material/styles';

// 右: MD3 の文字の段階（baseline）の値を、近い役目の既存のバリアントに入れたテーマ。
// 名前は MUI のまま（h5 に headline small の値、など）
const md3Type = createTheme({
  typography: {
    h5: { fontSize: '1.5rem', lineHeight: '2rem', fontWeight: 400, letterSpacing: 0 },
    h6: { fontSize: '1.375rem', lineHeight: '1.75rem', fontWeight: 400, letterSpacing: 0 },
    subtitle1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 500, letterSpacing: '0.009375rem' },
    body1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 400, letterSpacing: '0.03125rem' },
    body2: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 400, letterSpacing: '0.015625rem' },
    button: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 500, letterSpacing: '0.00625rem', textTransform: 'none' },
    caption: { fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 400, letterSpacing: '0.025rem' },
  },
});

const ROWS: { variant: TypographyVariant; md3: string; text: string }[] = [
  { variant: 'h5', md3: 'headline small', text: 'Tasks' },
  { variant: 'h6', md3: 'title large', text: 'This week' },
  { variant: 'subtitle1', md3: 'title medium', text: 'Write release notes' },
  { variant: 'body1', md3: 'body large', text: 'Assigned to Alex' },
  { variant: 'body2', md3: 'body medium', text: 'Due Friday, 3 subtasks' },
  { variant: 'button', md3: 'label large', text: 'Add task' },
  { variant: 'caption', md3: 'body small', text: 'Updated 2 hours ago' },
];

const COLUMNS: { label: string; theme: Theme; showMd3: boolean }[] = [
  { label: 'Default theme', theme: createTheme(), showMd3: false },
  { label: 'MD3 baseline values', theme: md3Type, showMd3: true },
];

export default function TypeScale() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme, showMd3 }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            {ROWS.map(({ variant, md3, text }) => (
              <Box key={variant}>
                <Typography component="code" sx={{ display: 'block', fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                  {showMd3 ? `${variant} = ${md3}` : variant}
                </Typography>
                <Typography variant={variant} sx={{ display: 'block' }}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}

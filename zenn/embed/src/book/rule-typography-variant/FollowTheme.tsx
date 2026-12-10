import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 既定のテーマと、テーマで文字の大きさを変えたもの（h6とbody2を小さくした）
const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: "h6: '1.1rem', body2: '0.8125rem' (13px)", theme: createTheme({ typography: { h6: { fontSize: '1.1rem' }, body2: { fontSize: '0.8125rem' } } }) },
];

function Before() {
  return (
    <>
      <Typography sx={{ typography: 'h6', mb: 2 }}>Tasks</Typography>
      {/* 大きさを直接書いている */}
      <Typography sx={{ fontSize: 14 }}>Updated 3 minutes ago</Typography>
    </>
  );
}

function After() {
  return (
    <>
      {/* 見た目はh6、要素は元のpのまま */}
      <Typography variant="h6" component="p" sx={{ mb: 2 }}>
        Tasks
      </Typography>
      {/* fontSize: 14の直書きは、14pxの段階であるbody2にする */}
      <Typography variant="body2">Updated 3 minutes ago</Typography>
    </>
  );
}

// 行がテーマ、列が書き方。テーマで大きさを変えたとき、直書きのfontSize: 14だけが14pxのまま残る
export default function FollowTheme() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
              <Box>
                <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'error.main' }}>
                  Anti-pattern: sx
                </Typography>
                <Before />
              </Box>
              <Box>
                <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'success.main' }}>
                  Correct: variant
                </Typography>
                <After />
              </Box>
            </Box>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

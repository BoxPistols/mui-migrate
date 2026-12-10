import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 既定のテーマと、テーマで文字の大きさを変えたもの（h6とbody2を小さくした）
const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: "h6: '1.1rem', body2: '0.8125rem' (13px)", theme: createTheme({ typography: { h6: { fontSize: '1.1rem' }, body2: { fontSize: '0.8125rem' } } }) },
];

// 1つのテーマで描く面。入れ子のテーマの地の色と文字の色で描く
const ThemeCard = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 2つの書き方を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 書き方の名前。色はTypographyのcolorで渡す
const PatternLabel = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
}));

// 直す前の書き方
function Before() {
  return (
    <>
      <Typography sx={{ typography: 'h6', mb: 2 }}>Tasks</Typography>
      {/* 大きさを直接書いている */}
      <Typography sx={{ fontSize: 14 }}>Updated 3 minutes ago</Typography>
    </>
  );
}

// 正解例の書き方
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
          <ThemeCard>
            <Caption variant="caption">{label}</Caption>
            <Columns>
              <div>
                <PatternLabel variant="caption" color="error">
                  Anti-pattern: sx
                </PatternLabel>
                <Before />
              </div>
              <div>
                <PatternLabel variant="caption" color="success">
                  Correct: variant
                </PatternLabel>
                <After />
              </div>
            </Columns>
          </ThemeCard>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

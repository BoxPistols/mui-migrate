import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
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

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// バリアントの名前を出す等幅のコードのラベル。
// 見本の高さが上限の500pxに近いので、行の高さが増えるcaptionにせず、body1の行の高さのまま文字だけ12pxにする
const CodeLabel = styled('code')(({ theme }) => ({
  display: 'block',
  ...theme.typography.body1,
  fontFamily: 'monospace',
  fontSize: theme.typography.pxToRem(12),
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 文字の見本。buttonとcaptionは既定でspanになるので、どのバリアントも1行ずつに分ける
const Sample = styled(Typography)({ display: 'block' });

export default function TypeScale() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme, showMd3 }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <CodeLabel>{label}</CodeLabel>
            {ROWS.map(({ variant, md3, text }) => (
              <div key={variant}>
                <CodeLabel>{showMd3 ? `${variant} = ${md3}` : variant}</CodeLabel>
                <Sample variant={variant}>{text}</Sample>
              </div>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

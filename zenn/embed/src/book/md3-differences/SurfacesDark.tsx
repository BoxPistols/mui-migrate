import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: 既定のダーク。elevation の段に応じて影と白の重ね色（overlays）が付く
const defaultDark = createTheme({ palette: { mode: 'dark' } });

// 右: MD3 の基準の配色（ダーク）の面の色を、Paper の elevation ごとに当てたテーマ。
// 重ね色を消し、影も消して、面の色の違いだけで高さを表す
const md3Dark = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#141218', paper: '#211f26' },
    text: { primary: '#e6e0e9', secondary: '#cac4d0' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: 'none',
          variants: [
            { props: { elevation: 1 }, style: { backgroundColor: '#1d1b20' } },
            { props: { elevation: 2 }, style: { backgroundColor: '#211f26' } },
            { props: { elevation: 3 }, style: { backgroundColor: '#2b2930' } },
            { props: { elevation: 8 }, style: { backgroundColor: '#36343b' } },
          ],
        },
      },
    },
  },
});

const LEVELS = [1, 2, 3, 8];

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default dark', theme: defaultDark },
  { label: 'MD3 surface containers', theme: md3Dark },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がライトでも、中はそのテーマのダークの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// elevationの段ごとの面。段はPaperのpropsで渡す
const LevelCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

export default function SurfacesDark() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <CodeLabel>{label}</CodeLabel>
            {LEVELS.map((level) => (
              <LevelCard key={level} elevation={level}>
                <Typography variant="body2">elevation={level}</Typography>
                <Typography variant="caption" color="textSecondary">
                  3 tasks due this week
                </Typography>
              </LevelCard>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}

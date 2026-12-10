import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { blue } from '@mui/material/colors';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 同じ部品を、palette.modeの違う2つのテーマで描く
const THEMES = [
  { label: "palette.mode: 'light'", theme: createTheme({ palette: { mode: 'light' } }) },
  { label: "palette.mode: 'dark'", theme: createTheme({ palette: { mode: 'dark' } }) },
];

const SURFACE_WIDTH = 300;
// ダークのときの地の色。テーマにも色の一覧（blue）にも無い色なので、名前を付けて置く
const DARK_NOTICE_BACKGROUND = '#0d2a4a';

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  width: SURFACE_WIDTH,
  maxWidth: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// テーマの設定は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const ThemeLabel = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  fontSize: 13,
})) as typeof Typography;

const DueNotice = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius,
  border: '2px solid',
  borderColor: blue[800],
  backgroundColor: blue[50],
  color: blue[900],
  // 明るいときのスタイルのあとに広げて置く。モードがdarkのときだけ、この中のスタイルが当たる
  ...theme.applyStyles('dark', { borderColor: blue[200], backgroundColor: DARK_NOTICE_BACKGROUND, color: blue[50] }),
}));

export default function ApplyStyles() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel component="code">{label}</ThemeLabel>
            <DueNotice>Review PR (due today)</DueNotice>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

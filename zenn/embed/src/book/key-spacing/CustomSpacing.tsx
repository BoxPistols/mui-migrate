import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 同じ余白（theme.spacing(2)。sxのp: 2と同じ値）と同じStack（spacing={2}）を、spacingの違う3つのテーマで描く
const THEMES = [
  { label: 'spacing: 8 (default)', theme: createTheme() },
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
  { label: 'spacing: [0, 4, 12, 24]', theme: createTheme({ spacing: [0, 4, 12, 24] }) },
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// テーマの設定は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const ThemeLabel = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 13,
})) as typeof Typography;

const ChipRow = styled(Stack)({
  flexWrap: 'wrap',
});

export default function CustomSpacing() {
  return (
    <Stack spacing={2}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel component="code">
              {label} / p: 2 = {theme.spacing(2)}
            </ThemeLabel>
            <ChipRow direction="row" spacing={2} useFlexGap>
              <Chip label="Write report" />
              <Chip label="Review PR" />
              <Chip label="Plan sprint" />
            </ChipRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

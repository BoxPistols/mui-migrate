import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// componentsに、部品ごとのpropsの既定値・スタイル・条件つきのスタイルを書く
const custom = createTheme({
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: {
          fontWeight: 600,
          variants: [{ props: { variant: 'outlined' }, style: { borderStyle: 'dashed' } }],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'components: {} (default)', theme: createTheme() },
  { label: 'components: { MuiButton, MuiChip }', theme: custom },
];

const SURFACE_WIDTH = 300;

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

const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function ComponentsKey() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel component="code">{label}</ThemeLabel>
            {/* どちらも同じJSX。違いはテーマのcomponentsだけ */}
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button>Add task</Button>
              <Chip label="Open" />
              <Chip label="Done" variant="outlined" />
            </ControlRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

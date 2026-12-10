import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// テーマの型にneutralを足し、ButtonとChipのcolorでも選べるようにする
declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

// 無彩色に近い灰色をmainにする。light・dark・contrastTextはaugmentColorが作る
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});

const ROWS = [
  { label: 'color="inherit" / default', color: undefined },
  { label: 'color="neutral"', color: 'neutral' as const },
];

// 入れ子のテーマの地と文字の色で囲み、2つの色を左右に並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

// 部品を横に並べる行。折り返しと縦の位置はStackのpropsに無いので、ここに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function NeutralColor() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {ROWS.map(({ label, color }) => (
          <Stack key={label} spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color={color ?? 'inherit'}>
                Archive
              </Button>
              <Button variant="outlined" color={color ?? 'inherit'}>
                Snooze
              </Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Chip label="Backlog" color={color ?? 'default'} />
              <Chip label="Someday" color={color ?? 'default'} variant="outlined" />
            </ControlRow>
          </Stack>
        ))}
      </Surface>
    </ThemeProvider>
  );
}

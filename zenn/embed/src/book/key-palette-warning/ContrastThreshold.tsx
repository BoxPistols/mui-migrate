import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// warning.main（#ed6c02）と白の比は約3.1。しきい値を4.5にすると、文字の色が黒に変わる
const THEMES = [
  { label: 'contrastThreshold: 3', theme: createTheme() },
  { label: 'contrastThreshold: 4.5', theme: createTheme({ palette: { contrastThreshold: 4.5 } }) },
];

// 2つのテーマを同じ幅で並べる
const SURFACE_WIDTH = 240;

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  width: SURFACE_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

export default function ContrastThreshold() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <Typography variant="body2">{label}</Typography>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color="warning">
                Postpone
              </Button>
              <Chip label="Due soon" color="warning" />
            </ControlRow>
            <Typography variant="body2" color="textSecondary">
              contrastText: {theme.palette.warning.contrastText}
            </Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// focusVisibleを有効にしたテーマ。applyFocusVisible() はフォーカスの線のスタイルを返す
const theme = createTheme({ focusVisible: true });
const POSITIONS = ['outset', 'inset'] as const;

const TASK_WIDTH = 200;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 関数の呼び方は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const FunctionCall = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const FocusedTask = styled('div', { shouldForwardProp: (prop) => prop !== 'ring' })<{ ring: (typeof POSITIONS)[number] }>(({ theme }) => ({
  width: TASK_WIDTH,
  padding: theme.spacing(1.5, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  fontSize: 14,
  // 見本ではフォーカスできないので、:focus-visibleのときのスタイルを最初から当てる
  variants: POSITIONS.map((ring) => ({ props: { ring }, style: theme.applyFocusVisible(ring) })),
}));

export default function FocusRing() {
  return (
    <ThemeProvider theme={theme}>
      <Surface direction="row" spacing={3} useFlexGap>
        {POSITIONS.map((position) => (
          <Stack key={position} spacing={1}>
            <FunctionCall component="code">applyFocusVisible(&apos;{position}&apos;)</FunctionCall>
            <FocusedTask ring={position}>Write report</FocusedTask>
          </Stack>
        ))}
      </Surface>
    </ThemeProvider>
  );
}

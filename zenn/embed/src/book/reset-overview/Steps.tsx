import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// flat レシピと同じ式の影
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// 直す順に1段ずつ足す。それぞれ`mui-migrate modernize`のレシピの一部。
// 入力欄のラベルは、3段めまでは既定（枠の中）のままで、4段めのlabelで枠の外の上に出る
const flat: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};
const corners: ThemeOptions = {
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
};
const compact: ThemeOptions = {
  components: {
    MuiButton: { defaultProps: { size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
  },
};
const label: ThemeOptions = {
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    // ラベルが枠の中にあるまま欄を32pxにすると、ラベルが枠に重なる。外に出すこの段で詰める
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) },
    },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
};
const rippleAndText: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
};

const STEPS: { title: string; options: ThemeOptions[] }[] = [
  { title: '0. Default', options: [] },
  { title: '1. + flat', options: [flat] },
  { title: '2. + corners', options: [flat, corners] },
  { title: '3. + compact', options: [flat, corners, compact] },
  { title: '4. + label', options: [flat, corners, compact, label] },
  { title: '5. + ripple, text', options: [flat, corners, compact, label, rippleAndText] },
];

// 段を3列に並べる
const StepGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 段の名前
const StepName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄とボタンを載せるPaper
const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// Chipとボタンを、上下の中央をそろえて並べる
const Actions = styled(Stack)({
  alignItems: 'center',
});

export default function Steps() {
  return (
    <StepGrid>
      {STEPS.map(({ title, options }, index) => (
        <ThemeProvider key={title} theme={createTheme({}, ...options)}>
          <Surface spacing={1}>
            <StepName>{title}</StepName>
            <Panel>
              <Stack spacing={1.5}>
                <TextField label="Assignee" fullWidth />
                <Actions direction="row" spacing={1}>
                  <Chip label="Open" />
                  {/* 最後の段では、キーボードでフォーカスしたときの輪郭を最初から描く */}
                  <Button variant="contained" className={index === STEPS.length - 1 ? 'Mui-focusVisible' : undefined}>
                    Save
                  </Button>
                </Actions>
              </Stack>
            </Panel>
          </Surface>
        </ThemeProvider>
      ))}
    </StepGrid>
  );
}

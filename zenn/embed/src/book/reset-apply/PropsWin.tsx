import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';
import { Fragment } from 'react';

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

// リセットの一部（flat、compact、text、label）を当てたテーマ。
// 左の列は画面のコードに何も書かないもの、右の列は画面のコードに値を書いたもの
const theme = createTheme({
  shadows: softShadows(),
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiInputLabel: {
      defaultProps: { shrink: true, disableAnimation: true },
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
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        notchedOutline: { top: 0, '& legend': { display: 'none' } },
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
    MuiFilledInput: { defaultProps: { hiddenLabel: true } },
    MuiInput: { styleOverrides: { root: { 'label + &, .MuiInputLabel-root + &': { marginTop: 0 } } } },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
});

// リセットのテーマで描く面。左右の2列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  alignItems: 'start',
  columnGap: theme.spacing(3),
  rowGap: theme.spacing(1),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つの例を置く場所
const Example = styled('div')(({ theme }) => ({
  minWidth: 0,
  paddingTop: theme.spacing(1),
}));

// 例のコード
const ExampleCode = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 影の段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

const ROWS = [
  {
    code: '<Button variant="contained">',
    left: <Button variant="contained">Save</Button>,
    right: (
      <Button variant="contained" size="medium" disableElevation={false}>
        Save
      </Button>
    ),
    rightCode: 'size="medium" disableElevation={false}',
  },
  {
    code: '<TextField>',
    left: <TextField label="Title" defaultValue="Write report" />,
    // 画面のコードに書いたvariantとsizeは残る。labelのレシピはfilledにも効くので、ラベルは枠の外の上に出て、入力欄の中のラベルのぶんの余白は無くなる
    right: <TextField label="Title" defaultValue="Write report" variant="filled" size="medium" />,
    rightCode: 'variant="filled" size="medium"',
  },
  {
    code: '<Paper elevation={3}>',
    left: <Sheet elevation={3}>shadows[3] of the theme</Sheet>,
    // 直す前の書き方の例。sxに文字で書いた影は、テーマのshadowsを変えても変わらない
    right: (
      <Sheet elevation={3} sx={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}>
        Before fixing: raw boxShadow in sx
      </Sheet>
    ),
    rightCode: "sx={{ boxShadow: '0 4px 12px …' }}",
  },
];

export default function PropsWin() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2">Theme only</Typography>
        <Typography variant="subtitle2">Value written in JSX</Typography>
        {ROWS.map((row) => (
          <Fragment key={row.code}>
            <Example>
              <ExampleCode>{row.code}</ExampleCode>
              {row.left}
            </Example>
            <Example>
              <ExampleCode>{row.rightCode}</ExampleCode>
              {row.right}
            </Example>
          </Fragment>
        ))}
      </Surface>
    </ThemeProvider>
  );
}

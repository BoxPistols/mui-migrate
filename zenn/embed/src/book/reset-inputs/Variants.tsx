import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// labelのレシピを、3つのvariantに当てる。どのvariantでも、ラベルは入力欄の4px上に出て動かない
const theme = createTheme({
  components: {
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
      styleOverrides: { notchedOutline: { top: 0, '& legend': { display: 'none' } } },
    },
    MuiFilledInput: { defaultProps: { hiddenLabel: true } },
    MuiInput: { styleOverrides: { root: { 'label + &, .MuiInputLabel-root + &': { marginTop: 0 } } } },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
});

const VARIANTS = ['outlined', 'filled', 'standard'] as const;

// labelのレシピのテーマで描く面。variantを3列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'start',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つのvariantを置く場所
const VariantCell = styled('div')({
  minWidth: 0,
});

// variantの名前
const VariantName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function Variants() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          label recipe on each variant
        </Typography>
        {VARIANTS.map((variant) => (
          <VariantCell key={variant}>
            <VariantName>variant="{variant}"</VariantName>
            <TextField variant={variant} label="Title" defaultValue="Write report" fullWidth />
          </VariantCell>
        ))}
      </Surface>
    </ThemeProvider>
  );
}

import Chip from '@mui/material/Chip';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { Fragment } from 'react';

// Chipのvariantにsoftを足す
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    soft: true;
  }
}

// warningはdarkの色（#e65100）を薄い地に置くとコントラスト比が4.5に届かないので、ここでは並べない
const COLORS = ['primary', 'secondary', 'success', 'error', 'info'] as const;

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: COLORS.map((color) => ({
            // 地はmainを12%の濃さにした色、文字はdark。ダークの配色では文字をlightにする
            props: { variant: 'soft' as const, color },
            style: {
              backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.12),
              color: (theme.vars ?? theme).palette[color].dark,
              ...theme.applyStyles('dark', {
                backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.16),
                color: (theme.vars ?? theme).palette[color].light,
              }),
            },
          })),
        }),
      },
    },
  },
});

const VARIANTS = ['filled', 'outlined', 'soft'] as const;

// 入れ子のテーマの地と文字の色で囲み、variantを行、colorを列にして並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'auto repeat(5, max-content)',
  columnGap: theme.spacing(1),
  rowGap: theme.spacing(1.5),
  alignItems: 'center',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル。右の余白で、Chipの列との間を空ける
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  paddingRight: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function ChipSoft() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {VARIANTS.map((variant) => (
          <Fragment key={variant}>
            <CodeLabel>variant=&quot;{variant}&quot;</CodeLabel>
            {COLORS.map((color) => (
              <Chip key={color} label={color} color={color} variant={variant} size="small" />
            ))}
          </Fragment>
        ))}
      </Surface>
    </ThemeProvider>
  );
}

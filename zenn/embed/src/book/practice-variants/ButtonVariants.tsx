import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { Fragment } from 'react';

// Buttonのvariantにdashed、sizeにxsを足す
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
  interface ButtonPropsSizeOverrides {
    xs: true;
  }
}

const COLORS = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              // 枠を破線にする。色は下のcolorごとの指定で決める
              props: { variant: 'dashed' },
              style: {
                padding: '5px 15px',
                border: '1px dashed currentColor',
                '&.Mui-disabled': {
                  color: (theme.vars ?? theme).palette.action.disabled,
                  borderColor: (theme.vars ?? theme).palette.action.disabledBackground,
                },
              },
            },
            ...COLORS.map((color) => ({
              props: { variant: 'dashed' as const, color },
              style: {
                color: (theme.vars ?? theme).palette[color].main,
                '@media (hover: hover)': {
                  '&:hover': {
                    backgroundColor: theme.alpha(
                      (theme.vars ?? theme).palette[color].main,
                      (theme.vars ?? theme).palette.action.hoverOpacity,
                    ),
                  },
                },
              },
            })),
            {
              // 既定のsmallとlargeは、variantごとに余白を決めている。dashedにはoutlinedと同じ値を書く
              props: { variant: 'dashed', size: 'small' },
              style: { padding: '3px 9px', fontSize: theme.typography.pxToRem(13) },
            },
            {
              props: { variant: 'dashed', size: 'large' },
              style: { padding: '7px 21px', fontSize: theme.typography.pxToRem(15) },
            },
            {
              // small（containedの内側の余白4px 10px、文字13px）より、さらに小さい大きさ
              props: { size: 'xs' },
              style: {
                minWidth: 0,
                padding: '2px 8px',
                fontSize: theme.typography.pxToRem(12),
                lineHeight: 1.5,
              },
            },
            {
              // 枠のあるvariantは、枠の1pxぶん内側の余白を減らす
              props: (props) => props.size === 'xs' && (props.variant === 'outlined' || props.variant === 'dashed'),
              style: { padding: '1px 7px' },
            },
          ],
        }),
      },
    },
  },
});

const SIZES = ['xs', 'small', 'medium'] as const;
const VARIANTS = ['contained', 'outlined', 'dashed'] as const;

// 入れ子のテーマの地と文字の色で囲む箱。入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// variantを行、sizeを列にして並べる。列の幅はButtonの幅に合わせる
const VariantGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'auto repeat(3, max-content)',
  columnGap: theme.spacing(2),
  rowGap: theme.spacing(1.5),
  alignItems: 'center',
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function ButtonVariants() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <VariantGrid>
          <span />
          {SIZES.map((size) => (
            <CodeLabel key={size}>size=&quot;{size}&quot;</CodeLabel>
          ))}
          {VARIANTS.map((variant) => (
            <Fragment key={variant}>
              <CodeLabel>variant=&quot;{variant}&quot;</CodeLabel>
              {SIZES.map((size) => (
                // divで包み、Buttonが列の幅いっぱいに伸びないようにする
                <div key={size}>
                  <Button variant={variant} size={size}>
                    Add task
                  </Button>
                </div>
              ))}
            </Fragment>
          ))}
        </VariantGrid>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {COLORS.map((color) => (
            <Button key={color} variant="dashed" color={color}>
              {color}
            </Button>
          ))}
          <Button variant="dashed" disabled>
            disabled
          </Button>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}

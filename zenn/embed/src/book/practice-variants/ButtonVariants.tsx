import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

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

export default function ButtonVariants() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'auto repeat(3, max-content)', columnGap: 2, rowGap: 1.5, alignItems: 'center' }}>
          <span />
          {SIZES.map((size) => (
            <Typography key={size} component="code" sx={{ fontFamily: 'monospace', fontSize: 13, color: 'text.secondary' }}>
              size=&quot;{size}&quot;
            </Typography>
          ))}
          {VARIANTS.map((variant) => (
            <Box key={variant} sx={{ display: 'contents' }}>
              <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13, color: 'text.secondary' }}>
                variant=&quot;{variant}&quot;
              </Typography>
              {SIZES.map((size) => (
                <Box key={size}>
                  <Button variant={variant} size={size}>
                    Add task
                  </Button>
                </Box>
              ))}
            </Box>
          ))}
        </Box>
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
      </Stack>
    </ThemeProvider>
  );
}

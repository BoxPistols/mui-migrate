import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const VARIANTS = ['h5', 'subtitle1', 'body2', 'button', 'overline'] as const;
type Variant = (typeof VARIANTS)[number];

// 左の文字の幅をそろえて、右の文字の始まりを合わせる
const TEXT_MIN_WIDTH = 200;

// 2つの文字を横に並べる行。大きさの違う文字を、文字の下の線でそろえる
const VariantRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'baseline' });

// fontのまとめ書きの変数。太さ・大きさ・行の高さ・書体だけが入る。
// どのバリアントの変数を当てるかはpropsで受け取り、variantsで切り替える
const FontVarText = styled('div', { shouldForwardProp: (prop) => prop !== 'variant' })<{ variant: Variant }>({
  minWidth: TEXT_MIN_WIDTH,
  variants: VARIANTS.map((variant) => ({
    props: { variant },
    style: { font: `var(--mui-font-${variant})` },
  })),
});

// 比べるためのTypography。letterSpacingとtextTransformも当たる
const VariantText = styled(Typography)({ minWidth: TEXT_MIN_WIDTH });

export default function FontVars() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {VARIANTS.map((variant) => (
        <VariantRow key={variant} direction="row" spacing={2} useFlexGap>
          <FontVarText variant={variant}>Review tasks</FontVarText>
          <VariantText variant={variant}>Review tasks</VariantText>
        </VariantRow>
      ))}
    </Stack>
  );
}

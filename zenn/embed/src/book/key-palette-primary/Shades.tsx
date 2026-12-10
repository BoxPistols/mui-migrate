// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const SHADES = ['light', 'main', 'dark'] as const;
type Shade = (typeof SHADES)[number];

// 3つの見本を同じ幅で並べる
const SWATCH_WIDTH = 160;

// 地の色にprimaryの3つの色を、文字の色にcontrastTextを使う。
// どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.primary.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: theme.vars.palette.primary[shade] },
  })),
}));

export default function Shades() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {SHADES.map((shade) => (
        <ShadeSwatch key={shade} shade={shade}>
          primary.{shade}
        </ShadeSwatch>
      ))}
    </Stack>
  );
}

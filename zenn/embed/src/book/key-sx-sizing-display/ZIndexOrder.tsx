// このデモはsxのキー（zIndex）の説明なので、重なりの順だけはsxで書いている
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const LAYER_WIDTH = 200;
const LAYER_HEIGHT = 72;
// 1つ後の箱を、右と下へずらす幅
const STEP = 40;

// isolation: isolateで、この箱の外の要素と重なり順が混ざらないようにする
const LayerStage = styled('div')({
  position: 'relative',
  height: 160,
  maxWidth: 320,
  isolation: 'isolate',
});

// 何番めの箱か（--step）で位置をずらす。いちばん上に来る箱は、frontで色を変えて見分ける
const LayerCard = styled('div', { shouldForwardProp: (prop) => prop !== 'front' && prop !== 'sx' })<{ front?: boolean }>(({ theme }) => ({
  position: 'absolute',
  top: `calc(var(--step) * ${STEP}px)`,
  left: `calc(var(--step) * ${STEP}px)`,
  width: LAYER_WIDTH,
  height: LAYER_HEIGHT,
  padding: theme.spacing(1),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  boxShadow: (theme.vars ?? theme).shadows[2],
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  variants: [
    {
      props: { front: true },
      style: {
        backgroundColor: (theme.vars ?? theme).palette.primary.main,
        color: (theme.vars ?? theme).palette.primary.contrastText,
      },
    },
  ],
}));

const LayerCode = styled(Typography)({
  fontFamily: 'monospace',
}) as typeof Typography;

// 先に書いた箱ほど下に描かれるが、zIndexのテーマの名前で重なりの順を入れ替える
export default function ZIndexOrder() {
  return (
    <LayerStage>
      <LayerCard front sx={{ zIndex: 'drawer' }} style={{ '--step': 0 } as CSSProperties}>
        <LayerCode variant="caption" component="div">
          {"zIndex: 'drawer'"}
        </LayerCode>
        <LayerCode variant="caption" component="div">
          z-index: 1200
        </LayerCode>
      </LayerCard>
      <LayerCard sx={{ zIndex: 'appBar' }} style={{ '--step': 1 } as CSSProperties}>
        <LayerCode variant="caption" component="div">
          {"zIndex: 'appBar'"}
        </LayerCode>
        <LayerCode variant="caption" component="div">
          z-index: 1100
        </LayerCode>
      </LayerCard>
      <LayerCard sx={{ zIndex: 'fab' }} style={{ '--step': 2 } as CSSProperties}>
        <LayerCode variant="caption" component="div">
          {"zIndex: 'fab'"}
        </LayerCode>
        <LayerCode variant="caption" component="div">
          z-index: 1050
        </LayerCode>
      </LayerCard>
    </LayerStage>
  );
}

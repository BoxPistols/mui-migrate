import { createTheme, styled } from '@mui/material/styles';
import type { ZIndex } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const KEYS: (keyof ZIndex)[] = ['mobileStepper', 'fab', 'speedDial', 'appBar', 'drawer', 'modal', 'snackbar', 'tooltip'];

const LAYER_WIDTH = 200;
const LAYER_HEIGHT = 44;
// 1つ下の箱を、右と下へずらす幅
const STEP_X = 18;
const STEP_Y = 30;

// isolation: isolateで、この箱の外の要素と重なり順が混ざらないようにする
const LayerStage = styled('div')({
  position: 'relative',
  isolation: 'isolate',
  height: KEYS.length * STEP_Y + 24,
  maxWidth: 400,
});

// 何番めの箱か（--index）で位置をずらし、layerの名前でテーマのzIndexを当てる
const LayerCard = styled('div', { shouldForwardProp: (prop) => prop !== 'layer' })<{ layer: keyof ZIndex }>(({ theme }) => ({
  position: 'absolute',
  left: `calc(var(--index) * ${STEP_X}px)`,
  top: `calc(var(--index) * ${STEP_Y}px)`,
  width: LAYER_WIDTH,
  height: LAYER_HEIGHT,
  paddingLeft: theme.spacing(1.5),
  paddingRight: theme.spacing(1.5),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  boxShadow: (theme.vars ?? theme).shadows[2],
  fontSize: 13,
  variants: KEYS.map((layer) => ({ props: { layer }, style: { zIndex: (theme.vars ?? theme).zIndex[layer] } })),
}));

const LayerValue = styled('code')({
  fontFamily: 'monospace',
});

export default function Layers() {
  return (
    <LayerStage>
      {/* DOMの順を逆にしても、上に来るのはzIndexの大きいほう */}
      {[...KEYS].reverse().map((key) => (
        <LayerCard key={key} layer={key} style={{ '--index': KEYS.indexOf(key) } as CSSProperties}>
          <span>{key}</span>
          <LayerValue>{plain.zIndex[key]}</LayerValue>
        </LayerCard>
      ))}
    </LayerStage>
  );
}

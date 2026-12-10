// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import { styled, useTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

type Row = { label: string; keys: string; opacity: number };

// 見本の幅をそろえて、右の式の始まりを合わせる
const SWATCH_WIDTH = 160;

// 見本と式を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const StateRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

// 部品と同じ計算で、primary.mainに濃さを掛けた地を描く。
// 濃さは行ごとに違う連続した値なので、CSS変数で受け取る
const StateSwatch = styled('div')(({ theme }) => ({
  flex: `0 0 ${SWATCH_WIDTH}px`,
  padding: theme.spacing(1.5, 2),
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.primary.main,
  fontWeight: theme.typography.fontWeightMedium,
  backgroundColor: theme.alpha(theme.vars.palette.primary.main, 'var(--state-opacity)'),
}));

// 濃さを求める式。長い式が見本の幅からはみ出さないように、語の途中でも折り返す
const Formula = styled('div')(({ theme }) => ({
  fontSize: theme.typography.pxToRem(13),
  minWidth: 0,
  overflowWrap: 'anywhere',
}));

export default function Opacities() {
  const theme = useTheme();
  const { hoverOpacity, selectedOpacity, focusOpacity, activatedOpacity } = theme.palette.action;
  // 部品はprimary.mainなどにこの濃さを掛ける。選択中は2つの濃さを足す
  const rows: Row[] = [
    { label: 'Hover', keys: 'hoverOpacity', opacity: hoverOpacity },
    { label: 'Selected', keys: 'selectedOpacity', opacity: selectedOpacity },
    { label: 'Selected + hover', keys: 'selectedOpacity + hoverOpacity', opacity: selectedOpacity + hoverOpacity },
    { label: 'Focus', keys: 'focusOpacity', opacity: focusOpacity },
    { label: 'Selected + focus', keys: 'selectedOpacity + focusOpacity', opacity: selectedOpacity + focusOpacity },
    { label: 'Activated', keys: 'activatedOpacity', opacity: activatedOpacity },
  ];
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {rows.map((row) => (
        <StateRow key={row.label} direction="row" spacing={2} useFlexGap>
          <StateSwatch style={{ '--state-opacity': row.opacity } as CSSProperties}>{row.label}</StateSwatch>
          <Formula>
            {row.keys} = {Number(row.opacity.toFixed(2))}
          </Formula>
        </StateRow>
      ))}
    </Stack>
  );
}

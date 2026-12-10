import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { Easing } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const NAMES: (keyof Easing)[] = ['easeInOut', 'easeOut', 'easeIn', 'sharp'];

// 'cubic-bezier(0.4, 0, 0.2, 1)' から4つの数を取り出す
function parse(value: string) {
  const [x1, y1, x2, y2] = value.match(/-?[\d.]+/g)!.map(Number);
  return { x1, y1, x2, y2 };
}

// 時間t（0〜1）のときの進み具合。ベジェ曲線のxがtになる点を二分法で探す
function progress(value: string, t: number) {
  const { x1, y1, x2, y2 } = parse(value);
  const at = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s ** 2 * (1 - s) + s ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 30; i += 1) {
    const mid = (low + high) / 2;
    if (at(x1, x2, mid) < t) low = mid;
    else high = mid;
  }
  return at(y1, y2, (low + high) / 2);
}

const SIZE = 96;
const STEPS = Array.from({ length: 11 }, (_, index) => index / 10);
const DOT_SIZE = 14;
const RAIL_HEIGHT = 2;

const CurveGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
  width: '100%',
}));

const EasingItem = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 線の色はcurrentColorで描くので、文字の色としてテーマの色を渡す
const CurveChart = styled('svg')(({ theme }) => ({
  width: SIZE,
  height: SIZE,
  flex: 'none',
  color: (theme.vars ?? theme).palette.primary.main,
}));

const EasingDetails = styled('div')({
  flex: '1 1 200px',
  minWidth: 0,
});

// 名前と値は等幅で見せる。等幅の13pxと12pxに当たるvariantが無いので、大きさをここで決める
const EasingName = styled(Typography)({
  display: 'block',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const EasingValue = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
})) as typeof Typography;

// 点の中心が両端に来られるよう、左右を点の半分だけ空ける
const DotTrack = styled('div')({
  position: 'relative',
  height: DOT_SIZE,
  marginLeft: DOT_SIZE / 2,
  marginRight: DOT_SIZE / 2,
});

const DotRail = styled('div')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: (DOT_SIZE - RAIL_HEIGHT) / 2,
  height: RAIL_HEIGHT,
  backgroundColor: (theme.vars ?? theme).palette.divider,
}));

// 点の位置（--progress）と濃さ（--opacity）は時刻ごとに違うので、CSS変数で受け取る
const Dot = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: `calc(var(--progress) - ${DOT_SIZE / 2}px)`,
  width: DOT_SIZE,
  height: DOT_SIZE,
  borderRadius: '50%',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  opacity: 'var(--opacity)',
}));

export default function EasingCurves() {
  return (
    <CurveGrid>
      {NAMES.map((name) => {
        const value = plain.transitions.easing[name];
        const { x1, y1, x2, y2 } = parse(value);
        return (
          <EasingItem key={name} direction="row" spacing={2} useFlexGap>
            {/* 横が時間、縦が進み具合の曲線。点線は一定の速さ（linear） */}
            <CurveChart viewBox={`-4 -4 ${SIZE + 8} ${SIZE + 8}`} aria-label={`${name} curve`}>
              <rect x={0} y={0} width={SIZE} height={SIZE} fill="none" stroke="currentColor" strokeOpacity={0.25} />
              <line x1={0} y1={SIZE} x2={SIZE} y2={0} stroke="currentColor" strokeOpacity={0.4} strokeDasharray="3 3" />
              <path
                d={`M0 ${SIZE} C ${x1 * SIZE} ${(1 - y1) * SIZE} ${x2 * SIZE} ${(1 - y2) * SIZE} ${SIZE} 0`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              />
            </CurveChart>
            <EasingDetails>
              <EasingName component="code">easing.{name}</EasingName>
              <EasingValue component="code">{value}</EasingValue>
              {/* 同じ間隔の時刻（0.1ごと）に、点がどこまで進んでいるか */}
              <DotTrack>
                <DotRail />
                {STEPS.map((t) => (
                  <Dot key={t} style={{ '--progress': `${progress(value, t) * 100}%`, '--opacity': 0.35 + t * 0.65 } as CSSProperties} />
                ))}
              </DotTrack>
            </EasingDetails>
          </EasingItem>
        );
      })}
    </CurveGrid>
  );
}

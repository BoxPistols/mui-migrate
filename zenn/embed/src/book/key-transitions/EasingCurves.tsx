import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import type { Easing } from '@mui/material/styles';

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

export default function EasingCurves() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 3, width: '100%' }}>
      {NAMES.map((name) => {
        const value = plain.transitions.easing[name];
        const { x1, y1, x2, y2 } = parse(value);
        return (
          <Stack key={name} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            {/* 横が時間、縦が進み具合の曲線。点線は一定の速さ（linear） */}
            <Box component="svg" viewBox={`-4 -4 ${SIZE + 8} ${SIZE + 8}`} sx={{ width: SIZE, height: SIZE, flex: 'none', color: 'primary.main' }} aria-label={`${name} curve`}>
              <rect x={0} y={0} width={SIZE} height={SIZE} fill="none" stroke="currentColor" strokeOpacity={0.25} />
              <line x1={0} y1={SIZE} x2={SIZE} y2={0} stroke="currentColor" strokeOpacity={0.4} strokeDasharray="3 3" />
              <path
                d={`M0 ${SIZE} C ${x1 * SIZE} ${(1 - y1) * SIZE} ${x2 * SIZE} ${(1 - y2) * SIZE} ${SIZE} 0`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <Typography component="code" sx={{ display: 'block', fontFamily: 'monospace', fontSize: 13 }}>
                easing.{name}
              </Typography>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {value}
              </Typography>
              {/* 同じ間隔の時刻（0.1ごと）に、点がどこまで進んでいるか */}
              <Box sx={{ position: 'relative', height: 14, mx: '7px' }}>
                <Box sx={{ position: 'absolute', left: 0, right: 0, top: 6, height: 2, bgcolor: 'divider' }} />
                {STEPS.map((t) => (
                  <Box
                    key={t}
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: `calc(${progress(value, t) * 100}% - 7px)`,
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      opacity: 0.35 + t * 0.65,
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Stack>
        );
      })}
    </Box>
  );
}

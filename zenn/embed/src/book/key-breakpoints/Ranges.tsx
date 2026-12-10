import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const { keys, values } = plain.breakpoints;
// 目盛りの右端。xlより先も少し見せる
const MAX = 1800;
const pct = (px: number) => `${(Math.min(px, MAX) / MAX) * 100}%`;

// 各関数が当てはまる幅の範囲（[始まり, 終わり]）。終わりのMAXは「上限なし」
const ROWS: { call: string; query: string; ranges: [number, number][] }[] = [
  { call: "up('md')", query: plain.breakpoints.up('md'), ranges: [[900, MAX]] },
  { call: "down('md')", query: plain.breakpoints.down('md'), ranges: [[0, 900]] },
  { call: "between('sm', 'lg')", query: plain.breakpoints.between('sm', 'lg'), ranges: [[600, 1200]] },
  { call: "only('md')", query: plain.breakpoints.only('md'), ranges: [[900, 1200]] },
  { call: "not('md')", query: plain.breakpoints.not('md'), ranges: [[0, 900], [1200, MAX]] },
];

const SCALE_HEIGHT = 32;
const TICKS_HEIGHT = 20;
const TRACK_HEIGHT = 12;

// 区間や範囲の始まり（--start）と終わり（--end）は行のデータで決まるので、CSS変数で受け取る
const span = (start: number, end: number) => ({ '--start': pct(start), '--end': pct(end) }) as CSSProperties;

const BreakpointScale = styled(Stack)({
  height: SCALE_HEIGHT,
});

// xsからxlまでの区間。隣と見分けられるよう、1つおきに濃い色にする
const BreakpointSegment = styled('div', { shouldForwardProp: (prop) => prop !== 'alternate' })<{ alternate: boolean }>(({ theme }) => ({
  width: 'calc(var(--end) - var(--start))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 13,
  fontWeight: theme.typography.fontWeightMedium,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  variants: [{ props: { alternate: true }, style: { backgroundColor: (theme.vars ?? theme).palette.primary.dark } }],
}));

const TickRow = styled('div')({
  position: 'relative',
  height: TICKS_HEIGHT,
});

// 区間の始まりの幅（px）。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const Tick = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  left: 'var(--start)',
  top: 2,
  fontSize: 12,
  fontFamily: 'monospace',
  borderLeft: '1px solid',
  paddingLeft: theme.spacing(0.5),
})) as typeof Typography;

const QueryCall = styled(Typography)({
  display: 'block',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const MediaQuery = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(0.5),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
  overflowWrap: 'anywhere',
})) as typeof Typography;

const RangeTrack = styled('div')(({ theme }) => ({
  position: 'relative',
  height: TRACK_HEIGHT,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  // shape.borderRadiusは数か文字。数なら掛け、文字ならcalcにする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

const RangeFill = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 'var(--start)',
  width: 'calc(var(--end) - var(--start))',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

function Track({ ranges }: { ranges: [number, number][] }) {
  return (
    <RangeTrack>
      {ranges.map(([start, end]) => (
        <RangeFill key={start} style={span(start, end)} />
      ))}
    </RangeTrack>
  );
}

export default function Ranges() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      <div>
        {/* xsからxlまでの区間を、幅の目盛りの上に並べる */}
        <BreakpointScale direction="row">
          {keys.map((key, index) => {
            const end = index + 1 < keys.length ? values[keys[index + 1]] : MAX;
            return (
              <BreakpointSegment key={key} alternate={index % 2 === 1} style={span(values[key], end)}>
                {key}
              </BreakpointSegment>
            );
          })}
        </BreakpointScale>
        <TickRow>
          {keys.map((key) => (
            <Tick key={key} component="span" style={{ '--start': pct(values[key]) } as CSSProperties}>
              {values[key]}
            </Tick>
          ))}
        </TickRow>
      </div>
      {ROWS.map((row) => (
        <div key={row.call}>
          <QueryCall component="code">{row.call}</QueryCall>
          <MediaQuery component="code">{row.query}</MediaQuery>
          <Track ranges={row.ranges} />
        </div>
      ))}
    </Stack>
  );
}

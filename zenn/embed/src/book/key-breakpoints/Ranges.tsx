import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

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

function Track({ ranges }: { ranges: [number, number][] }) {
  return (
    <Box sx={{ position: 'relative', height: 12, bgcolor: 'action.hover', borderRadius: 0.5 }}>
      {ranges.map(([start, end]) => (
        <Box
          key={start}
          sx={{ position: 'absolute', top: 0, bottom: 0, left: pct(start), width: `calc(${pct(end)} - ${pct(start)})`, bgcolor: 'primary.main', borderRadius: 0.5 }}
        />
      ))}
    </Box>
  );
}

export default function Ranges() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      <Box>
        {/* xsからxlまでの区間を、幅の目盛りの上に並べる */}
        <Box sx={{ display: 'flex', height: 32 }}>
          {keys.map((key, index) => {
            const start = values[key];
            const end = index + 1 < keys.length ? values[keys[index + 1]] : MAX;
            return (
              <Box
                key={key}
                sx={{
                  width: `calc(${pct(end)} - ${pct(start)})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 500,
                  color: 'primary.contrastText',
                  bgcolor: index % 2 === 0 ? 'primary.main' : 'primary.dark',
                }}
              >
                {key}
              </Box>
            );
          })}
        </Box>
        <Box sx={{ position: 'relative', height: 20 }}>
          {keys.map((key) => (
            <Typography
              key={key}
              component="span"
              sx={{ position: 'absolute', left: pct(values[key]), top: 2, fontSize: 12, fontFamily: 'monospace', borderLeft: 1, pl: 0.5 }}
            >
              {values[key]}
            </Typography>
          ))}
        </Box>
      </Box>
      {ROWS.map((row) => (
        <Box key={row.call}>
          <Typography component="code" sx={{ display: 'block', fontFamily: 'monospace', fontSize: 13 }}>
            {row.call}
          </Typography>
          <Typography component="code" sx={{ display: 'block', mb: 0.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>
            {row.query}
          </Typography>
          <Track ranges={row.ranges} />
        </Box>
      ))}
    </Stack>
  );
}

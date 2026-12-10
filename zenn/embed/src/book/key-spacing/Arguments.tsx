import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

const plain = createTheme();

// 引数の数ごとに、paddingの値として使ったときの見え方を並べる
const CALLS: { label: string; args: number[] }[] = [
  { label: 'spacing(2)', args: [2] },
  { label: 'spacing(1, 3)', args: [1, 3] },
  { label: 'spacing(1, 3, 2)', args: [1, 3, 2] },
  { label: 'spacing(1, 2, 3, 4)', args: [1, 2, 3, 4] },
];

function call(args: number[]) {
  const [a, b, c, d] = args;
  if (args.length === 1) return plain.spacing(a);
  if (args.length === 2) return plain.spacing(a, b);
  if (args.length === 3) return plain.spacing(a, b, c);
  return plain.spacing(a, b, c, d);
}

export default function Arguments() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {CALLS.map(({ label, args }) => (
        <Stack key={label} spacing={0.5} sx={{ width: 150 }}>
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
            {label}
          </Typography>
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
            &quot;{call(args)}&quot;
          </Typography>
          {/* 外側の色の部分がpadding。中の箱がタスクの行 */}
          <Box sx={{ alignSelf: 'flex-start', p: call(args), bgcolor: 'primary.light', borderRadius: 1 }}>
            <Box sx={{ px: 1, py: 0.5, bgcolor: 'background.paper', color: 'text.primary', fontSize: 13 }}>Task</Box>
          </Box>
        </Stack>
      ))}
    </Stack>
  );
}

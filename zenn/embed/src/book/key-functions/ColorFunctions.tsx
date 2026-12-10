import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

// 色の文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const BASE = plain.palette.primary.main;

const ROWS = [
  { name: 'alpha', coefficients: [0.08, 0.38, 0.6, 1], apply: (c: number) => plain.alpha(BASE, c) },
  { name: 'lighten', coefficients: [0.2, 0.4, 0.62, 0.88], apply: (c: number) => plain.lighten(BASE, c) },
  { name: 'darken', coefficients: [0.2, 0.4, 0.5, 0.68], apply: (c: number) => plain.darken(BASE, c) },
];

export default function ColorFunctions() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <Box key={row.name}>
          <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 13 }}>
            theme.{row.name}(&apos;{BASE}&apos;, n)
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {row.coefficients.map((coefficient) => {
              const color = row.apply(coefficient);
              return (
                <Stack key={coefficient} spacing={0.5} sx={{ width: 140 }}>
                  {/* alphaの透け具合が分かるように、白と黒の縞の上に塗る */}
                  <Box
                    sx={{
                      height: 40,
                      borderRadius: 1,
                      border: 1,
                      borderColor: 'divider',
                      backgroundImage: `linear-gradient(${color}, ${color}), linear-gradient(90deg, #fff 50%, #000 50%)`,
                    }}
                  />
                  <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12 }}>
                    n = {coefficient}
                    <br />
                    {color}
                  </Typography>
                </Stack>
              );
            })}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}

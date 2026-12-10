import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

// 表示する文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const FACTORS = [0.5, 1, 2, 3, 4, 6, 8, 12];

export default function Scale() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 520 }}>
      {FACTORS.map((factor) => (
        <Stack key={factor} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography component="code" sx={{ width: 150, flex: 'none', fontFamily: 'monospace', fontSize: 13 }}>
            spacing({factor}) = {plain.spacing(factor)}
          </Typography>
          {/* 棒の幅にtheme.spacing() の値をそのまま使う */}
          <Box sx={{ height: 16, width: (theme) => theme.spacing(factor), bgcolor: 'primary.main', borderRadius: 0.5 }} />
        </Stack>
      ))}
    </Stack>
  );
}

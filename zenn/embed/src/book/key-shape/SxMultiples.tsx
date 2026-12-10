import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

const plain = createTheme();
// 数値はshape.borderRadiusの倍数、文字はそのままのCSSの値になる
const VALUES: (number | string)[] = [0, 1, 2, 3, 4, '4px', '50%'];

export default function SxMultiples() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {VALUES.map((value) => {
        const css = plain.unstable_sx({ borderRadius: value }) as { borderRadius?: number | string };
        return (
          <Stack key={String(value)} spacing={0.5} sx={{ alignItems: 'center', width: 76 }}>
            <Box sx={{ width: 64, height: 64, bgcolor: 'primary.main', borderRadius: value }} />
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, textAlign: 'center' }}>
              {typeof value === 'string' ? `'${value}'` : value}
              <br />= {typeof css.borderRadius === 'number' ? `${css.borderRadius}px` : css.borderRadius}
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}

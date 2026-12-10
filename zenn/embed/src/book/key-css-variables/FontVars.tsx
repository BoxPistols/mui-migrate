import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const VARIANTS = ['h5', 'subtitle1', 'body2', 'button', 'overline'] as const;

export default function FontVars() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {VARIANTS.map((variant) => (
        <Stack key={variant} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'baseline' }}>
          {/* fontのまとめ書きの変数。太さ・大きさ・行の高さ・書体だけが入る */}
          <Box sx={{ font: `var(--mui-font-${variant})`, minWidth: 200 }}>Review tasks</Box>
          {/* 比べるためのTypography。letterSpacingとtextTransformも当たる */}
          <Typography variant={variant} sx={{ minWidth: 200 }}>
            Review tasks
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

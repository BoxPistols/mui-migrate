import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const SHADES = ['light', 'main', 'dark'] as const;

export default function Shades() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {SHADES.map((shade) => (
        <Box
          key={shade}
          sx={{
            width: 160,
            p: 2,
            borderRadius: 1,
            // 地の色に primary の3つの色を、文字の色に contrastText を使う
            bgcolor: `primary.${shade}`,
            color: 'primary.contrastText',
          }}
        >
          primary.{shade}
        </Box>
      ))}
    </Stack>
  );
}

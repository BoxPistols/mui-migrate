import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

// Tailwind CSSの余白の数（1が4px）と、MUIのsxの数を、同じ長さで並べる
const muiDefault = createTheme();
const muiFour = createTheme({ spacing: 4 });

const STEPS = [1, 2, 3, 4, 6, 8, 12];

const cell = { fontFamily: 'monospace', fontSize: 13, whiteSpace: 'nowrap' } as const;

function Bar({ width }: { width: string }) {
  return <Box sx={{ width, height: 12, bgcolor: 'primary.main', borderRadius: 0.5 }} />;
}

export default function SpacingScale() {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'auto auto auto minmax(0, 1fr)',
        columnGap: 3,
        rowGap: 1,
        alignItems: 'center',
      }}
    >
      <Typography sx={{ ...cell, color: 'text.secondary' }}>Tailwind</Typography>
      <Typography sx={{ ...cell, color: 'text.secondary' }}>MUI (spacing: 8)</Typography>
      <Typography sx={{ ...cell, color: 'text.secondary' }}>MUI (spacing: 4)</Typography>
      <Typography sx={{ ...cell, color: 'text.secondary' }}>Length</Typography>
      {STEPS.map((step) => (
        <Box key={step} sx={{ display: 'contents' }}>
          <Typography sx={cell}>p-{step}</Typography>
          <Typography sx={cell}>p: {step / 2}</Typography>
          <Typography sx={cell}>p: {step}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* どちらのテーマでも同じ長さになることを、値で示す */}
            <Bar width={muiFour.spacing(step)} />
            <Typography sx={{ ...cell, color: 'text.secondary' }}>{muiDefault.spacing(step / 2)}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

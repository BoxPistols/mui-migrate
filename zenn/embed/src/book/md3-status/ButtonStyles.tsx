import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

// MD3 の Button の5つの色の形（elevated・filled・tonal・outlined・text）を、
// Material UI の3つの variant と sx で描いたもの。色は MD3 の基準の配色（ライト）
// 読んでいる画面がダークでも、両方の列をライトの既定のテーマで描く
const light = createTheme();

const PILL = { borderRadius: 9999, px: 3, textTransform: 'none', letterSpacing: '0.00625rem' } as const;

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Typography component="code" sx={{ width: 170, flexShrink: 0, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Stack>
  );
}

export default function ButtonStyles() {
  return (
    <ThemeProvider theme={light}>
      <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
        <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
          <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Material UI variants</Typography>
          <Row label='variant="contained"'>
            <Button variant="contained">Add task</Button>
          </Row>
          <Row label='variant="outlined"'>
            <Button variant="outlined">Add task</Button>
          </Row>
          <Row label='variant="text"'>
            <Button>Add task</Button>
          </Row>
        </Stack>
        <Stack spacing={1.5} sx={{ p: 2, bgcolor: '#fef7ff', color: '#1d1b20' }}>
          <Typography sx={{ fontSize: 13, fontWeight: 500 }}>MD3 button styles (variant + sx)</Typography>
          <Row label="elevated">
            <Button
              variant="contained"
              sx={{ ...PILL, bgcolor: '#f7f2fa', color: '#6750a4', boxShadow: 1, '&:hover': { bgcolor: '#f7f2fa' } }}
            >
              Add task
            </Button>
          </Row>
          <Row label="filled">
            <Button variant="contained" disableElevation sx={{ ...PILL, bgcolor: '#6750a4', color: '#ffffff' }}>
              Add task
            </Button>
          </Row>
          <Row label="tonal">
            <Button variant="contained" disableElevation sx={{ ...PILL, bgcolor: '#e8def8', color: '#1d192b' }}>
              Add task
            </Button>
          </Row>
          <Row label="outlined">
            <Button variant="outlined" sx={{ ...PILL, borderColor: '#cac4d0', color: '#49454f' }}>
              Add task
            </Button>
          </Row>
          <Row label="text">
            <Button sx={{ ...PILL, px: 1.5, color: '#6750a4' }}>Add task</Button>
          </Row>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}

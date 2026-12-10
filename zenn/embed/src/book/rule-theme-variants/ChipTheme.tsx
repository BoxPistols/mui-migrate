import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

// すべてのChipに当てる
const overridesTheme = createTheme({
  components: {
    MuiChip: {
      // sxのborderRadius: 1はtheme.shape.borderRadius（既定は4px）の1倍。テーマではpxの数値で書くので4になる
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// variant="status"のChipだけに当てる
const variantsTheme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      <Stack direction="row" spacing={1}>
        {children}
      </Stack>
    </Box>
  );
}

export default function ChipTheme() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2 }}>
      <Column label="sx on each Chip">
        <Chip label="Done" sx={{ borderRadius: 1, fontWeight: 600 }} />
        <Chip label="On hold" sx={{ borderRadius: 1, fontWeight: 600 }} />
      </Column>
      <ThemeProvider theme={overridesTheme}>
        <Column label="styleOverrides">
          <Chip label="Done" />
          <Chip label="On hold" />
        </Column>
      </ThemeProvider>
      <ThemeProvider theme={variantsTheme}>
        <Column label='variants: "status"'>
          <Chip variant="status" label="Done" />
          <Chip label="Default" />
        </Column>
      </ThemeProvider>
    </Box>
  );
}

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマのTextField。空でフォーカスが無いときだけ、ラベルが枠の中にある
const theme = createTheme();

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

export default function FloatingLabel() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 3,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        <State label="Empty: shrink=false">
          <TextField label="Assignee" fullWidth />
        </State>
        {/* focused を渡して、フォーカスした状態を最初から描く */}
        <State label="Focused: shrink=true, notched">
          <TextField label="Assignee" focused fullWidth />
        </State>
        <State label="Filled: shrink=true, notched">
          <TextField label="Assignee" defaultValue="Alex" fullWidth />
        </State>
        <State label="Placeholder is hidden while empty">
          <TextField label="Assignee" placeholder="Type a name" fullWidth />
        </State>
      </Box>
    </ThemeProvider>
  );
}

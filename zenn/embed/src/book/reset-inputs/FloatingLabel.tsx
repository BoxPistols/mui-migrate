import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマのTextField。空でフォーカスが無いときだけ、ラベルが枠の中にある。
// この本が勧める形ではなく、MUIの既定の仕組みを説明するための見本
const theme = createTheme();

// 既定のテーマで描く面。状態を2列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つの状態を置く場所
const StateCell = styled('div')({
  minWidth: 0,
});

// 状態の名前
const StateName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <StateCell>
      <StateName>{label}</StateName>
      {children}
    </StateCell>
  );
}

export default function FloatingLabel() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          Default theme: the label floats
        </Typography>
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
      </Surface>
    </ThemeProvider>
  );
}

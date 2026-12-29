import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

type Props = { icon: ReactNode; title: string; body: string; action?: ReactNode; tone?: 'neutral' | 'error'; compact?: boolean };

/** 0件とエラーの共通の形。並びは必ず「何が起きたか → 補足 → 次の操作」 */
export function StateView({ icon, title, body, action, tone = 'neutral', compact }: Props) {
  return (
    <Box role={tone === 'error' ? 'alert' : 'status'} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 1, px: 3, py: compact ? 1.5 : 5 }}>
      <Box sx={{ display: 'flex', color: tone === 'error' ? 'error.main' : 'text.secondary', '& svg': { fontSize: compact ? 24 : 36 } }}>{icon}</Box>
      <StateText variant={compact ? 'body2' : 'subtitle1'} component={compact ? 'h3' : 'h2'}>{title}</StateText>
      <StateNarrowText variant="body2" color="textSecondary">{body}</StateNarrowText>
      {action && <StateContainer>{action}</StateContainer>}
    </Box>
  );
}

const StateText = styled(Typography)({
  fontWeight: 600,
}) as typeof Typography;

const StateNarrowText = styled(Typography)({
  maxWidth: 420,
  wordBreak: 'auto-phrase',
  overflowWrap: 'anywhere',
});

const StateContainer = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(1),
}));

import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import type { PatternSpec } from './spec';
import { styled } from '@mui/material/styles';

export const WIDTHS = [{ key: 'pc', label: 'PC 960', w: 960 }, { key: 'sp', label: 'スマホ 375', w: 375 }] as const;

/** 1つの型について「状態 × 画面幅」を並べる。Figmaの写しもこの画面から取る */
export function Matrix({ spec, render, frameHeight }: { spec: PatternSpec; render: (key: string) => ReactNode; frameHeight?: number }) {
  return (
    <MatrixContainer>
      <Typography variant="h5" component="h1">{spec.title}</Typography>
      <MatrixText variant="body1" color="textSecondary">使う場面：{spec.use}</MatrixText>
      {spec.states.map((s) => (
        <MatrixStateSection key={s.key}>
          <Box>
            <MatrixStateLabel variant="h6" component="h2">{s.label}</MatrixStateLabel>
            {([['出る条件', s.when, true], ['見せるもの', s.show], ['次の操作', s.next]] as [string, string, boolean?][]).map(([k, v, code]) => (
              <MatrixItemContainer key={k}><Typography variant="caption" color="textSecondary">{k}</Typography><MatrixValue variant="body2" code={code}>{v}</MatrixValue></MatrixItemContainer>
            ))}
          </Box>
          {WIDTHS.map((w) => (
            <MatrixFrame key={w.key} className="frame" data-frame={`${spec.id}/${s.key}/${w.key}`} style={{ width: w.w, height: frameHeight }}>{render(s.key)}</MatrixFrame>
          ))}
        </MatrixStateSection>
      ))}
    </MatrixContainer>
  );
}

const MatrixContainer = styled('div')(({ theme }) => ({
  padding: theme.spacing(4),
  minWidth: 1720,
}));

const MatrixText = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const MatrixStateSection = styled('section')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '260px 960px 375px',
  gap: theme.spacing(4),
  marginBottom: theme.spacing(6),
  alignItems: 'start',
}));

const MatrixStateLabel = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
})) as typeof Typography;

const MatrixItemContainer = styled('div')(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
}));

const MatrixValue = styled(Typography, { shouldForwardProp: (p) => p !== 'code' })<{ code?: boolean }>({
  overflowWrap: 'anywhere',
  variants: [{ props: { code: true }, style: { fontFamily: '"IBM Plex Mono", "IBM Plex Sans JP", monospace' } }],
});

// transform を付けて、position: fixed のダイアログを枠の中に収める
const MatrixFrame = styled('div')(({ theme }) => ({
  position: 'relative',
  transform: 'translateZ(0)',
  overflow: 'hidden',
  boxSizing: 'content-box',
  backgroundColor: (theme.vars || theme).palette.background.default,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
  borderRadius: (theme.vars || theme).shape.borderRadius,
}));

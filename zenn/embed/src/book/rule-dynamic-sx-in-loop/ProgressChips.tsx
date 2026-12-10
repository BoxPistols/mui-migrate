import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties, ReactNode } from 'react';

// 境目の19と20を含むデータ
const tasks = [
  { id: '1', name: 'Fix the login bug', progress: 10 },
  { id: '2', name: 'Write the release notes', progress: 19 },
  { id: '3', name: 'Update the guide', progress: 20 },
  { id: '4', name: 'Review the pull request', progress: 80 },
];

// 状態に名前を付け、見た目は variants で切り替える
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: (theme.vars ?? theme).palette.error.light } }],
}));

// 連続した値はCSS変数で渡す
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--progress)',
  height: 8,
  borderRadius: 4,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      <Stack spacing={1.5}>{children}</Stack>
    </Box>
  );
}

export default function ProgressChips() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%', flexWrap: 'wrap', '& > *': { flex: '1 1 260px' } }}>
      <Column label="props + variants">
        {tasks.map((t) => (
          <Stack key={t.id} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <ProgressChip label={`${t.progress}%`} late={t.progress < 20} />
            <Typography variant="body2">{t.name}</Typography>
          </Stack>
        ))}
      </Column>
      <Column label="CSS variable --progress">
        {tasks.map((t) => (
          <Box key={t.id}>
            <Typography variant="body2">{t.name}</Typography>
            <Bar style={{ '--progress': `${t.progress}%` } as CSSProperties} />
          </Box>
        ))}
      </Column>
    </Stack>
  );
}

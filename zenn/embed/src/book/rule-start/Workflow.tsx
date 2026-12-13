import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 1つのファイルずつ、一覧→差分→書き換え→確かめる、を繰り返す。ファイルが変わるのは3つめだけ
type Step = { command: string; what: string; writes: boolean };

const steps: Step[] = [
  { command: 'npx mui-migrate audit src', what: 'sxの一覧を出し、HIGHのファイルを1つ選ぶ', writes: false },
  { command: 'npx mui-migrate convert <ファイル>', what: '書き換えの差分を読む', writes: false },
  { command: 'npx mui-migrate convert <ファイル> --write', what: '書き換える', writes: true },
  { command: '画面をライトとダークで開く', what: '見た目が変わっていないか確かめ、コミットする', writes: false },
];

const Flow = styled('ol')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: theme.spacing(1),
  width: '100%',
}));

const StepCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.25),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.75),
}));

const StepNumber = styled(Typography)(({ theme }) => ({ fontSize: 12, fontWeight: 700, color: theme.palette.text.secondary }));

const Command = styled('code')({ fontFamily: 'monospace', fontSize: 12, overflowWrap: 'anywhere' });

const What = styled(Typography)({ fontSize: 13, lineHeight: 1.5 });

const Loop = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1.25) }));

function StepItem({ step, index }: { step: Step; index: number }) {
  return (
    <li>
      <StepCard variant="outlined">
        <StepNumber>{index + 1}</StepNumber>
        <Command>{step.command}</Command>
        <What>{step.what}</What>
        {step.writes ? <Chip label="ファイルが変わる" size="small" color="primary" /> : <Chip label="ファイルは変わらない" size="small" variant="outlined" />}
      </StepCard>
    </li>
  );
}

export default function Workflow() {
  return (
    <Box sx={{ width: '100%' }}>
      <Flow>
        {steps.map((step, index) => (
          <StepItem key={step.command} step={step} index={index} />
        ))}
      </Flow>
      <Loop>1つのファイルを書き換えたら1に戻り、次のファイルに進む。機能の変更と同じコミットに混ぜない</Loop>
    </Box>
  );
}

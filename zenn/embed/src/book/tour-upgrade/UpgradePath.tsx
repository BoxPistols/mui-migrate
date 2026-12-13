import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 公式の移行の手引きは段階ごとに分かれていて、1段ずつ上げる。v8は無い
type Step = { from: string; to: string; changes: string[]; codemods: string[] };

const steps: Step[] = [
  {
    from: 'v5',
    to: 'v6',
    changes: ['UMDのバンドルの削除', 'Grid2の大きさがsizeとoffsetに', 'ListItemのbuttonの削除'],
    codemods: ['v6.0.0/grid-v2-props', 'v6.0.0/theme-v6'],
  },
  {
    from: 'v6',
    to: 'v7',
    changes: ['2段以上の深さのimportを禁止', 'GridがGridLegacyに、Grid2がGridに', 'labの一部の部品がmaterialへ'],
    codemods: ['v7.0.0/grid-props', 'v7.0.0/lab-removed-components'],
  },
  {
    from: 'v7',
    to: 'v9',
    changes: ['system propsの削除', 'GridLegacyの削除', '既定の対象のブラウザが上がる'],
    codemods: ['deprecations/<名前>', 'v9.0.0/system-props'],
  },
];

const Row = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.spacing(1.5),
  width: '100%',
}));

const StepCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

const Versions = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const Arrow = styled('span')(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: 16,
}));

const Label = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  color: theme.palette.text.secondary,
}));

const Item = styled(Typography)({ fontSize: 13, lineHeight: 1.5 });

const Command = styled('code')(({ theme }) => ({
  fontFamily: 'monospace',
  fontSize: 12,
  padding: theme.spacing(0.25, 0.75),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.action.hover,
  alignSelf: 'flex-start',
}));

function StepColumn({ step }: { step: Step }) {
  return (
    <StepCard variant="outlined">
      <Versions>
        <Chip label={step.from} size="small" />
        <Arrow aria-hidden>→</Arrow>
        <Chip label={step.to} size="small" color="primary" />
      </Versions>
      <Label>主な壊れる変更</Label>
      {step.changes.map((change) => (
        <Item key={change}>{change}</Item>
      ))}
      <Label>codemod</Label>
      {step.codemods.map((codemod) => (
        <Command key={codemod}>{codemod}</Command>
      ))}
    </StepCard>
  );
}

// v5から最新のv9まで、1段ずつ上げる順番と、各段の主な変更
export default function UpgradePath() {
  return (
    <Box sx={{ width: '100%' }}>
      <Row>
        {steps.map((step) => (
          <StepColumn key={step.to} step={step} />
        ))}
      </Row>
    </Box>
  );
}

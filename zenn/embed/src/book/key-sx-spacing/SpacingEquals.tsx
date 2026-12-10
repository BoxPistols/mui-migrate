// このデモはsxのキー（p・px・py・pl）の説明なので、左の箱の余白だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const SIDE_WIDTH = 140;

const ComparisonRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'flex-start',
});

const Side = styled(Stack)({
  width: SIDE_WIDTH,
});

const Code = styled(Typography)({
  fontFamily: 'monospace',
});

// 余白を書く前の外側の箱。余白は、左はsx、右はstyleで足す
const Frame = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  borderRadius: theme.shape.borderRadius,
}));

// 内側の箱の地を変えて、余白の大きさが見えるようにする
const TaskCell = styled('div')(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  ...theme.typography.body2,
}));

// 左はsxの省略形、右は同じ値をCSSで直接書いた箱。既定のテーマでは同じ大きさになる
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={0.5}>
        <Code variant="caption">sx: {sxCode}</Code>
        {left}
      </Side>
      <Side spacing={0.5}>
        <Code variant="caption">CSS: {cssCode}</Code>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function SpacingEquals() {
  return (
    <Stack spacing={2}>
      <Comparison
        sxCode="p: 2"
        cssCode="padding: 16px"
        left={
          <Frame sx={{ p: 2 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
        right={
          <Frame style={{ padding: 16 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
      />
      <Comparison
        sxCode="px: 3, py: 1"
        cssCode="padding: 8px 24px"
        left={
          <Frame sx={{ px: 3, py: 1 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
        right={
          <Frame style={{ padding: '8px 24px' }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
      />
      <Comparison
        sxCode="pl: 0.5"
        cssCode="padding-left: 4px"
        left={
          <Frame sx={{ pl: 0.5 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
        right={
          <Frame style={{ paddingLeft: 4 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
      />
    </Stack>
  );
}

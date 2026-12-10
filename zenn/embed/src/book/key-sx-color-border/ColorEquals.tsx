// このデモはsxのキー（bgcolor・color・borderColor）の説明なので、左の箱の色だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

const SIDE_WIDTH = 300;

const ComparisonRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'flex-start',
});

const Side = styled(Stack)({
  width: SIDE_WIDTH,
  maxWidth: '100%',
});

const SxCode = styled(Typography)({
  fontFamily: 'monospace',
});

// CSSの側は色の値で長くなるので、幅に収まらないときは語の途中でも折り返す
const CssCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
});

// 比べる箱の土台。色は、左はsx、右はstyleで足す
const TaskSample = styled('div')(({ theme }) => ({
  padding: theme.spacing(1),
  ...theme.typography.body2,
}));

// 左はsxに色の名前を書いた箱、右は同じ結果をCSSで書いた箱
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={0.5}>
        <SxCode variant="caption">sx: {sxCode}</SxCode>
        {left}
      </Side>
      <Side spacing={0.5}>
        <CssCode variant="caption">CSS: {cssCode}</CssCode>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function ColorEquals() {
  const theme = useTheme();
  // CSSテーマ変数を有効にしたテーマではvarsにvar(--mui-…)が入る。無ければ色の値そのもの
  const palette = (theme.vars ?? theme).palette;

  return (
    <Stack spacing={2}>
      <Comparison
        sxCode="bgcolor: 'primary.main'"
        cssCode={`background-color: ${palette.primary.main}`}
        left={<TaskSample sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>Review PR #12</TaskSample>}
        right={
          <TaskSample style={{ backgroundColor: palette.primary.main, color: palette.primary.contrastText }}>Review PR #12</TaskSample>
        }
      />
      <Comparison
        sxCode="color: 'text.secondary'"
        cssCode={`color: ${palette.text.secondary}`}
        left={<TaskSample sx={{ color: 'text.secondary' }}>Review PR #12</TaskSample>}
        right={<TaskSample style={{ color: palette.text.secondary }}>Review PR #12</TaskSample>}
      />
      <Comparison
        sxCode="border: 1, borderColor: 'error.main'"
        cssCode={`border: 1px solid ${palette.error.main}`}
        left={<TaskSample sx={{ border: 1, borderColor: 'error.main' }}>Review PR #12</TaskSample>}
        right={<TaskSample style={{ border: `1px solid ${palette.error.main}` }}>Review PR #12</TaskSample>}
      />
    </Stack>
  );
}

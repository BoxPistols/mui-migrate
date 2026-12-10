// このデモはsxのキー（border・borderRadius・boxShadow・outline）の説明なので、左の箱の見た目だけはsxで書いている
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

// 比べる箱の土台。枠や影は、左はsx、右はstyleで足す
const TaskSample = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  ...theme.typography.body2,
}));

// 左はsxの数値、右は同じ結果をCSSで書いた箱
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={1}>
        <SxCode variant="caption">sx: {sxCode}</SxCode>
        {left}
      </Side>
      <Side spacing={1}>
        <CssCode variant="caption">CSS: {cssCode}</CssCode>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function BorderEquals() {
  const theme = useTheme();
  const vars = theme.vars ?? theme;

  return (
    <Stack spacing={2.5}>
      {/* 枠の色は親から受け継いだ文字の色になる */}
      <Comparison
        sxCode="border: 2"
        cssCode="border: 2px solid"
        left={<TaskSample sx={{ border: 2 }}>Plan sprint</TaskSample>}
        right={<TaskSample style={{ border: '2px solid' }}>Plan sprint</TaskSample>}
      />
      <Comparison
        sxCode="border: 1, borderRadius: 2"
        cssCode="border: 1px solid; border-radius: 8px"
        left={<TaskSample sx={{ border: 1, borderRadius: 2 }}>Plan sprint</TaskSample>}
        right={<TaskSample style={{ border: '1px solid', borderRadius: 8 }}>Plan sprint</TaskSample>}
      />
      <Comparison
        sxCode="boxShadow: 3"
        cssCode="box-shadow: theme.shadows[3]"
        left={<TaskSample sx={{ boxShadow: 3, bgcolor: 'background.paper' }}>Plan sprint</TaskSample>}
        right={
          <TaskSample style={{ boxShadow: vars.shadows[3], backgroundColor: vars.palette.background.paper }}>Plan sprint</TaskSample>
        }
      />
      <Comparison
        sxCode="outline: 2, outlineColor: 'warning.main'"
        cssCode={`outline: 2px solid ${vars.palette.warning.main}`}
        left={<TaskSample sx={{ outline: 2, outlineColor: 'warning.main' }}>Plan sprint</TaskSample>}
        right={<TaskSample style={{ outline: `2px solid ${vars.palette.warning.main}` }}>Plan sprint</TaskSample>}
      />
    </Stack>
  );
}

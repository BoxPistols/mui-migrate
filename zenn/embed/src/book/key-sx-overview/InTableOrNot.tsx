// このデモはsxのキーの読み替えの説明なので、内側の箱に足す指定だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const FRAME_MAX_WIDTH = 320;
const SAMPLE_WIDTH = 200;

const ResultCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
}) as typeof Typography;

// 内側の箱がどれだけ動いたかが分かるように、外側に枠と地の色を付ける
const Frame = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  maxWidth: FRAME_MAX_WIDTH,
}));

// 試すキーを足す前の箱。足すキーはsxで書く
const TaskSample = styled('div')(({ theme }) => ({
  width: SAMPLE_WIDTH,
  padding: theme.spacing(1),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.text.secondary,
  ...theme.typography.body2,
}));

function Example({ sxCode, result, children }: { sxCode: string; result: string; children: ReactNode }) {
  return (
    <div>
      <ResultCode variant="caption" component="div">
        {`sx: ${sxCode}  →  ${result}`}
      </ResultCode>
      <Frame>{children}</Frame>
    </div>
  );
}

// 表で読み替えるキーと、表に中身が無い・表に無いキーを並べる
export default function InTableOrNot() {
  return (
    <Stack spacing={2}>
      <Example sxCode="ml: 2" result="margin-left: 16px (theme.spacing)">
        <TaskSample sx={{ ml: 2 }}>Review PR</TaskSample>
      </Example>
      <Example sxCode="position: 'relative', left: 2" result="left: 2px (written as is)">
        <TaskSample sx={{ position: 'relative', left: 2 }}>Review PR</TaskSample>
      </Example>
      <Example sxCode="bgcolor: 'primary.main'" result="background-color: palette.primary.main">
        <TaskSample sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>Review PR</TaskSample>
      </Example>
      <Example sxCode="background: 'primary.main'" result="background: primary.main (invalid CSS)">
        <TaskSample sx={{ background: 'primary.main' }}>Review PR</TaskSample>
      </Example>
    </Stack>
  );
}

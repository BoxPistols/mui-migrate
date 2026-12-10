// このデモはsxのキー（width・maxWidth）の説明なので、上のバーの幅だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const BAR_HEIGHT = 12;

// 上はsxの値、下は同じ結果をCSSで書いたバー。2本を1組として枠で囲む
const Pair = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const BarLabel = styled(Typography)({
  fontFamily: 'monospace',
}) as typeof Typography;

// 幅を書く前のバー。幅は、上はsx、下はstyleで足す
const Bar = styled('div')(({ theme }) => ({
  height: BAR_HEIGHT,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

function LabeledBar({ label, children }: { label: string; children: ReactNode }) {
  // ラベルはバーの外に置く。幅の狭いバーでも読めるようにする
  return (
    <div>
      <BarLabel variant="caption" component="div">
        {label}
      </BarLabel>
      {children}
    </div>
  );
}

// 0〜1の数は割合、それより大きい数はpxになる
export default function SizeEquals() {
  return (
    <Stack spacing={1}>
      <Pair spacing={0.5}>
        <LabeledBar label="sx: width: 0.5">
          <Bar sx={{ width: 0.5 }} />
        </LabeledBar>
        <LabeledBar label="CSS: width: 50%">
          <Bar style={{ width: '50%' }} />
        </LabeledBar>
      </Pair>
      <Pair spacing={0.5}>
        <LabeledBar label="sx: width: 1">
          <Bar sx={{ width: 1 }} />
        </LabeledBar>
        <LabeledBar label="CSS: width: 100%">
          <Bar style={{ width: '100%' }} />
        </LabeledBar>
      </Pair>
      <Pair spacing={0.5}>
        <LabeledBar label="sx: width: 120">
          <Bar sx={{ width: 120 }} />
        </LabeledBar>
        <LabeledBar label="CSS: width: 120px">
          <Bar style={{ width: 120 }} />
        </LabeledBar>
      </Pair>
      <Pair spacing={0.5}>
        <LabeledBar label="sx: width: 1, maxWidth: 'sm'">
          <Bar sx={{ width: 1, maxWidth: 'sm' }} />
        </LabeledBar>
        <LabeledBar label="CSS: width: 100%; max-width: 600px">
          <Bar style={{ width: '100%', maxWidth: 600 }} />
        </LabeledBar>
      </Pair>
    </Stack>
  );
}

// このデモはsxのキー（fontWeight）の説明なので、文字の太さだけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const CODE_WIDTH = 260;

const WeightRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'baseline',
});

const WeightCode = styled(Typography)({
  fontFamily: 'monospace',
  width: CODE_WIDTH,
});

// 太さの違いが見分けられる大きさにする。18pxに当たるvariantが無いので、大きさをここで決める
const SampleText = styled(Typography)({
  fontSize: 18,
});

function WeightExample({ code, children }: { code: string; children: ReactNode }) {
  return (
    <WeightRow direction="row" spacing={2} useFlexGap>
      <WeightCode variant="caption">{code}</WeightCode>
      {children}
    </WeightRow>
  );
}

// fontWeightに書いた名前は、typographyのfontWeightLightなどに読み替えられる
export default function WeightNames() {
  return (
    <Stack spacing={1.5}>
      <WeightExample code="fontWeight: 'light'  →  300">
        <SampleText sx={{ fontWeight: 'light' }}>Ship version 2.0</SampleText>
      </WeightExample>
      <WeightExample code="fontWeight: 'regular'  →  400">
        <SampleText sx={{ fontWeight: 'regular' }}>Ship version 2.0</SampleText>
      </WeightExample>
      <WeightExample code="fontWeight: 'medium'  →  500">
        <SampleText sx={{ fontWeight: 'medium' }}>Ship version 2.0</SampleText>
      </WeightExample>
      <WeightExample code="fontWeight: 'bold'  →  700">
        <SampleText sx={{ fontWeight: 'bold' }}>Ship version 2.0</SampleText>
      </WeightExample>
    </Stack>
  );
}

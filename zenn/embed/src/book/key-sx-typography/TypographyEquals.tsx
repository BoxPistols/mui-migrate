// このデモはsxのキー（typography・font・fontWeight・fontSize・fontFamily）の説明なので、左の文字の指定だけはsxで書いている
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const ROBOTO = '"Roboto", "Helvetica", "Arial", sans-serif';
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

// CSSの側は値が長くなるので、幅に収まらないときは語の途中でも折り返す
const CssCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
});

// 左はsxにテーマの名前を書いた文字、右は既定のテーマでの結果をCSSで書いた文字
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

export default function TypographyEquals() {
  return (
    <Stack spacing={2}>
      <Comparison
        sxCode="typography: 'h6'"
        cssCode="font: 500 1.25rem/1.6 Roboto; letter-spacing: 0.0075em"
        left={<Box sx={{ typography: 'h6' }}>Write release notes</Box>}
        right={
          <div style={{ fontFamily: ROBOTO, fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.6, letterSpacing: '0.0075em' }}>
            Write release notes
          </div>
        }
      />
      <Comparison
        sxCode="font: 'h6'"
        cssCode="font: var(--mui-font-h6)"
        left={<Box sx={{ font: 'h6' }}>Write release notes</Box>}
        right={<div style={{ font: `500 1.25rem/1.6 ${ROBOTO}` }}>Write release notes</div>}
      />
      <Comparison
        sxCode="fontWeight: 'bold'"
        cssCode="font-weight: 700"
        left={<Box sx={{ typography: 'body1', fontWeight: 'bold' }}>Write release notes</Box>}
        right={<div style={{ fontFamily: ROBOTO, fontSize: '1rem', lineHeight: 1.5, fontWeight: 700 }}>Write release notes</div>}
      />
      <Comparison
        sxCode="fontSize: 'fontSize'"
        cssCode="font-size: 14px"
        left={<Box sx={{ fontFamily: 'default', fontSize: 'fontSize' }}>Write release notes</Box>}
        right={<div style={{ fontFamily: ROBOTO, fontSize: 14 }}>Write release notes</div>}
      />
    </Stack>
  );
}

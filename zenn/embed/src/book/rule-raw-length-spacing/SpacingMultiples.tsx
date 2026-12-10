// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 2つの書き方を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// 上の余白（mt）が見えるよう、外側に付ける枠
const Frame = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
}));

// 余白（p）の範囲が見えるよう、色を付けた箱。pとmtは見本ごとにsxで渡す
const SpacingBox = styled('div')(({ theme }) => ({
  backgroundColor: theme.vars.palette.primary.light,
}));

// 余白の内側にある中身
const Content = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 1),
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
}));

function TaskName() {
  return (
    <Content>
      <Typography variant="body2">Review the pull request</Typography>
    </Content>
  );
}

// 色の付いた部分がp、枠の上端との隙間がmt。p: '16px'とp: 2は同じ16px、mt: '13px'は丸めてmt: 1.5（12px）にしたので1px狭い
export default function SpacingMultiples() {
  return (
    <Columns>
      <Stack>
        <Caption variant="caption">{"Anti-pattern: p: '16px', mt: '13px'"}</Caption>
        <Frame>
          {/* 直す前の書き方。長さをpxの文字で直接書いている */}
          <SpacingBox sx={{ p: '16px', mt: '13px' }}>
            <TaskName />
          </SpacingBox>
        </Frame>
      </Stack>
      <Stack>
        <Caption variant="caption">Correct: p: 2, mt: 1.5</Caption>
        <Frame>
          {/* 正解例の書き方。テーマの間隔（既定は8px）の倍数で書く */}
          <SpacingBox sx={{ p: 2, mt: 1.5 }}>
            <TaskName />
          </SpacingBox>
        </Frame>
      </Stack>
    </Columns>
  );
}

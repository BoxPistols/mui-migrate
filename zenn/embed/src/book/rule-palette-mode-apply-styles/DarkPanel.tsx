// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 2つの書き方を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// data-theme="dark"を付けて、中をダークの変数で描く面
const DarkSurface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// この見本の外側のテーマはcssVariables: { colorSchemeSelector: 'data-theme' }（CSS変数のテーマ）。
// data-theme="dark"を付けた箱の中はダークの変数で描かれるが、JavaScriptから見えるpalette.modeは'light'のまま
export default function DarkPanel() {
  return (
    <Columns>
      <DarkSurface data-theme="dark">
        <Caption variant="caption">Dark / palette.mode branch</Caption>
        {/* 直す前の書き方。palette.modeが'light'のままなので'#ffffff'が当たり、ダークの白い文字が読めない */}
        <Paper sx={{ p: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }}>
          <Typography variant="body2">Review the pull request</Typography>
        </Paper>
      </DarkSurface>
      <DarkSurface data-theme="dark">
        <Caption variant="caption">Dark / theme.applyStyles</Caption>
        {/* 正解例の書き方 */}
        <Paper
          sx={[
            // 明るいときの見た目
            { p: 2, bgcolor: 'common.white' },
            // ダークのときだけ上書きする見た目
            (theme) => theme.applyStyles('dark', { bgcolor: '#1c2320' }),
          ]}
        >
          <Typography variant="body2">Review the pull request</Typography>
        </Paper>
      </DarkSurface>
    </Columns>
  );
}

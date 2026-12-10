import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

// この見本の外側のテーマはcssVariables: { colorSchemeSelector: 'data-theme' }（CSS変数のテーマ）。
// data-theme="dark"を付けた箱の中はダークの変数で描かれるが、JavaScriptから見えるpalette.modeは'light'のまま
export default function DarkPanel() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      <Box data-theme="dark" sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
          Dark / palette.mode branch
        </Typography>
        {/* palette.modeが'light'のままなので'#ffffff'が当たり、ダークの白い文字が読めない */}
        <Paper sx={{ p: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }}>
          <Typography variant="body2">Review the pull request</Typography>
        </Paper>
      </Box>
      <Box data-theme="dark" sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
          Dark / theme.applyStyles
        </Typography>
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
      </Box>
    </Box>
  );
}

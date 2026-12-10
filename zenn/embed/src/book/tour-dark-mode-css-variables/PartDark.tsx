import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// この見本の外側のテーマは cssVariables: { colorSchemeSelector: 'data-theme' }。
// 要素に data-theme="dark" を付けると、その中の部品はダークの変数で描かれる
// （'.mode-%s' にしているなら className="mode-dark" を付ける）
const PARTS = ['light', 'dark'] as const;

export default function PartDark() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {PARTS.map((scheme) => (
        <Stack
          key={scheme}
          data-theme={scheme}
          spacing={1.5}
          sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}
        >
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
            data-theme=&quot;{scheme}&quot;
          </Typography>
          <Typography variant="body1">Review the pull request</Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Button variant="contained">Add task</Button>
            <Chip label="In progress" color="primary" variant="outlined" />
          </Stack>
        </Stack>
      ))}
    </Box>
  );
}

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// 先に書いた箱ほど下に描かれるが、zIndexのテーマの名前で重なりの順を入れ替える
const LAYERS = [
  { name: 'drawer', value: 1200, top: 0, left: 0 },
  { name: 'appBar', value: 1100, top: 40, left: 40 },
  { name: 'fab', value: 1050, top: 80, left: 80 },
] as const;

export default function ZIndexOrder() {
  return (
    <Box sx={{ position: 'relative', height: 160, maxWidth: 320, isolation: 'isolate' }}>
      {LAYERS.map((layer, index) => (
        <Box
          key={layer.name}
          sx={{
            position: 'absolute',
            top: layer.top,
            left: layer.left,
            width: 200,
            height: 72,
            p: 1,
            border: 1,
            borderColor: 'divider',
            boxShadow: 2,
            borderRadius: 1,
            bgcolor: index === 0 ? 'primary.main' : 'background.paper',
            color: index === 0 ? 'primary.contrastText' : 'text.primary',
            zIndex: layer.name,
          }}
        >
          <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
            {`zIndex: '${layer.name}'`}
          </Typography>
          <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
            {`z-index: ${layer.value}`}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

import Box from '@mui/material/Box';
import { createTheme } from '@mui/material/styles';
import type { ZIndex } from '@mui/material/styles';

const plain = createTheme();
const KEYS: (keyof ZIndex)[] = ['mobileStepper', 'fab', 'speedDial', 'appBar', 'drawer', 'modal', 'snackbar', 'tooltip'];

export default function Layers() {
  return (
    // isolation: isolateで、この箱の外の要素と重なり順が混ざらないようにする
    <Box sx={{ position: 'relative', isolation: 'isolate', height: 8 * 30 + 24, maxWidth: 400 }}>
      {/* DOMの順を逆にしても、上に来るのはzIndexの大きいほう */}
      {[...KEYS].reverse().map((key) => {
        const index = KEYS.indexOf(key);
        return (
          <Box
            key={key}
            sx={{
              position: 'absolute',
              left: index * 18,
              top: index * 30,
              width: 200,
              height: 44,
              px: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: 1,
              borderColor: 'divider',
              borderRadius: 1,
              bgcolor: 'background.paper',
              color: 'text.primary',
              boxShadow: 2,
              fontSize: 13,
              zIndex: key,
            }}
          >
            <span>{key}</span>
            <Box component="code" sx={{ fontFamily: 'monospace' }}>
              {plain.zIndex[key]}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';

type Row = { label: string; keys: string; opacity: number };

export default function Opacities() {
  const theme = useTheme();
  const { hoverOpacity, selectedOpacity, focusOpacity, activatedOpacity } = theme.palette.action;
  // 部品はprimary.mainなどにこの濃さを掛ける。選択中は2つの濃さを足す
  const rows: Row[] = [
    { label: 'Hover', keys: 'hoverOpacity', opacity: hoverOpacity },
    { label: 'Selected', keys: 'selectedOpacity', opacity: selectedOpacity },
    { label: 'Selected + hover', keys: 'selectedOpacity + hoverOpacity', opacity: selectedOpacity + hoverOpacity },
    { label: 'Focus', keys: 'focusOpacity', opacity: focusOpacity },
    { label: 'Selected + focus', keys: 'selectedOpacity + focusOpacity', opacity: selectedOpacity + focusOpacity },
    { label: 'Activated', keys: 'activatedOpacity', opacity: activatedOpacity },
  ];
  const main = (theme.vars || theme).palette.primary.main;
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {rows.map((row) => (
        <Stack
          key={row.label}
          direction="row"
          spacing={2}
          useFlexGap
          sx={{ flexWrap: 'wrap', alignItems: 'center' }}
        >
          <Box
            sx={{
              flex: '0 0 160px',
              px: 2,
              py: 1.5,
              borderRadius: 1,
              color: 'primary.main',
              fontWeight: 500,
              backgroundColor: theme.alpha(main, row.opacity),
            }}
          >
            {row.label}
          </Box>
          <Box sx={{ fontSize: 13, minWidth: 0, overflowWrap: 'anywhere' }}>
            {row.keys} = {Number(row.opacity.toFixed(2))}
          </Box>
        </Stack>
      ))}
    </Stack>
  );
}

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontSize: 14 (default)', createTheme()],
  // 14を基準に、すべてのremの値が13/14倍になる
  ['fontSize: 13', createTheme({ typography: { fontSize: 13 } })],
  ['fontSize: 16', createTheme({ typography: { fontSize: 16 } })],
];

export default function FontSize() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            {/* fontSize: 13ではcaptionとoverlineが12pxを下回るので、subtitle2とbody2で書く */}
            <Typography variant="subtitle2" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography sx={{ mb: 1.5 }}>Review the release notes before Friday.</Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 1.5 }}>
              <Avatar>TL</Avatar>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" />
              {/* 値を入れるとラベルが0.75倍に縮み、fontSize: 13では12pxを下回る */}
              <TextField size="small" label="Task name" />
            </Stack>
            {/* remの値は桁が長いので、幅の狭い箱でも折り返す */}
            <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
              body1: {theme.typography.body1.fontSize} / pxToRem(16): {theme.typography.pxToRem(16)}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}

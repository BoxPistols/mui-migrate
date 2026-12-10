import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme, type CssVarsTheme } from '@mui/material/styles';

export default function ReadVars() {
  const theme = useTheme<CssVarsTheme>();
  const rows = [
    ['theme.vars.palette.primary.main', theme.vars.palette.primary.main],
    ["theme.getCssVar('palette-primary-main')", theme.getCssVar('palette-primary-main')],
    ["theme.getColorSchemeSelector('dark')", theme.getColorSchemeSelector('dark')],
    ['theme.spacing(2)', theme.spacing(2)],
    ['theme.vars.font.body2', theme.vars.font.body2],
  ];
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      <Stack spacing={1}>
        {rows.map(([label, value]) => (
          <Box key={label}>
            <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
              {label}
            </Typography>
            <Typography variant="body2" component="code" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
              {value}
            </Typography>
          </Box>
        ))}
      </Stack>
      {/* 文字にしたCSS変数は、そのままスタイルの値に書ける */}
      <Box
        sx={{
          p: theme.spacing(2),
          borderRadius: 1,
          bgcolor: theme.vars.palette.primary.main,
          color: theme.vars.palette.primary.contrastText,
          font: theme.vars.font.body2,
          [theme.getColorSchemeSelector('dark')]: {
            outline: `1px solid ${theme.vars.palette.primary.light}`,
          },
        }}
      >
        Styled with theme.vars
      </Box>
    </Stack>
  );
}

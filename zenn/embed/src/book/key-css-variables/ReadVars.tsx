// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled, useTheme, type CssVarsTheme } from '@mui/material/styles';

// テーマから読んだ値を、そのままの文字で見せる。
// 長いvar()の文字が見本の幅からはみ出さないように、語の途中でも折り返す
const VarValue = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
}));

// 文字にしたCSS変数は、そのままスタイルの値に書ける
const VarsSample = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.primary.main,
  color: theme.vars.palette.primary.contrastText,
  font: theme.vars.font.body2,
  [theme.getColorSchemeSelector('dark')]: {
    outline: `1px solid ${theme.vars.palette.primary.light}`,
  },
}));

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
            <Typography variant="caption" component="div" color="textSecondary">
              {label}
            </Typography>
            <VarValue>{value}</VarValue>
          </Box>
        ))}
      </Stack>
      <VarsSample>Styled with theme.vars</VarsSample>
    </Stack>
  );
}

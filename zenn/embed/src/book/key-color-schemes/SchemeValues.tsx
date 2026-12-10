import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme, type CssVarsTheme } from '@mui/material/styles';

const SCHEMES = ['light', 'dark'] as const;

export default function SchemeValues() {
  // CSSテーマ変数を有効にしたテーマ。colorSchemesの型はCssVarsThemeにある
  const theme = useTheme<CssVarsTheme>();
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Typography variant="body2">
        defaultColorScheme: <code>{theme.defaultColorScheme}</code>
      </Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {SCHEMES.map((scheme) => {
          const palette = theme.colorSchemes[scheme]?.palette;
          if (!palette) return null;
          return (
            // 見本の地と文字は、その配色の値をそのまま使う（読んでいる画面の配色に関係なく同じに見える）
            <Box
              key={scheme}
              sx={{
                flex: '1 1 200px',
                p: 2,
                borderRadius: 1,
                border: 1,
                borderColor: palette.divider,
                bgcolor: palette.background.default,
                color: palette.text.primary,
              }}
            >
              <Typography variant="subtitle2">colorSchemes.{scheme}</Typography>
              <Typography variant="body2">palette.mode: {palette.mode}</Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
                <Box sx={{ width: 24, height: 24, borderRadius: 0.5, bgcolor: palette.primary.main }} />
                <Typography variant="body2">primary.main {palette.primary.main}</Typography>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Stack>
  );
}

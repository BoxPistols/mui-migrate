// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled, useTheme, type CssVarsTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const SCHEMES = ['light', 'dark'] as const;

// primary.mainの色を見せる四角の1辺
const SWATCH_SIZE = 24;

// 配色ごとの値を見せる面。地・文字・枠の色は、その配色の値をCSS変数で受け取る。
// テーマの色（theme.vars）で書くと、読んでいる画面の配色に合わせて両方が同じ色になってしまう
const SchemeCard = styled('div')(({ theme }) => ({
  flex: '1 1 200px',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: '1px solid',
  borderColor: 'var(--scheme-divider)',
  backgroundColor: 'var(--scheme-background)',
  color: 'var(--scheme-text)',
}));

// 色の四角と値を横に並べる行。縦の中心をそろえる
const PrimaryRow = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  marginTop: theme.spacing(1),
}));

// 角は基準の値（shape.borderRadius）の半分。theme.varsの値はvar()の文字なので、calc()で半分にする
const PrimarySwatch = styled('div')(({ theme }) => ({
  width: SWATCH_SIZE,
  height: SWATCH_SIZE,
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 0.5)`,
  backgroundColor: 'var(--scheme-primary)',
}));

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
            <SchemeCard
              key={scheme}
              style={
                {
                  '--scheme-divider': palette.divider,
                  '--scheme-background': palette.background.default,
                  '--scheme-text': palette.text.primary,
                  '--scheme-primary': palette.primary.main,
                } as CSSProperties
              }
            >
              <Typography variant="subtitle2">colorSchemes.{scheme}</Typography>
              <Typography variant="body2">palette.mode: {palette.mode}</Typography>
              <PrimaryRow direction="row" spacing={1}>
                <PrimarySwatch />
                <Typography variant="body2">primary.main {palette.primary.main}</Typography>
              </PrimaryRow>
            </SchemeCard>
          );
        })}
      </Stack>
    </Stack>
  );
}

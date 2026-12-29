import { createTheme, unstable_enhanceDensity as enhanceDensity, type ThemeOptions } from '@mui/material/styles';
import { themeOptions } from '../../sandbox/src/theme';
// @ts-expect-error 型の宣言の無い.mjs（道具`mui-migrate modernize`のレシピ）
import { buildOptions, themeArgs } from '../../modern/recipes.mjs';

// 見本のテーマの色と文字の上に、MUIリセットの9つのレシピを全部重ねる。Figmaの写しもこのテーマの画面から取る。
// 業務画面は1画面に入る情報の量が大事なので、部品の高さは32px、角丸は4pxにそろえる
const base = { ...themeOptions, cssVariables: { colorSchemeSelector: 'data' } };
const args = themeArgs(base, buildOptions({ density: 'enhance', radius: 4 })) as [ThemeOptions, ThemeOptions];
const dense: ThemeOptions = {
  typography: { h5: { fontSize: '1.25rem', lineHeight: 1.4 }, h6: { fontSize: '0.9375rem', lineHeight: 1.5 } },
  components: {
    // iPhoneのSafariは16px未満の欄に触れると画面を拡大するので、指で操作する端末だけ16pxのまま
    MuiInputBase: { styleOverrides: { root: { fontSize: '0.875rem', '@media (pointer: coarse)': { fontSize: '1rem' } } } },
  },
};
export const theme = enhanceDensity(createTheme(...args, dense), { touchTarget: 32 });

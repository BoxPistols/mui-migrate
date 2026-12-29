import { createTheme } from '@mui/material/styles';
import { themeOptions } from '../../sandbox/src/theme';
// @ts-expect-error 型の宣言の無い.mjs（道具`mui-migrate modernize`のレシピ）
import { buildOptions } from '../../modern/recipes.mjs';

// 見本のテーマの値をそのまま使う。値を直すときは sandbox/src/theme.ts を直す。
// 既定ではOSの設定でしか配色が変わらないので、ツールバーから切り替えられるよう属性で選ぶ形にする
// 入力欄のラベルは、labelのレシピで枠の外の上に固定する。Figmaへ渡すHTMLもこのテーマで描く
export const theme = createTheme({ ...themeOptions, cssVariables: { colorSchemeSelector: 'data' } }, buildOptions({ recipes: ['label'] }));

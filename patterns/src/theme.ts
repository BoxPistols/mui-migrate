import { createTheme } from '@mui/material/styles';
import { themeOptions } from '../../sandbox/src/theme';

// 見本のテーマの値をそのまま使う。値を直すときは sandbox/src/theme.ts を直す。
// 既定ではOSの設定でしか配色が変わらないので、ツールバーから切り替えられるよう属性で選ぶ形にする
export const theme = createTheme({ ...themeOptions, cssVariables: { colorSchemeSelector: 'data' } });

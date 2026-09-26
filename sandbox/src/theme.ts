import { createTheme } from '@mui/material/styles';

// CSS 変数のテーマ。theme.vars.palette.* が使える
export const theme = createTheme({
  cssVariables: true,
  colorSchemes: { light: true, dark: true },
});

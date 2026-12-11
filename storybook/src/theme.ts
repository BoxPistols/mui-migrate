// デモを描くテーマ。配色（ライト／ダーク）はcolorSchemesとCSSテーマ変数で切り替える。
// 「リセット」は、modern/recipes.mjsのbuildOptions()（MUIの既定の見た目をフラットでコンパクトにする設定）を既定のテーマに重ねたもの
import { createTheme, type Theme } from "@mui/material/styles";
import { buildOptions, themeArgs } from "../../modern/recipes.mjs";
import type { ThemeName } from "./globals";

const base = {
  cssVariables: { colorSchemeSelector: "data" },
  colorSchemes: { light: true, dark: true },
} as const;

export const THEMES: Record<ThemeName, Theme> = {
  default: createTheme(base),
  // 動きの長さは1つめの引数に入れる（themeArgsの説明を参照）
  reset: createTheme(...(themeArgs(base, buildOptions()) as [typeof base, object])),
};

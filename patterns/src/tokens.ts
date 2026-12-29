// Storybookの「デザイントークン」とFigmaの変数・スタイルに出す項目。値はここに書かず、必ずテーマから読む
const groups: Record<string, string[]> = {
  ...Object.fromEntries(['primary', 'secondary', 'error', 'warning', 'info', 'success'].map((g) => [g, ['main', 'light', 'dark', 'contrastText']])),
  text: ['primary', 'secondary', 'disabled'], background: ['default', 'paper'], common: ['white', 'black'],
  action: ['active', 'hover', 'selected', 'disabled', 'disabledBackground', 'focus'],
};
export const colorNames = [...Object.entries(groups).flatMap(([g, ks]) => ks.map((k) => `${g}/${k}`)), 'divider'];
export const TYPES = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'button', 'caption', 'overline'] as const;
export const SPACING = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8];
export const SHADOWS = Array.from({ length: 24 }, (_, i) => i + 1);

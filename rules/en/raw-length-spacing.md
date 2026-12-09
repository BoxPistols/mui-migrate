---
id: raw-length-spacing
title: Write spacing as multiples of the theme spacing, not as '16px'
summary: Spacing in sx written as a number becomes a multiple of theme.spacing (8px by default), which keeps spacing consistent across the whole UI.
refs:
  - Spacing | https://mui.com/material-ui/customization/spacing/
  - The sx prop: Spacing | https://mui.com/system/getting-started/the-sx-prop/#spacing
---

## What goes wrong

When spacing is written as a string, such as `p: '13px'` or `mt: '20px'`, slightly different gaps accumulate from screen to screen. MUI sets the unit of spacing to 8px ("Material UI uses a recommended 8px scaling factor by default."), and numbers become multiples of it.

## How to fix

Write spacing in sx (`p`, `m`, `gap`, and so on) as numbers. Numbers are multiplied by 8, so `p: 2` is 16px and `mt: 1.5` is 12px (writing `p: 16` when you mean 16px gives 128px). For values that are not on the 4px grid (such as 13px), a person decides which neighboring 4px value to use (`1.5` = 12px or `2` = 16px). If unsure, pick the one that matches the surrounding spacing on the same screen. Because the appearance changes slightly, mui-migrate does not fix these automatically.

In styled, write `theme.spacing(2)`.

For values on the 4px grid (such as `'16px'`), write the px value of `theme.spacing(1)` (8 in the default MUI theme) in the project settings (`tokens.spacingUnit` in `.claude/mui-migrate/config.json`). The CLI `convert` command and ESLint `--fix` then replace them with numbers (`'16px'` becomes `2`). mui-migrate does not read the theme, so nothing is replaced unless this is set.

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
<Box sx={{ p: '16px', mt: '13px' }} />
```

## Correct example

```tsx
<Box sx={{ p: 2, mt: 1.5 }} />
```

## How to verify

Values that are multiples of 8 (16px → 2) do not change the appearance. When you round a value that is not, check the spacing on screen.

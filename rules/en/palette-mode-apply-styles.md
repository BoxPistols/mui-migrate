---
id: palette-mode-apply-styles
title: Write dark-mode styles with theme.applyStyles, not a palette.mode branch
summary: In a CSS-variables theme, a palette.mode branch does not take effect in dark mode, so rewrite it with theme.applyStyles('dark').
visible: Before the conversion, switching to dark mode still draws the light colors, so the background and text colors do not match and the text becomes unreadable. After the conversion, dark mode uses dark colors.
refs:
  - CSS theme variables: Applying dark styles | https://mui.com/material-ui/customization/css-theme-variables/usage/#applying-dark-styles
  - Dark mode: Styling in dark mode | https://mui.com/material-ui/customization/dark-mode/#styling-in-dark-mode
---

## What goes wrong

Choosing a color with the theme's `palette.mode`, as in `bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff')`, does not work correctly in a theme that uses CSS variables (`cssVariables: true`). In a CSS-variables theme, CSS handles the switch between light and dark, and the theme seen from JavaScript stays light. The MUI documentation also says "Do not use theme.palette.mode to switch between light and dark styles".

In the mui-migrate sample, the unconverted `StatusPanel` stayed a white panel in dark mode, and its text also turned white and could not be read.

## How to fix

Write the light value normally, and put the dark value separately in `theme.applyStyles('dark', { ... })`. In sx, use the array form. sx also accepts an array such as `[{ ... }, (theme) => ({ ... })]` and applies the entries in order, each on top of the previous one. Make only the part that uses the theme a function, and put it second in the array.

To find out whether your project uses a CSS-variables theme, check whether the code that creates the theme (`createTheme`) contains `cssVariables: true`. If the browser's developer tools show variables starting with `--mui-palette-` on the `<html>` element, it is a CSS-variables theme.

Styles applied with `theme.applyStyles` take precedence over styles written outside it (stated in the MUI documentation). To override them later, write the overriding styles with `theme.applyStyles` as well.

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
<Paper sx={{ p: 2, bgcolor: (t) => (t.palette.mode === 'dark' ? '#1c2320' : '#ffffff') }} />
```

## Correct example

```tsx
<Paper
  sx={[
    // Styles for light mode
    { p: 2, bgcolor: 'common.white' },
    // Styles that override only in dark mode
    (theme) => theme.applyStyles('dark', { bgcolor: '#1c2320' }),
  ]}
/>
```

In styled, spread `...theme.applyStyles('dark', { ... })` after the light styles.

```tsx
const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.vars.palette.common.white,
  ...theme.applyStyles('dark', { backgroundColor: '#1c2320' }),
}));
```

The dark `#1c2320` is still a hardcoded color. A person decides which theme color it maps to (see "Replace hardcoded colors with theme colors").

## How to verify

With `npm run compare` (see "Check that the appearance has not changed" in [Getting started](start.md) for the steps), a difference appears only in dark mode for the step that applies this fix. This is an intended difference caused by the fix, and the comparison UI shows it separately. Check on screen that the text is now readable in dark mode.

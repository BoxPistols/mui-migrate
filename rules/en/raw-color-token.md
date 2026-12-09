---
id: raw-color-token
title: Replace hardcoded colors with theme colors
summary: Hardcoded colors such as '#fff' do not change with dark mode or with theme changes, so write them with theme color names.
visible: Before the conversion, the hard-coded color is drawn as is in dark mode, so it does not match the surrounding surfaces and text. After the conversion, it is a theme color, and dark mode draws the dark value.
refs:
  - Palette: Default colors | https://mui.com/material-ui/customization/palette/#default-colors
  - Default theme viewer | https://mui.com/material-ui/customization/default-theme/
  - Dark mode | https://mui.com/material-ui/customization/dark-mode/
---

## What goes wrong

When a color is written directly, as in `color: '#333'` or `bgcolor: '#f5f7fa'`, it does not change when you switch to dark mode or change the theme colors. A typical breakage is that only the background turns dark in dark mode, and the hardcoded text color becomes unreadable.

## How to fix

Write the color with a theme color name. In sx, use a string such as `'text.secondary'`; in styled, use `theme.vars.palette.text.secondary`.

mui-migrate fixes only values whose replacement has been decided. mui-migrate does not read the theme, so the project settings (`tokens` in `.claude/mui-migrate/config.json`) say which color maps to which theme color. The CLI `convert` command and ESLint `--fix` both apply the mappings written there.

```json
{ "tokens": { "common": true, "colors": { "#1976d2": "primary.main" } } }
```

- `colors`: maps hardcoded colors to theme color names. A mapping is chosen by the color value alone, not by the property it is written on (`color`, `bgcolor` and so on). If the same value is used for both text and a surface (white text and a white surface, for example), leave it out. One of the two would get an unintended color in dark mode
- `common`: when `true`, replaces `'#fff'`, `'#ffffff'`, and `'white'` with `common.white`, and `'#000'` and similar with `common.black`. In the default MUI theme the values are equal, so the appearance does not change. In a project whose theme overrides `palette.common` the color would change, so this is off by default

Colors that are not in the settings (such as `#1c2320`) are not fixed automatically, because choosing the theme color they map to is a visual decision. They are reported as places for a person to decide. Picking the nearest color mechanically can produce an unintended color in either light or dark mode.

Choose the theme color by what the color is used for, not by how close the color values are. Common colors are listed below.

| Use | Name in sx | Example |
|---|---|---|
| Body text | `text.primary` | Paragraphs, table values |
| Secondary text | `text.secondary` | Descriptions, dates, labels |
| Text in a disabled state | `text.disabled` | Text of a disabled button |
| Page background | `background.default` | Background of the whole page |
| Surface of cards and panels | `background.paper` | Paper, Card, menus |
| Dividers | `divider` | Row underlines, borders |
| Surface on mouse hover | `action.hover` | Hover on list rows |
| Surface of the selected item | `action.selected` | Selected row |
| Main action color | `primary.main` | Main buttons, links |
| Failure, danger | `error.main`, `error.light` | Error text, delete |
| Success, completion | `success.main`, `success.light` | Completed mark |
| Caution | `warning.main` | Deadline approaching |

The list of names in the theme can be found under `palette` in the [Default theme viewer](https://mui.com/material-ui/customization/default-theme/).

For colors with no name matching their use (such as brand colors), do not force them onto a nearby name. Decide with whoever owns the design whether to add a named color to the theme's `palette`. Until that is decided, leave the hardcoded value and keep it in the list of places for a person to decide. When asking an AI, a request such as "List the hardcoded colors, and for each one give its use and candidate names from the table above. Do not replace anything." gathers the information needed for the decision.

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
<ListItem sx={{ '&:hover': { bgcolor: '#f5f7fa' } }} />
```

## Correct example

```tsx
// A person's decision: the use is the hover background, so the theme's action.hover was chosen
<ListItem sx={{ '&:hover': { bgcolor: 'action.hover' } }} />
```

## How to verify

Look at the screen in both light and dark mode. `npm run compare` (see "Check that the appearance has not changed" in [Getting started](start.md) for the steps) captures both light and dark.

---
id: theme-variants
title: Move styles that repeat across screens into theme variants
summary: When the same sx or styled appears many times across screens, put it in the theme's components instead of adding more components.
refs:
  - How to customize: Global theme overrides | https://mui.com/material-ui/customization/how-to-customize/#3-global-theme-overrides
  - Themed components: Theme style overrides | https://mui.com/material-ui/customization/theme-components/#theme-style-overrides
  - Themed components: Variants | https://mui.com/material-ui/customization/theme-components/#variants
---

## What goes wrong

If `<Chip sx={{ borderRadius: 1, fontWeight: 600 }} />` appears on 10 screens, changing the style means finding and editing 10 places. If one is missed, the same component looks different from screen to screen.

Turning it into a styled component (`MyChip`) does not solve this either: people using it now have to remember whether to use `Chip` or `MyChip`.

## How to fix

- For styles that should apply to every Chip, write them in the theme's `components.MuiChip.styleOverrides`. Callers simply write `<Chip>`
- For styles that should apply to only some Chips, register a named variant in the theme's `components.MuiChip.variants`, and select it with `<Chip variant="status">`

`styleOverrides` changes the appearance of every Chip in the project, including Chips that had no sx. Assume that Chips other than the ones you meant to fix will also change, and check the affected screens.

Because this change affects the appearance of the whole project, mui-migrate does not do it automatically. Use the audit results to find places where the same combination of values appears repeatedly, and let a person decide. As a guideline, use the theme when the same combination appears on two or more screens. If it repeats only within one screen, use a styled component.

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
// The same styles are repeated on screen A and screen B
<Chip label="Done" sx={{ borderRadius: 1, fontWeight: 600 }} />
<Chip label="On hold" sx={{ borderRadius: 1, fontWeight: 600 }} />
```

## Correct example

```tsx
// theme.ts
const theme = createTheme({
  components: {
    MuiChip: {
      // borderRadius: 1 in sx is 1 × theme.shape.borderRadius (4px by default). The theme takes a number in px, so it becomes 4
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// Callers use the default Chip as is
<Chip label="Done" />
```

To apply the style to only some Chips, register a named entry in `variants`. In TypeScript, also add a type declaration so that the new name can be passed to `variant`.

```tsx
// theme.ts
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

const theme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

// Callers select it with variant
<Chip variant="status" label="Done" />
```

## How to verify

After changing the theme, look at every screen that uses the component. Because the scope is wide, Storybook or visual comparison tests make this easier to check.

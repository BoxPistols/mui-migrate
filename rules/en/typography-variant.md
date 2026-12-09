---
id: typography-variant
title: Set text size with the Typography variant, not by overriding it in sx
summary: Move typography in sx to variant, and keep the original element (such as p) with component.
refs:
  - Typography: Changing the semantic element | https://mui.com/material-ui/react-typography/#changing-the-semantic-element
  - Typography | https://mui.com/material-ui/react-typography/
---

## What goes wrong

`<Typography sx={{ typography: 'h6' }}>` overrides Typography's default settings (`body1` for body text) with the `h6` settings through sx. The same thing can be written as `variant="h6"`. In the override form, a later reader cannot tell from the code whether the text is body text or a heading.

The same applies when the size is written directly, as in `sx={{ fontSize: 14 }}` or `fontSize: '13px'`. Sizes outside the theme's type scale (`h1` to `h6`, `body1`, `body2`, `caption`, and so on) multiply from screen to screen, and they do not follow changes to the text sizes in the theme.

## How to fix

Move `typography` in sx to `variant`. However, `variant="h6"` changes the rendered HTML element from `<p>` to `<h6>`. Changing the heading structure changes how screen readers read the page and the structure of the page, so mui-migrate adds `component="p"` to keep the original element.

If you want the text to be a heading, remove `component="p"`. That is a decision about document structure, not appearance, so a person makes it. Use the following as a guide.

- If the text is followed by a group of content that it names (a list, a form, a row of cards, and so on), make it a heading. Screen reader users move through a page by jumping from heading to heading
- Text inside buttons, numeric labels, notes, and other text not followed by such a group should not be a heading
- If unsure, keep `component="p"`. It looks the same, and changing it to a heading later does not change the appearance

mui-migrate does not automatically fix places where the size is written directly. A value written as a string with a unit, such as `fontSize: '13px'`, is reported as a hardcoded length, but a number such as `fontSize: 14` is not reported, so search for it. When you find one, replace it with the variant at the nearest step. In MUI's default theme, `body1` is 16px, `body2` is 14px, and `caption` is 12px (you can check these under `typography` in the [Default theme viewer](https://mui.com/material-ui/customization/default-theme/)). If a size that is not close to any step appears repeatedly, decide whether to add a step to the theme's `typography`.

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
<Typography sx={{ typography: 'h6', mb: 2 }}>Tasks</Typography>

// The size is written directly
<Typography sx={{ fontSize: 14 }}>Last updated: 3 minutes ago</Typography>
```

## Correct example

```tsx
// Looks like h6, but the element stays the original p
<Typography variant="h6" component="p" sx={{ mb: 2 }}>
  Tasks
</Typography>

// The hardcoded fontSize: 14 becomes body2, the 14px step
<Typography variant="body2">Last updated: 3 minutes ago</Typography>
```

## How to verify

Use `npm run compare` (see "Check that the appearance has not changed" in [Getting started](start.md) for the steps) to confirm the appearance is the same. You can confirm that the element is still `<p>` in the browser's developer tools.

---
id: theme-override
title: Fix the theme instead of overriding it by force
summary: Writing !important or doubling a class to beat the theme or a component style keeps that spot unchanged when the theme changes later. Put the look that has to win in the theme's styleOverrides or variants.
refs:
  - How to customize | https://mui.com/material-ui/customization/how-to-customize/
  - Themed components | https://mui.com/material-ui/customization/theme-components/
  - CSS Layers | https://mui.com/material-ui/customization/css-layers/
---

## What goes wrong

There are three ways a screen can beat the theme or a component style by force.

- `!important`: it wins over every other declaration
- Doubled classes: `&&` or `.MuiChip-root.MuiChip-root` repeats one class to raise specificity
- Reaching into another component's class: `& .MuiOutlinedInput-notchedOutline` names a part of an inner component from the outside and rewrites it

Each of them looks right when it is written. The trouble comes when the theme changes later.

- Change the Chip radius or color in the theme, and the screens with `!important` or doubled classes keep the old look
- Those spots do not show up when you read the theme file. You have to open the screens one by one to find them
- The next person tends to add a stronger declaration instead of finding out why theirs does not apply, and the declarations start to outbid each other

The third one, reaching into another component, is a pattern the official docs describe (writing `& .MuiSlider-thumb` in `sx` to change the thumb). It is fine for a single adjustment. Once the same declaration is written in two or more places, one visual rule is spread over the screens and drifts away from the theme.

One pattern is not an override by force: combining the component class with a state class, as in `&.Mui-selected` or `&.Mui-disabled`. The official docs say that state styles are applied with higher specificity, so you need to raise specificity to change them. This is the override MUI provides, and the check does not report it.

## How to fix

First find out what you are trying to beat. In the browser developer tools, look at the declarations applied to the element and where they come from.

When it is the theme (`styleOverrides` or `variants` under `components` in `createTheme`), fix the theme.

- To change every screen, change the value in the theme's `styleOverrides`
- To give some screens a different look, add it to the theme's `variants` as a look selected by props. The screen then only passes the props
- To change a part of a component (the outline of an input, for example), write it under that component's slot name (`styleOverrides.notchedOutline` of `MuiOutlinedInput`)

When it is a component's default style, a plain `sx` or `styled` wins without extra force. The official docs say `sx` has higher specificity than the theme. When it still does not apply, the other side is usually a state style (hover, disabled, selected), so combine the state class (`'&.Mui-disabled': { … }`).

When it is CSS outside MUI (Tailwind CSS utilities, or global CSS), settle it with the load order or cascade layers. The official docs say cascade layers let you override Material UI styles without `!important`.

Where raising the force is the only way, such as beating a value that a third-party library writes into the `style` attribute, keep it with a reason. Write `mui-migrate-allow: reason` on the same line or on a comment-only line right above it, and the check skips that spot. A marker without a reason has no effect.

mui-migrate treats them as follows.

| Pattern | Check on changed lines (the hook and `check`) | `audit` |
|---|---|---|
| `!important` | Blocks (`theme-override`) | Reports the count and the places |
| Doubled classes | Blocks (`theme-override`) | Reports the count and the places |
| Reaching into another component's class | Does not block | Reports the count only |
| Combining a state class (`&.Mui-disabled` and so on) | Does not block | Does not count |

Wrapping a MUI component with `styled` and rewriting its default look or states (`&.Mui-disabled` inside `styled(Button)`, for example) is not blocked either. A component made for one screen can stay as it is. When the same rewrite of the same component appears in two or more files, it is a candidate to move into the theme's `styleOverrides` or `variants`. `mui-migrate similar` lists the groups of identical declarations on the same element. How to move them is in [Move styles that repeat across screens into theme variants](theme-variants.md).

`!important` written inside a theme file is counted too. Inside the theme as well, try matching the selector specificity and cascade layers before reaching for `!important`. Declarations on your own component's classes (a class list defined in the same file) are not counted as reaching into another component.

For how this compares with the other patterns, see the "Decision table" in [Getting started](start.md).

## Anti-pattern

```tsx
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

// Beats the radius the theme decided by force. Changing the theme does not change this spot
const StatusChip = styled(Chip)({
  borderRadius: '4px !important',
  '&&': { height: 22 },
});

export default function TaskFilter() {
  return (
    <>
      <StatusChip label="In progress" />
      {/* Rewrites the outline color from the outside for every input */}
      <TextField
        placeholder="Assignee"
        slotProps={{ htmlInput: { 'aria-label': 'Assignee' } }}
        sx={{ '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
      />
      <TextField
        placeholder="Due date"
        slotProps={{ htmlInput: { 'aria-label': 'Due date' } }}
        sx={{ '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
      />
    </>
  );
}
```

## Correct example

```tsx
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { createTheme } from '@mui/material/styles';

// Write the visual rule once in the theme. No forced declaration is left on the screen
export const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: theme.shape.borderRadius,
          variants: [{ props: { size: 'small' }, style: { height: 22 } }],
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: ({ theme }) => ({
          borderColor: (theme.vars || theme).palette.divider,
        }),
      },
    },
  },
});

export default function TaskFilter() {
  return (
    <>
      <Chip size="small" label="In progress" />
      <TextField placeholder="Assignee" slotProps={{ htmlInput: { 'aria-label': 'Assignee' } }} />
      <TextField placeholder="Due date" slotProps={{ htmlInput: { 'aria-label': 'Due date' } }} />
    </>
  );
}
```

## How to verify

- See how many spots exist and where: the "Styles that override the theme by force" line of `npx mui-migrate audit src` and the table below it
- Nothing is left in the changed lines: `npx mui-migrate check` does not report `theme-override`
- Every spot you kept has a reason: read the lines from `grep -rn "mui-migrate-allow" src` and see whether the reason still holds
- The theme applies: change a theme value (the radius, for example) for a moment and see the fixed screen change with it
- The same rewrite is not spread around: the groups from `npx mui-migrate similar src` no longer contain the same declaration on the same component

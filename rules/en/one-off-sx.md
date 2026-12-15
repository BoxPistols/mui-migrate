---
id: one-off-sx
title: Keep one-off adjustments in sx
summary: For styles used only once, MUI recommends writing them with sx instead of creating a styled component.
refs:
  - How to customize: The sx prop | https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop
  - How to customize: Reusable component | https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component
---

## What goes wrong

If every sx is replaced with styled, you end up with many components that are used only once. Components with names like `TaskListTypography3` pile up at the end of the file, and to see which component styles which part of the screen, you have to scroll up and down.

The MUI documentation recommends sx for adjusting a single element ("The sx prop is the best option for adding style overrides to a single instance of a component in most cases."). styled is for styles used in more than one place.

## How to fix

Keep one-off adjustments in sx. Then write the values inside sx with theme values (palette names for colors, numbers for spacing). The mui-migrate `convert` command does not turn sx outside loops into styled.

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
// A component created for a heading that is used only once
const TaskListTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

<TaskListTitle variant="h6">Tasks</TaskListTitle>
```

## Correct example

```tsx
<Typography variant="h6" sx={{ mb: 2 }}>
  Tasks
</Typography>
```

## How to verify

After running `convert`, check in the diff that no new styled components were created for elements outside loops.

With `convert --all`, sx outside loops is moved to styled as well. In that case, look in the diff for components that are used in only one place, and decide whether to put them back into sx. `mui-migrate similar` shows whether the same look exists in two or more files.

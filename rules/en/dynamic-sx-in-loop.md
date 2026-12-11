---
id: dynamic-sx-in-loop
title: Pass styles that depend on loop variables through props or CSS variables
summary: When sx refers to a loop variable (the row's data), mui-migrate does not convert it by default; a person decides whether to pass the value through props, variants, or CSS variables. With `--props`, it moves the patterns that have a fixed shape automatically.
refs:
  - The sx prop: Dynamic values | https://mui.com/system/getting-started/the-sx-prop/#dynamic-values
  - How to customize: Dynamic overrides | https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides
  - Themed components: Variants | https://mui.com/material-ui/customization/theme-components/#variants
---

## What goes wrong

When sx refers to the row's data (the loop variable `t`), as in `sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }}`, the style depends on a value that lives outside the styled component. A styled component is defined once at the top level of the file, so it cannot see the loop variable.

For this reason, mui-migrate does not convert this pattern by default and reports it as a place left unconverted. Adding `--props` to `mui-migrate convert` moves the patterns under "How to fix" that have a fixed shape automatically.

## How to fix

Choose how to pass the value based on its kind.

- For a state with a few fixed values (progress is "late", "on track", and so on), pass the state through props and switch the style with `variants` in styled. The state gets a name, and the condition disappears from the JSX
- For continuous values such as a width or a ratio, pass them through a CSS variable. The MUI documentation recommends this method because it does not create a style for each value ("This approach avoids inserting unnecessary style tags into the DOM")
- If it is used in only one place and there are few rows, you may keep it in sx. The speed difference is small (see the Q&A entry "Does styled make it faster?"), and forcing it into a component makes the code harder to read. As a guideline, this applies up to about 100 rows visible on screen at once. In mui-migrate's measurements, re-rendering 100 rows showed less than 1ms of difference between sx and styled

With `--props` (or `dynamicProps: true` in the config), mui-migrate moves the following two patterns automatically. Both resolve the value the same way sx does before moving it, so the look does not change.

- Values switched by a condition (a ternary, or `condition && { ... }` inside an array) move to a boolean prop and `variants`. The prop name comes from the condition (`task.done` becomes `done`, `task.status === 'late'` becomes `late`, `t.progress < 20` becomes `progressBelow20`). The name is derived mechanically, so rename it to match its role
- Values known to be strings (such as a width written as the template string `${t.progress}%`) move to a CSS variable passed through `style`

The following are not moved even with `--props`; mui-migrate reports the reason.

- Values that may be numbers (`mt: task.depth` or `color: task.color`). sx resolves spacing numbers and palette names through the theme, and the resolved result cannot become a CSS variable
- A condition inside another condition, and a condition inside per-breakpoint values
- Elements that already have `style`, and elements that set `component` in TypeScript

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
{tasks.map((t) => (
  <Chip label={`${t.progress}%`} sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }} />
))}
```

## Correct example

The correct example uses the following:

- `theme.vars.palette.…`: refers to colors in a CSS-variables theme. It follows the switch between light and dark (see the Q&A entry "Should I use theme.vars or theme.palette?")
- `shouldForwardProp`: keeps props added only for styling, such as `late`, from being passed to the underlying component (Chip) or to the HTML. If they are passed, React warns that a non-boolean attribute received `true`
- `variants`: switches the style by prop value. The `style` is applied on top only when the condition matches
- `as React.CSSProperties`: the TypeScript type of `style` does not know custom CSS variable names such as `--progress`, so this cast makes the types match

```tsx
// Give the state a name and switch the style with variants
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: theme.vars.palette.error.light } }],
}));

{tasks.map((t) => (
  <ProgressChip key={t.id} label={`${t.progress}%`} late={t.progress < 20} />
))}
```

Pass continuous values through a CSS variable.

```tsx
const Bar = styled('div')({ width: 'var(--progress)' });

<Bar style={{ '--progress': `${t.progress}%` } as React.CSSProperties} />
```

## How to verify

Confirm that the style for each state has not changed, using `npm run compare` (see "Check that the appearance has not changed" in [Getting started](start.md) for the steps) or by looking at the screen. Data that includes the boundary values (19 and 20 in this example) gives the most reliable check.

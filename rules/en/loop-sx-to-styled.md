---
id: loop-sx-to-styled
title: Turn sx inside a loop into a named styled component
summary: Elements rendered once per item by .map() are a reused style, so give them a name with styled.
refs:
  - How to customize: Reusable component | https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component
  - styled() | https://mui.com/system/styled/
  - MUI System: Performance tradeoffs | https://mui.com/system/getting-started/usage/#performance-tradeoffs
---

## What goes wrong

An element inside `.map()` repeats the same style once per item. In MUI's guidance this is a reused style, which is the case for creating a component with styled.

If it stays in sx, the style of the list row is buried in the JSX, and the row's structure (what it contains) and its style (padding, borders) are mixed in the same place. When you want to use the row on another screen, you end up copying the sx.

On speed, the table in MUI's "Performance tradeoffs" documentation lists `Box` with `sx` as slower than a `styled` component. However, in mui-migrate's measurements (see the Q&A entry "Does styled make it faster?"), the size of the difference depends on the kind of element. Do not rely on speed alone; the main purpose is to give a name to a reused style.

## How to fix

Move the sx of the element inside the loop into a styled component. Values are written differently in styled (`py: 1.5` becomes `theme.spacing(1.5)` for `paddingTop` and `paddingBottom`), so the mui-migrate `convert` command rewrites them while preserving their meaning. Component names are generated mechanically, so rename them to describe their role (for example, `TaskRow`).

### Another option: one sx on the parent with child selectors

MUI's "Performance tradeoffs" documentation suggests, as a workaround when there are very many rows and speed becomes a problem, placing a single sx on the parent and styling each row through child selectors (the original wording is "use a CSS child selector to have a single "style injection" point"). Each row becomes a plain `div` instead of a `Box`. Styles are generated in one place instead of once per item. In mui-migrate's measurements, re-rendering 3,000 rows took about half the time of a `Box` with `sx` per row, and was also faster than styled components (see "Performance" in the comparison UI).

However, with this approach the row style has no name, and it is connected through `className` strings, so a typo in a class name is not caught by type checking. mui-migrate does not rewrite code into this form automatically. Choose it when there are thousands of rows and measurement shows that rendering is slow.

```tsx
<Box
  sx={{
    '& .row': { display: 'flex', py: 1.5, borderBottom: 1, borderColor: 'divider' },
    '& .row-name': { flex: 1 },
  }}
>
  {tasks.map((task) => (
    <div key={task.id} className="row">
      <div className="row-name">{task.name}</div>
    </div>
  ))}
</Box>
```

For how this compares with the other methods (sx, styled, the theme, props/CSS variables), see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
{tasks.map((task) => (
  <ListItem
    key={task.id}
    sx={{ py: 1.5, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
  >
    {task.name}
  </ListItem>
))}
```

## Correct example

```tsx
const TaskRow = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
  '&:hover': { backgroundColor: theme.vars.palette.action.hover },
}));

{tasks.map((task) => (
  <TaskRow key={task.id}>{task.name}</TaskRow>
))}
```

## How to verify

Use `npm run compare` (see "Check that the appearance has not changed" in [Getting started](start.md) for the steps) to confirm that the appearance before and after the conversion is identical pixel for pixel. Capture the hover state as well and compare it.

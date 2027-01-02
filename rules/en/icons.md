---
id: icons
title: Pick icons from Material Icons, and build only the missing ones with createSvgIcon
summary: In a MUI screen, import Material Icons by path and keep one icon theme. Build only the icons the set lacks, in the same style, and let them inherit the text color instead of writing a color value.
refs:
  - Icons | https://mui.com/material-ui/icons/
  - Material Icons | https://mui.com/material-ui/material-icons/
  - SvgIcon API | https://mui.com/material-ui/api/svg-icon/
  - Minimizing bundle size | https://mui.com/material-ui/guides/minimizing-bundle-size/
---

## What goes wrong

Mixing another icon set (lucide-react, for example) into a MUI screen causes these mismatches:

- Different construction: Material Icons are filled shapes on a 24px grid, while lucide draws with strokes. Side by side, the weight and padding do not match
- The theme does not reach them: icons from another set do not accept `color="primary"` or `fontSize="small"`, and the sizes MUI sets inside its components (20px for a Button `startIcon`) do not apply
- Two ways to choose: the project gains a dependency, and every new icon starts with deciding which set to use

A hand-made icon with a written color (`fill="#1976d2"`) keeps that color in dark mode and does not follow theme changes.

## How to fix

Import from `@mui/icons-material` by path, as the default export, and end the name with `Icon` (`import DeleteIcon from '@mui/icons-material/Delete'`). The official guide says that named imports such as `import { Delete } from '@mui/icons-material'` slow down dev server startup and rebuilds.

Keep one icon theme. Choose one of Filled (default), Outlined, Rounded, TwoTone and Sharp for the project and import every icon in it (`@mui/icons-material/DeleteOutlined` for Outlined). Mixed themes do not match in stroke weight or corner shape.

Choose icons in this order:

1. Search the Material Icons list (https://mui.com/material-ui/material-icons/)
2. If it is not there, check whether another icon carries the same meaning (`CheckCircle` or `TaskAlt` for "done")
3. If that fails too, build it with `createSvgIcon`

Do not mix in another set. The official page shows how to copy a `path` from the Material-style community set (MDI, https://pictogrammers.com/library/mdi/) and wrap it with `createSvgIcon`. That way the style stays consistent.

Rules for hand-made icons:

- Build them with `createSvgIcon` from `@mui/material/utils`. Callers can use `color`, `fontSize` and `titleAccess`, the same as Material Icons
- End the variable name with `Icon`, but not the display name in the second argument (`createSvgIcon(<path … />, 'TaskStack')`)
- Use the 24×24 grid (`viewBox="0 0 24 24"`, the default), keep 2px of padding, and draw inside the 20×20 area, as Material Icons do
- Draw filled shapes and write no `fill` or `stroke` color on the `path`. SvgIcon applies `fill: currentColor`, so the icon takes the parent text color
- Match the chosen theme: hollow shapes for Outlined, rounded corners for Rounded

Pass color and size by name, not by value:

- Without `color`, the icon inherits the parent text color, so it follows the switch between light and dark
- For theme colors, pass a name such as `color="primary"` or `color="action"`. Do not write a color value in `htmlColor` or `sx`
- For size, choose `fontSize="small"` (20px), `"medium"` (24px, default), `"large"` (35px) or `"inherit"` (the surrounding text size)
- To change the project default, set `components.MuiSvgIcon.defaultProps` in the theme. It applies to Material Icons and hand-made icons alike

For screen readers, decorative icons need nothing (they get `aria-hidden`). Give a meaningful icon `titleAccess`, and give an icon-only `IconButton` an `aria-label`.

For how this fits with the other choices, see the decision table in [Getting started](start.md).

## Anti-pattern

```tsx
// Another set is mixed in, and Material Icons come from the barrel
import { Check, X } from 'lucide-react';
import { Delete, Add } from '@mui/icons-material';

// A hand-made icon with a written color. It stays blue in dark mode
const TaskStackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <path fill="#1976d2" d="M4 4h12v12H4z" />
  </svg>
);
```

## Correct example

```tsx
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { createSvgIcon } from '@mui/material/utils';
// This project uses the Outlined theme
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

// Build only what the set lacks. Draw inside 20×20, hollow for Outlined, no color
const TaskStackIcon = createSvgIcon(
  <path d="M2 2h16v16H2zm2 2v12h12V4zM20 6h2v16H6v-2h14z" />,
  'TaskStack',
);

export default function TaskToolbar() {
  return (
    <>
      <Button startIcon={<AddOutlinedIcon />}>Add task</Button>
      <IconButton aria-label="Delete task">
        <DeleteOutlinedIcon />
      </IconButton>
      <TaskStackIcon color="action" titleAccess="Grouped tasks" />
    </>
  );
}
```

## How to verify

- No barrel imports and no other sets: `grep -rnE "from ['\"](@mui/icons-material|lucide-react|react-icons[^'\"]*)['\"]" src` prints nothing
- One icon theme: in `grep -rhoE "@mui/icons-material/[A-Za-z0-9]+" src | sort -u`, the suffixes (`Outlined` and so on) are all the same
- The icon names exist: `tsc` passes. A missing name fails as a module that cannot be found
- No color values in hand-made icons: there is no `fill="#` or `stroke="#`. Switch the screen to dark and check that the icon changes with the surrounding text

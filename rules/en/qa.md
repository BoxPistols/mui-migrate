---
id: qa
title: Frequently asked questions
summary: Answers to common questions about choosing between sx and styled and about how mui-migrate behaves.
---

## Does styled make it faster?

It depends on the kind of element. Within what mui-migrate measured, the results were as follows.

- Comparing rows of `Box` with `sx` against rows of `styled('div')`, styled was faster. This is the same direction as the table in MUI's "Performance tradeoffs" documentation, but the difference was smaller than the table suggests
- The workaround the documentation suggests, "write a single `sx` on the parent with child selectors and make each row a plain `div`", was the fastest of all the approaches measured. Re-rendering 3,000 rows took about half the time of a `Box` with `sx` per row
- For rows made of MUI components such as `ListItem` or `Typography`, the difference in the time of the first render was about the same as the variation between runs. The time spent rendering the components themselves is larger. Re-rendering the rows, however, took longer with styled in all three runs (6–8% with 3,000 rows)
- The sample `TaskList` showed the same pattern. The first render took the same time before and after the conversion, and re-rendering took about 3% longer after the conversion in all three runs

For this reason, mui-migrate does not use speed as its main reason. It turns sx inside loops into styled to give reused styles a name, so that the row's structure and its style can be read separately. The numbers are shown under "Performance" in the comparison UI. Results may differ on devices other than the one used for measurement.

Reference: [MUI System: Performance tradeoffs](https://mui.com/system/getting-started/usage/#performance-tradeoffs)

## Wouldn't it be more consistent to use styled everywhere?

It would be more uniform, but harder to read. If even styles used only once become components, their definitions pile up at the end of the file, and every time you read the JSX you have to jump to where they are defined. The MUI documentation also recommends sx for adjusting a single element.

This is why mui-migrate, by default, turns only sx inside loops into styled. To turn everything into styled, add `--all`.

Reference: [How to customize: The sx prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)

## What is the difference between sx and style (the plain style attribute)?

`style` is a browser feature and cannot use theme values (`text.secondary`, `spacing`), hover, or per-breakpoint values (`{ xs: 1, md: 2 }`). `sx` is an MUI feature and supports all of these.

Use `sx` or styled for styling, and use `style` only to pass per-row numbers through CSS variables (see "Pass styles that depend on loop variables through props or CSS variables").

Reference: [The sx prop](https://mui.com/system/getting-started/the-sx-prop/)

## My palette.mode branch seems to work in dark mode

It works as long as the theme does not have `cssVariables: true`. Once that is set, CSS handles the switch between light and dark, and the theme seen from JavaScript stays light, so the branch always picks the light side.

`theme.applyStyles('dark', …)` works correctly with either kind of theme. Write it with `applyStyles` from the start so that it does not break if `cssVariables` is enabled later.

Reference: [CSS theme variables: Applying dark styles](https://mui.com/material-ui/customization/css-theme-variables/usage/#applying-dark-styles)

## Should I use theme.vars or theme.palette?

If the theme has `cssVariables: true`, use `theme.vars.palette.*`; otherwise use `theme.palette.*`. `theme.vars` returns colors as CSS variables (`var(--mui-palette-text-secondary)`), so they follow the switch between light and dark.

The CLI `convert` command and ESLint `--fix` write `(theme.vars || theme).palette.*` by default, so the result works without knowing which kind of theme the project has. A CSS variables theme uses `theme.vars`; any other theme uses `theme`. This is the form MUI's own components use, and it does not need the type setup below. To write `theme.vars.palette.*` instead, set `useVars` to `true` in the settings (`--vars` on the CLI); to write `theme.palette.*`, set it to `false` (`--no-vars` on the CLI).

Using `theme.vars` in TypeScript gives a type error saying that `theme.vars` may be undefined. This is because the `theme.vars` types are not enabled by default in MUI. Add the following line to any one file in the project (one included by tsconfig.json).

```tsx
import type {} from '@mui/material/themeCssVarsAugmentation';
```

Reference: [CSS theme variables: Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)

## The components created by the conversion have names like `TaskListTypography`

Names are generated mechanically from the file name and the element name. Rename them to describe their role (`TaskRow`, `TaskName`). Using your editor's rename feature updates the places that use them as well.

## Why are hardcoded colors not fixed automatically?

Because choosing which theme color `#1c2320` maps to is a visual decision. Picking the nearest color mechanically can give a color that is right in light mode but unintended in dark mode. mui-migrate fixes only the colors that the project settings (`tokens`) map to a theme color, and reports the rest as places for a person to decide. The guide on replacing hardcoded colors with theme colors shows how to write the settings.

Reference: [Palette: Default colors](https://mui.com/material-ui/customization/palette/#default-colors)

## Doesn't variant="h6" turn the text into a heading?

It does. By default, Typography with `variant="h6"` renders an `<h6>` element. So mui-migrate also adds `component="p"` to keep the original `<p>`. If you want a heading, remove `component="p"`.

Reference: [Typography: Changing the semantic element](https://mui.com/material-ui/react-typography/#changing-the-semantic-element)

## How do I check that the appearance has not changed?

Run `npm run compare` in the `visual-test` folder (see "Check that the appearance has not changed" in [Getting started](start.md) for the steps). For each conversion step, it captures light and dark mode, widths of 375px and 1280px, and before and after hover, and compares each capture pixel by pixel with the previous step. Places where a fix changed the appearance (for example, text that was unreadable in dark mode becoming readable) are shown separately as intended differences.

However, the comparison only shows that nothing changed. A layout that was already broken before the conversion will not be found by comparing. Look at both light and dark mode on screen at least once.

## Should I convert all existing code at once?

No. Convert one file at a time, each in its own commit. If you mix it into the same commit as functional changes, reviewers cannot tell which change is which. The plugin's `touched` mode suggests fixing the old sx in files you worked on, in a separate commit after the work.

## How should I phrase requests to an AI?

With this plugin installed, the `mui-styling` skill is loaded when the AI writes MUI screens, and the AI follows the rules described here. On every edit, a hook checks the changed lines and has the AI fix any violations. You do not need to write "follow the MUI rules" in your request.

To learn the reasoning behind code the AI wrote, ask "Explain the reason for this change, citing the guide pages", and it explains with the relevant guide and the official MUI page.

## How do I check whether my project uses cssVariables: true?

Find the code that creates the theme and check whether `cssVariables` is `true`, as in `createTheme({ cssVariables: true, ... })`. Another way is to open the app in a browser and look at the styles of the `<html>` element in the developer tools. If you see variables starting with `--mui-`, such as `--mui-palette-primary-main`, it is a CSS-variables theme.

In a CSS-variables theme, `palette.mode` branches do not take effect in dark mode, so use `theme.applyStyles` (see "Write dark-mode styles with theme.applyStyles, not a palette.mode branch"). `theme.applyStyles` also works in themes without CSS variables, so you can write it the same way.

Reference: [CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/overview/)

## How should I ask an AI when the plugin is not installed?

Include an instruction to read the guide files in your request. An example you can paste as is appears under "Asking an AI" in [Getting started](start.md). There are three points: have the AI read the decision table in `rules/start.md` and the relevant guide before fixing anything; have it list, rather than change, places that cannot be decided automatically (such as which color to map to); and have it note, for each change, the relevant guide and the official MUI URL.

## Why does a number for borderRadius in sx scale differently from spacing?

In sx, numbers are multiplied by a different theme value depending on the property. Spacing (`p`, `m`, `gap`) is multiplied by the theme's `spacing` (8px by default), and corner radius (`borderRadius`) by the theme's `shape.borderRadius` (4px by default). So `p: 1` is 8px and `borderRadius: 1` is 4px. `borderRadius: 2` is 8px, the same as `p: 1` for spacing.

styled and the theme's `styleOverrides` do not multiply, so write the number in px. When moving from sx to styled, copying `borderRadius: 1` unchanged gives 1px. The mui-migrate `convert` command applies the multiplication when rewriting.

Reference: [The sx prop: Borders](https://mui.com/system/getting-started/the-sx-prop/#borders)

## Which versions of MUI are supported?

MUI v6 and later is assumed. `theme.applyStyles`, which the converted code uses, appears in the documentation from v6 onward and is not in the v5 documentation. The samples have been checked with v9.6. In v9, `item` and `xs` on `Grid` were removed in favor of the form `size={{ xs: 6, md: 3 }}`. mui-migrate does not rewrite Grid.

In MUI v5 projects, you can still use the conversion of sx inside loops to styled and the check for hardcoded values. However, places where the converted code uses `theme.applyStyles` or `theme.vars` may not work in v5. Adding `--no-vars` to `convert` makes it write `theme.palette` instead of `theme.vars.palette`. When using it with v5, check the screens after the conversion, and keep it in a separate commit from upgrading MUI.

Reference: [Upgrade to Grid v2: Remove legacy props](https://mui.com/material-ui/migration/upgrade-to-grid-v2/#2-remove-legacy-props)

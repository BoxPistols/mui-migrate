---
id: start
title: Getting started: using mui-migrate, and choosing between sx, styled, and the theme
summary: One page covering what mui-migrate does, how to install and run it, how to read its output, and how to ask an AI to use it. The table for choosing a styling method is also here.
refs:
  - How to customize | https://mui.com/material-ui/customization/how-to-customize/
  - The sx prop | https://mui.com/system/getting-started/the-sx-prop/
  - styled() | https://mui.com/system/styled/
  - Themed components | https://mui.com/material-ui/customization/theme-components/
---

## What mui-migrate does

MUI components have three places to write styles.

- `sx`: styles written directly on a component (`<Box sx={{ p: 2 }}>`). Suited to one-off adjustments
- `styled`: a way to create a component that gives a name to a style (`const TaskRow = styled(ListItem)(...)`). Suited to styles used many times
- The theme: settings that define colors, spacing, and component styles for the whole app in one place (`createTheme({ ... })`). Suited to styles that should be the same across screens

mui-migrate finds styles written in `sx` that are in the wrong place (`sx` inside loops, hardcoded colors and lengths, and so on) and rewrites them without changing the appearance. It rewrites them using the same rules MUI uses to interpret `sx` values (`p: 2` is 16px, not 2px).

The tool can be used in four forms.

- Claude Code plugin: right after the AI writes code, it checks only the changed lines and has the AI fix them. If you ask "why was this changed?", it answers by citing the guides on this site
- CLI (commands): `audit` lists the issues, and `convert` shows the rewrite as a diff. It works without the plugin
- ESLint rules: report issues in the editor and in CI, and fix them with `eslint --fix`. They also cover code written without AI
- Comparison UI: converts the bundled samples (three files in `sandbox/src/components`) one place at a time and shows the appearance before and after side by side. The guides and the performance measurements can also be read there

## Decision table

Choose a styling method by where and how many times the same style is used. Each guide explains one row of this table in detail.

| Situation | Method | Example | Guide |
|---|---|---|---|
| One-off adjustment | Keep `sx` | Add space below one heading | [Keep one-off adjustments in sx](one-off-sx.md) |
| Element rendered once per item by `.map()` | Named `styled` component | Each row of a task list | [Turn sx inside a loop into a named styled component](loop-sx-to-styled.md) |
| Style depends on the row's data | props and variants for states, CSS variables for continuous values | A Chip whose color depends on progress, a bar whose width depends on a ratio | [Pass styles that depend on loop variables through props or CSS variables](dynamic-sx-in-loop.md) |
| Same style on several screens | Theme `styleOverrides` or `variants` | A Chip with the same corner radius on every screen | [Move styles that repeat across screens into theme variants](theme-variants.md) |
| You want to beat the theme or a component style | Fix the theme `styleOverrides` or `variants`. No `!important`, no doubled classes | Changing the Chip radius the theme decided on some screens | [Fix the theme instead of overriding it by force](theme-override.md) |
| Text size | Typography `variant` prop | Heading size | [Set text size with the Typography variant, not by overriding it in sx](typography-variant.md) |
| Color and spacing values | Theme values (color names, spacing numbers) | `'text.primary'` instead of `'#333'` | [Hardcoded colors](raw-color-token.md), [spacing](raw-length-spacing.md) |
| Changes only in dark mode | `theme.applyStyles('dark', ...)` | Darken the background in dark mode | [Write dark-mode styles with theme.applyStyles](palette-mode-apply-styles.md) |
| Icons | Material Icons imported by path, and `createSvgIcon` only for missing ones | A delete button icon, a custom icon the set lacks | [Pick icons from Material Icons, and build only the missing ones with createSvgIcon](icons.md) |

When in doubt, use these defaults.

- As a guideline, use `styled` when the same style appears twice or more within one file, and the theme when it appears on two or more screens
- If neither clearly applies, keep `sx`. You can move from `sx` to `styled` or the theme later, but creating components too early leaves unused names behind

## Installing

mui-migrate is not published on the npm registry. Install it from the GitHub repository and its Releases.

To install it as a Claude Code plugin, run these two lines inside Claude Code.

```
/plugin marketplace add BoxPistols/mui-migrate@plugin
/plugin install mui-migrate@mui-migrate
```

Next, add the few lines in the repository's `docs/CLAUDE.md.append` to your project's `CLAUDE.md`. The AI will then read the rules before writing styles.

You can try the CLI without installing it. Run this in the top-level folder of your project to get the list. No files change.

```bash
npx github:BoxPistols/mui-migrate audit src
```

To keep using it, add the Release file to your project. This installs the CLI and the ESLint plugin together.

```bash
npm i -D https://github.com/BoxPistols/mui-migrate/releases/download/v0.4.2/mui-migrate-0.4.2.tgz
```

The CLI reads code with the `typescript` (5 or 6) installed in the target project. If there is none, or its version is not supported, it uses the bundled `typescript`.

Run `init` once in the top-level folder of your project. It creates the settings file (`.claude/mui-migrate/config.json`) and prints the lines to add for ESLint and a pre-commit check, ready to paste.

```bash
npx mui-migrate init
```

Add the two printed lines to `eslint.config.js`. ESLint then reports the issues, and `eslint --fix` (or your editor's fix-on-save) fixes them. Only changes that keep the same look are made. `sx` inside a loop becomes a `styled` component, and colors and spacing that the `tokens` setting maps become theme values. Places a person has to decide, such as `sx` that references a loop variable, are reported and left alone.

## Running

Run the commands from the top-level folder of your project (where `package.json` is).

First, list the issues. No files are changed.

```bash
npx mui-migrate audit src
```

Pick one file marked `HIGH` in the list and look at the diff of the rewrite. This does not change any files either.

```bash
npx mui-migrate convert src/components/TaskList.tsx
```

If the diff looks fine, add `--write` to rewrite the file. After rewriting one file, check its appearance on screen, commit, and then move on to the next file. Do not mix it into the same commit as functional changes.

```bash
npx mui-migrate convert src/components/TaskList.tsx --write
```

To check only the lines you changed, use `check`. If there are no problems, it prints nothing.

```bash
npx mui-migrate check
```

## Reading the output

`audit` lists the `sx` locations as a table in order of priority. Run on the bundled samples, the top of the output looks like this.

```
sx: 22 locations (3 files)  HIGH 9 / MEDIUM 6 / LOW 7
Hardcoded colors 7 / hardcoded lengths 9
```

The following table comes next. In the terminal it is printed as text separated by `|`.

| Priority | Location | Element | Loop | Keys | Hardcoded |
|---|---|---|---|---|---|
| HIGH | sandbox/src/components/TaskList.tsx:13 | ListItem | 1 | 5 | 1 |
| MEDIUM | sandbox/src/components/StatusPanel.tsx:6 | Paper | 0 | 3 | 1 |
| LOW | sandbox/src/components/TaskList.tsx:7 | Box | 0 | 4 | 0 |

- Priority: `HIGH` is `sx` inside a loop, to be turned into `styled`. `MEDIUM` is outside a loop and has hardcoded values or five or more properties. `LOW` can usually stay as it is
- Location: the file and line number
- Loop: how many `.map()` levels deep the element is. 0 means outside any loop
- Keys: the number of properties (`p`, `color`, and so on) written in the `sx`
- Hardcoded: the number of colors and lengths that do not use theme values

`convert` shows the code before and after as `-` and `+` lines, and ends with a summary and the location of the relevant guide. The output is in Japanese by default; add `--lang en` (or set `MUI_MIGRATE_LANG=en`) to get it in English, as below.

```
TaskList.tsx: 2 moved to styled, 1 fixed in sx (dry run; add --write to write)
  Kept in sx, line 8 <Typography>: typography: 'h6' → variant="h6"
  Left as is, line 24 <Chip>: References the variable t (needs to be passed in as props)
  Guide: Turn sx inside a loop into a named styled component (…/rules/en/loop-sx-to-styled.md)  MUI docs: https://mui.com/…
```

- "moved to styled": the number of `sx` inside loops moved into `styled` components created at the end of the file. Component names (such as `TaskListListItem`) are generated mechanically, so rename them to describe their role
- "fixed in sx" (listed as "Kept in sx"): places where the `sx` stays and only the values were rewritten to theme values
- "Left as is": places that cannot be fixed automatically and need a person to decide. A one-line reason is attached. Where the reason is "References the variable …", adding `--props` to `convert` can move some of them (values switched by a condition become props and `variants`; string values become CSS variables). [Pass styles that depend on loop variables through props or CSS variables](dynamic-sx-in-loop.md) lists what can and cannot be moved
- "Guide": the location of the page for that fix, and the official MUI page it is based on

## Check that the appearance has not changed

In your own project, open the screens that use the rewritten file and check, in both light and dark mode, that they look the same as before the conversion. Also check the colors on mouse hover (`&:hover`).

The results of checking, with the bundled samples, that the appearance does not change at any step of the conversion are on the public site at https://mui-migrate.netlify.app/#process. To capture them again locally, clone the repository with `git clone https://github.com/BoxPistols/mui-migrate.git`, run the following in that folder, and open http://localhost:5180/#process.

```bash
cd visual-test
npm ci
npx playwright install chromium
npm run compare
npm run dev
```

`npm run compare` captures the samples at each step in light and dark mode, at widths of 375px and 1280px, in the normal and hover states, and compares each capture pixel by pixel with the previous step. If "Unintended visual changes" at the top of the screen shows 0, there are no unintended changes. Steps that change the appearance on purpose (such as fixing dark-mode colors) are shown with before and after side by side.

## Asking an AI

With the plugin installed, you can ask as follows.

- Fix only the lines you changed: `/mui-migrate:sx-fix`
- Migrate existing files one at a time: `/mui-migrate:sx-migrate 1` (the number is how many files to migrate at once). Check progress with `/mui-migrate:sx-migrate status`
- Ask why something was changed: ask "Why was this sx turned into styled?" or "What is wrong with this code?", and the `sx-explain` skill reads the guides and answers

Without the plugin, tell the AI to read the guide files before making the request.

```
Read the "Decision table" in mui-migrate's rules/start.md and the relevant rules/*.md,
then fix the sx in src/components/TaskList.tsx.
Turn sx inside loops into styled, keep one-off sx as sx, and use theme values for colors and spacing.
For each place you change, note which guide it falls under and the official MUI URL.
Do not change places that cannot be decided automatically (such as which theme color to use); list them instead.
```

When you get the AI's answer, check that the diff is not larger than expected (that it did not change places you did not ask about), and that the appearance has not changed in light or dark mode.

## Glossary

- Samples: the three files in `sandbox/src/components`, bundled with mui-migrate. `TaskList.tsx` shows `sx` inside a loop, `StatusPanel.tsx` shows a `palette.mode` branch, and `SummaryCard.tsx` shows a `Box` whose `sx` hard-codes colors and spacing. They let you try the tool without touching your own project
- Comparison UI: the comparison screens (`visual-test`; on the public site at https://mui-migrate.netlify.app/, locally at http://localhost:5180/). It has the pages "MUI reset", "Conversion steps", "Guides and Q&A", and "Performance"
- Token: the name of a value registered in the theme (`text.primary`, `divider`, and so on). Used instead of hardcoded values
- variant (Typography prop): a prop that selects a combination of text size and weight (`<Typography variant="h6">`)
- variants (inside styled): a setting that switches styles based on prop values (`variants: [{ props: { status: 'late' }, style: { ... } }]`)
- variants (inside the theme): a setting that registers named styles for a component (register in `components.MuiChip.variants`, select with `<Chip variant="status">`)

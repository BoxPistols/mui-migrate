# mui-migrate

[English](README.md) | [日本語](README.ja.md)

- Conversion walkthrough and benchmarks: https://mui-migrate.netlify.app/
- Browser-based converter: https://mui-migrate.netlify.app/converter/
- Companion book, MUI Complete Manual in Japanese (Zenn): https://zenn.dev/ait?tab=books

Tools for moving MUI `sx` styles to `styled` components and theme values — a Claude Code plugin, an ESLint plugin, a CLI, a GitHub Action, and a browser-based converter, all built on one conversion engine.

It is designed for teams where many developers write inline `sx` and are not yet comfortable with `styled`. New code is written correctly from the start, only the lines you change are checked, and existing code is migrated file by file when you ask for it.

Nothing is published to the npm registry. Everything is distributed from this GitHub repository.

> **Status: v0.4 (early).** The engine, CLI, ESLint rules (including `--fix`), hooks and plugin manifests are tested, and `eslint --fix`, the hooks and `/mui-migrate:sx-fix` have been run against a real MUI repository. Installing from the marketplace and converting a public Next.js dashboard have also been tried. See [docs/status.md](docs/status.md) (Japanese).

## Contents

- [What it does](#what-it-does)
- [Start here: reset the default look](#start-here-reset-the-default-look)
- [Quick start](#quick-start)
- [Claude Code plugin](#claude-code-plugin)
- [CLI](#cli)
- [ESLint plugin](#eslint-plugin)
- [GitHub Action](#github-action)
- [Web converter](#web-converter)
- [Configuration](#configuration)
- [Conversion rules](#conversion-rules)
- [Limitations](#limitations)
- [Development](#development)
- [Releasing](#releasing)

## What it does

| Problem | What mui-migrate does |
|---|---|
| `sx` on elements rendered in `.map()` recomputes styles for every item | Detects it (ESLint `no-loop-sx`) and converts it to a `styled` component |
| Hard-coded colours and lengths (`'#333'`, `'13px'`) that do not follow the theme or dark mode | Detects them (`no-raw-sx-values`), replaces the ones your `tokens` setting maps to theme values, and guides the rest |
| Converting `sx` by hand silently changes the look (`mt: 2` is 16px, not 2px) | Converts with MUI's own interpretation of `sx` values (spacing, palette paths, fractions, `borderRadius`, responsive values) |
| Refactors mixed into feature changes, making review impossible | Checks only changed lines; large migrations are done file by file in separate commits |

Rewrites are always a dry run by default. The CLI only writes with `--write`, and the web converter never touches your files.

## Start here: reset the default look

Before moving `sx` around, decide what the components should look like. MUI's defaults follow Material Design 2: layered shadows, uppercase buttons, 36–56px controls, labels that float out of the field, and ripples. For data-heavy screens, most teams override these one component at a time in `sx`, which is where the inline styles come from.

`modernize` writes one theme file that changes the defaults for the whole app, so the per-component overrides are no longer needed. It does not touch your JSX.

```bash
npx github:BoxPistols/mui-migrate modernize --list                      # show the recipes
npx github:BoxPistols/mui-migrate modernize                             # print the theme file (nothing is written)
npx github:BoxPistols/mui-migrate modernize --out src/theme/modern.ts   # write it
```

```ts
import { createModernTheme } from './theme/modern';

// Your own palette and fonts go in; the reset is layered on top
const theme = createModernTheme({ palette: { primary: { main: '#3346D3' } } });
```

| Recipe | What it changes |
|---|---|
| `label` | Field labels sit above the field and never move. Always included |
| `flat` | Shadows become outlines |
| `ripple` | Ripples are turned off and a focus outline is shown instead |
| `compact` | Controls, tables and lists are one size smaller; buttons and fields are both 32px tall |
| `corners` | Corner radius is 4px and the same across components |
| `text` | Button text is not uppercased; tooltip text is 12px |
| `spacing` | Uneven default padding is evened out |
| `motion` | Transitions are shorter and follow the OS reduced-motion setting |
| `color` | The app bar loses its fill; coloured chips get a pale background and dark text |

Add recipes one at a time with `--recipes flat,compact` and check the screens after each. `label` is the point of the reset, so it is included even when you leave it out of `--recipes`. `--density enhance` uses `unstable_enhanceDensity` (MUI 9.6 or later), `--radius 6` changes the corner radius (`--radius theme` keeps your theme's value), and the focus outline and reduced-motion settings are written in the form your installed MUI version supports. When `@mui/x-date-pickers` (or `-pro`) v8 or later is installed, its date fields get the same label position and 32px height.

Once the theme carries the look, use the rest of this toolset to remove the `sx` that only existed to fight the defaults.

## Quick start

Try it on your own project without installing anything. Nothing is written to your code:

```bash
npx github:BoxPistols/mui-migrate audit src              # list every sx with a priority
npx github:BoxPistols/mui-migrate convert src/List.tsx   # show the conversion as a diff
```

To use it every day, add it to the project. One package holds the CLI and the ESLint plugin:

```bash
npm i -D https://github.com/BoxPistols/mui-migrate/releases/download/v0.8.1/mui-migrate-0.8.1.tgz
npx mui-migrate init --lang en   # create the settings file (English output) and print the lines to add for ESLint and pre-commit
npx mui-migrate --help
```

The package is a tarball attached to each GitHub Release. Your lockfile records its integrity hash, so a modified file is detected. To update, change the version in the URL.

To try the Claude Code plugin on the bundled sample code, clone the repository:

```bash
git clone https://github.com/BoxPistols/mui-migrate.git
cd mui-migrate/sandbox
claude --plugin-dir ..
```

```
/mui-migrate:sx-mode
/mui-migrate:sx-fix
/mui-migrate:sx-migrate status
```

## Claude Code plugin

### Install

```
/plugin marketplace add BoxPistols/mui-migrate@plugin
/plugin install mui-migrate@mui-migrate
```

`@plugin` adds the marketplace from the branch that holds only the plugin (about 1MB). Without it, the whole repository, including the book images, is downloaded. Update with `/plugin update`. All commands are namespaced as `/mui-migrate:<name>`.

Also add the lines in [docs/CLAUDE.md.append](docs/CLAUDE.md.append) to your project's `CLAUDE.md`.

### What is included

| Type | Name | Purpose |
|---|---|---|
| Skill (automatic) | `mui-styling` | Rules for writing new MUI styles: when `sx` is acceptable and when to use `styled` |
| Skill (automatic) | `sx-to-styled` | The conversion table used whenever `sx` is moved to `styled` |
| Skill (automatic) | `theme-token-mapping` | Replacing hard-coded values with theme values, including dark mode |
| Skill (automatic) | `mui-reset` | For an existing product: surveys where MUI's default look remains, proposes fixes one at a time, and layers only the chosen ones onto the theme (written in Japanese) |
| Skill (automatic) | `jev-sx-triage` | Bulk classification of hard-coded colours (with Jev if you have a key, otherwise by Claude) |
| Command | `/mui-migrate:sx-fix [--staged]` | Fix problems only in the lines you changed |
| Command | `/mui-migrate:sx-migrate [n \| file \| status]` | File-by-file migration of existing code, with progress tracking |
| Command | `/mui-migrate:sx-mode [mode] [shared]` | Show or change the check mode |
| Agent | `sx-refactorer` | Converts one file during a migration |
| Agent | `sx-change-reviewer` | Reviews a diff for conversion mistakes (read-only) |
| Hook | `SessionStart` | Tells Claude the current mode and whether a Jev key is available |
| Hook | `PostToolUse` (Edit/Write) | Checks only the changed lines of the edited file |

### Modes

The mode controls how strict the checks are. Change it with `/mui-migrate:sx-mode`.

| Mode | When Claude edits a file | On commit / in CI | When to use |
|---|---|---|---|
| `off` | Nothing | Nothing | Temporarily disabled |
| `warn` | Reports problems in changed lines, does not fix them | Reports, does not fail | Right after adoption, before a release |
| `new` (default) | Sends problems in changed lines back to Claude to fix | Fails on problems in changed lines | Everyday work |
| `touched` | As `new`, and suggests converting existing loop `sx` in the same file as a separate commit | As `new` | Gradual migration |

Besides `sx` problems, the changed-line check reports `!important` and doubled classes (`&&`, `.MuiChip-root.MuiChip-root`) that you add, in `styled` and CSS strings, `.ts` files and Storybook stories too. These override the theme or the component by force, so a later theme change does not reach them. To keep one for a reason, write `mui-migrate-allow: <reason>` in a comment on the same or the previous line. Selectors that reach into another component's classes (`& .MuiOutlinedInput-notchedOutline`) are not blocked; `audit` counts them.

Existing code is never bulk-converted by a mode. Use `/mui-migrate:sx-migrate` for that.

### Migrating existing code

`/mui-migrate:sx-migrate` records progress per file in `.claude/mui-migrate/migration.json` (commit it so the team shares it):

| State | Meaning |
|---|---|
| (not recorded) | Not audited yet |
| `detected` | Counts and priority are known |
| `converted` | Rewritten, visual check still pending |
| `verified` | No visual difference in light and dark |
| `excluded` | Intentionally left as `sx` (a reason is required) |

A file cannot be marked `verified` while it still has `sx` inside a loop. If new loop `sx` appears in a verified file, the next sync moves it back to `detected`.

## CLI

Run it from your project root. It uses your project's `typescript`. TypeScript 5 and 6 are supported. TypeScript 7 (the native port) has no JavaScript API for reading code, so mui-migrate falls back to its own bundled `typescript` and prints a notice.

```bash
npx mui-migrate <command>     # after installing it in the project (see Quick start)
npx mui-migrate --help        # the list of commands; add --lang en for English
```

| Command | Description |
|---|---|
| `init` | Create the settings file (`.claude/mui-migrate/config.json`) and print the lines to add for ESLint and a pre-commit check, ready to paste. Existing settings are not overwritten |
| `audit [dir] [--json] [--stories]` | List every `sx` with a priority (HIGH = inside a loop) and count hard-coded values. Also counts styles that override the theme by force (`!important`, doubled classes such as `&&`, and selectors that reach into another component's classes), and whether the theme's `components` can restyle each MUI `styled` component (it has a `name` plus a `slot` or `overridesResolver`), listing the exported ones it cannot. `--stories` includes `sx` in Storybook stories |
| `similar [dir] [--json]` | List styles that the same element gets in two or more files (`sx` objects and `styled(...)({...})`), as candidates for a shared component. Nothing is written |
| `similar [dir] --propose [--out <file>]` | Turn the `sx` groups into named `styled` components and print the code. `--out` writes it to a new file (an existing file is never overwritten). Your files are not changed |
| `similar [dir] --propose --theme-prefix <name>` | Give components made from HTML elements a `name` and `slot`, so the theme can restyle them through `components.<name><Component>.styleOverrides` (`App` gives `AppItem`). The type declarations for the theme are included. Components that wrap another one (`styled(Chip)`) are left as they are. `defaultProps` in the theme is not supported |
| `upgrade-check [dir] [--files] [--json]` | Count what needs changing to upgrade MUI to v9 (removed system props, props and icons, Grid usage, theme keys), by kind. It prints only counts and file counts; `--files` also prints the places |
| `icons [dir] [--out <file>] [--json] [--group-depth <n>]` | Collect the MUI icons in use (`@mui/icons-material` imports, `<Icon>` font icons, custom `createSvgIcon` and `SvgIcon` icons) and write one HTML page to search them by name (`mui-icons.html` by default). Places that build the name with an expression are listed separately. Nothing is written to your source |
| `compare-storybook <before> <after> [--out <dir>] [--only <text>] [--workers <n>] [--playwright <dir>]` | Shoot every story of two `build-storybook` outputs (before and after a conversion or upgrade) and compare images and computed styles. The before side is shot twice, and stories that change on every render are skipped. Each run also checks that a 1px change is detected. If nothing could be compared, the command reports that and exits with a non-zero code (`verdict` in `--json` and `result.json` is `same`, `different` or `unknown`). Playwright is looked up in your project, the current folder, and the folders that hold the builds (`--playwright` passes a location). Results go to a temporary folder by default, and the last line prints its path |
| `convert <file\|dir...>` | Show the conversion as a diff. Nothing is written. A folder is expanded to the files that have `sx`, by the same rules as `audit`, and the count is printed first |
| `convert <file\|dir...> --write` | Rewrite the files, then run your project's Prettier if it exists (a file that did not match the Prettier config before the conversion is left unformatted, to keep the diff small). With a folder, it writes only when every file is tracked by git and has no uncommitted changes; otherwise it writes nothing and lists the files, so the rewrite can always be reverted with `git checkout`. If a file cannot be read, the other files are still converted and the exit code is 1 |
| `<command> --lang en` | Print the output in English. To make English the default for the whole team, including ESLint messages, set `"lang": "en"` in the settings file (`init --lang en` writes it when it creates the file; for an existing file, add it yourself). `MUI_MIGRATE_LANG=en` or `ja` overrides the setting. The per-element style differences in `compare-storybook` stay in Japanese |
| `check` | Check only uncommitted changed lines. Exits with 1 when there are problems, and with 2 and a reason when git could not compare (the base was not found, not a git repository, and so on) |
| `check --staged` | Check only staged lines, using the staged content (for pre-commit). When a file differs from the working tree, its content is passed to `lintCommand` with `--stdin` |
| `check --range origin/main` | Check lines changed since a base commit, using the content at HEAD (for CI) |
| `modernize [--out <file>] [--list]` | Create a theme file that resets MUI's default look (shadows, ripple, size, corners, text, labels, motion). See [Start here](#start-here-reset-the-default-look) |

`audit`, `similar`, `upgrade-check` and `icons` never scan these folders: `node_modules`, `dist`, `build`, `out`, `coverage`, `.next`, `.git`, `.claude`, `storybook-static`, `.turbo`, `.cache`, `__testfixtures__`, `__fixtures__`, `__mocks__` (installed dependencies, build output, tool working folders, and test input/output samples).

By default, `convert` turns only `sx` inside loops into `styled`, and keeps other `sx` as `sx` while fixing values (`typography` overrides become `variant`, `palette.mode` branches become `theme.applyStyles`, colours and spacing listed in the `tokens` setting become theme values). Identical `styled` definitions are merged into one. `convert` options: `--all` (also turn `sx` outside loops into `styled`), `--props` (also move values that depend on loop variables and other local variables into `styled`: values switched by a condition become boolean props and `variants`, string values become CSS variables; same as `dynamicProps: true` in the config), `--vars` (write colours as `theme.vars.palette`), `--no-vars` (write `theme.palette`), `--after-imports` (place definitions after imports instead of at the end of the file), `--no-format` (skip Prettier). Without `--vars` or `--no-vars`, the `useVars` setting applies; the default writes `(theme.vars || theme).palette`.

Example: add a pre-commit check with husky:

```bash
# .husky/pre-commit
npx mui-migrate check --staged
```

## ESLint plugin

The plugin is part of the `mui-migrate` package (see [Quick start](#quick-start)).

```js
// eslint.config.js
import muiMigrate from "mui-migrate/eslint-plugin";

export default [
  { files: ["src/**/*.tsx"], ...muiMigrate.configs.recommended },
];
```

If you only want the ESLint rules, the plugin is also attached to each Release on its own. Add `"eslint-plugin-mui-migrate": "https://github.com/BoxPistols/mui-migrate/releases/download/v0.8.1/eslint-plugin-mui-migrate-0.8.1.tgz"` to `devDependencies` and import `eslint-plugin-mui-migrate` instead.

| Rule | Default | Reports | Fixed by `eslint --fix` |
|---|---|---|---|
| `mui-migrate/no-loop-sx` | error | `sx` on an element rendered inside `.map()` / `.flatMap()` | Turns `sx` that can be moved with the same look into `styled`. Adds the definition, renames the tags and adjusts imports in one pass |
| `mui-migrate/no-raw-sx-values` | warn | Hard-coded colours (`#hex`, `rgb()`, `hsl()`) and lengths (`px`, `rem`, `em`) in `sx` | Replaces values listed in the `tokens` setting with theme values |

The fixes use the same engine as the CLI `convert` command, so the results are the same. They also run from an editor's fix-on-save (`source.fixAll.eslint`).

Some findings are reported but not fixed: `sx` that references a loop variable or props, expressions that may or may not be a palette colour name, and hard-coded values with no entry in `tokens`. Fix these with `/mui-migrate:sx-fix` in Claude Code.

Options are below. Anything you leave out is read from the item of the same name in `.claude/mui-migrate/config.json`, so the CLI, the hook and ESLint share one set of settings.

```js
{
  files: ["src/**/*.tsx"],
  ...muiMigrate.configs.recommended,
  rules: {
    // fix: "auto" (default, fixed by --fix) / "suggest" (editor suggestion only) / "off" (report only)
    // dynamicProps: true also fixes values that depend on loop variables (default false; same as --props in the CLI)
    "mui-migrate/no-loop-sx": ["error", { fix: "auto", useVars: "fallback", placement: "bottom" }],
    // fix: false reports only
    "mui-migrate/no-raw-sx-values": ["warn", { tokens: { common: false, colors: { "#1976d2": "primary.main" }, spacingUnit: 8 } }],
  },
}
```

Names of the generated `styled` components are mechanical (component name + element name). Rename them to match their role afterwards.

## GitHub Action

Checks only the lines changed in a pull request, so existing code never fails the build.

```yaml
on: pull_request
jobs:
  sx:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - uses: BoxPistols/mui-migrate/actions/check@v0.8.1
        with: { base: ${{ github.base_ref }} }
```

Pin the action to a tag or a commit SHA.

## Web converter

A single-page tool that converts pasted code and shows the result and the diff side by side. It is published at https://mui-migrate.netlify.app/converter/, and can be built locally with `npm run web:build`.

- Choose which `sx` to convert, rename the generated components, and switch between code and diff views
- Each `sx` is marked as convertible, convertible with notes, or needing manual / AI work, with the reason
- When opened inside Claude, AI features are available: naming suggestions, conversion proposals for `sx` that cannot be converted by rule (for example values that depend on props), and a review of the diff

The UI follows the browser language (Japanese or English) and can be switched from the top bar.

## Configuration

Settings are read from, in order of priority:

1. The `SX_MIGRATION_MODE` environment variable (for CI)
2. `.claude/mui-migrate/config.local.json` — personal, add to `.gitignore`
3. `.claude/mui-migrate/config.json` — shared by the team
4. Defaults

```json
{
  "mode": "new",
  "srcDir": "src",
  "lintCommand": "npx --no -- eslint --no-warn-ignored --format json",
  "lintRules": ["mui-migrate/", "no-raw-values", "no-restyle"],
  "vrtCommand": "",
  "useVars": "fallback",
  "tokens": { "common": false, "colors": {}, "spacingUnit": 0 }
}
```

| Key | Description |
|---|---|
| `mode` | `off` / `warn` / `new` / `touched` |
| `srcDir` | Directory scanned by `audit` and `/mui-migrate:sx-migrate` |
| `lintCommand` | A command that prints ESLint JSON output. The file path is appended. `npx --no --` prevents automatic downloads (without the trailing `--`, npm reads the ESLint options as its own and no JSON comes back) |
| `lintRules` | Rule IDs (substring match) treated as violations. An empty array means every rule |
| `vrtCommand` | Visual regression test command (for example `npx test-storybook`). If empty, migration stops at `converted` |
| `useVars` | How colours are written in `styled`. `"fallback"` writes `(theme.vars || theme).palette` (works with and without a CSS variables theme), `true` writes `theme.vars.palette` (assumes a CSS variables theme and the `themeCssVarsAugmentation` types), `false` writes `theme.palette` |
| `dynamicProps` | When `true`, values that depend on loop variables and other local variables also move into `styled` (values switched by a condition become boolean props and `variants`; string values become CSS variables). Prop names are derived mechanically from the condition, so check them after converting. Defaults to `false`; same as `--props` for `convert` |
| `stories` | When `true`, `sx` in Storybook stories (`*.stories.*`) is also covered by `audit` and the changed-line check, for projects that treat stories as the reference for how to write styles. Defaults to `false`; same as `--stories` for `audit` |
| `lang` | `"en"` prints the CLI, the changed-line check and ESLint messages in English. Defaults to Japanese |
| `serverComponents` | When `true`, files without `'use client'` are not moved to `styled`, because `styled()` cannot be called in a server component. If unset, the nearest `package.json` above each file decides: it is `true` only for a Next.js App Router app (`next` in that `package.json` and an `app` or `src/app` folder next to it). Set `true` when this check does not fit, for example in a monorepo where the files live outside the app folder. Used by the CLI, `eslint --fix` and the changed-line check |
| `styledTargets` | Names of non-MUI components (library components, your own components) that you have checked accept `className`, for example `["TextField", "DataTable.Col"]`. `styled(Component)` passes styles through `className`, so on a component that only accepts `sx` the styles are lost while type checking still passes. By default `sx` on non-MUI components is therefore kept, with the reason reported; only the names listed here are converted. Components from packages starting with `@mui/` (including aliased imports) and components created with `styled` in the same file are converted without listing them. Used by the CLI, `eslint --fix` and `similar --propose` |
| `tokens.colors` | Map of hard-coded colours to palette paths (for example `{ "#1976d2": "primary.main" }`). Only the listed colours are replaced. Letter case and 3-digit versus 6-digit hex are treated as the same colour |
| `tokens.spacingUnit` | The px value of `theme.spacing(1)` (8 in the default MUI theme). When set, spacing such as `'16px'` becomes `2`. Values that do not fit a 0.5 step (`'13px'`) are left alone |
| `tokens.common` | When `true`, `#fff` and `#000` become `common.white` and `common.black`. Set it only if your theme does not override `palette.common` |

mui-migrate does not read your theme file. `tokens` is where the project records the mappings it has checked against the theme. The `theme-token-mapping` skill in Claude Code asks whether to add an entry here after a replacement has been decided.

`lintCommand` is executed as written. Only use the plugin in repositories you trust.

### Jev (optional)

To classify many hard-coded colours at once with [Jev](https://typesafe.ai), put your own key in `.claude/settings.local.json` (not committed):

```json
{ "env": { "TYPESAFE_API_KEY": "your key" } }
```

Without a key, Claude applies the same criteria itself. You never need a key to use the plugin.

## Conversion rules

`sx` values are not plain CSS. MUI interprets them first, and the converter applies the same interpretation:

| `sx` | `styled` |
|---|---|
| `mt: 2`, `p: 1.5`, `gap: 1` | `theme.spacing(2)` — not `2px` |
| `mx: 2` / `py: 1` | Split into left/right or top/bottom |
| `bgcolor` | `backgroundColor` |
| `color: 'text.secondary'` | `theme.vars.palette.text.secondary` |
| `width: 1`, `width: 0.5` | `'100%'`, `'50%'` |
| `maxWidth: 'md'` | `theme.breakpoints.values.md` |
| `borderRadius: 2` | `theme.shape.borderRadius * 2` when it is a number, `calc(… * 2)` when it is a string (`borderRadius: 1` becomes `theme.shape.borderRadius`) |
| `border: 1` | `'1px solid'` |
| `boxShadow: 3` / `zIndex: 'modal'` | `theme.shadows[3]` / `theme.zIndex.modal` |
| `typography: 'body2'` | `...theme.typography.body2` |
| `{ xs: 1, md: 2 }` / `[1, 2]` | Base value + `[theme.breakpoints.up('md')]` |
| `'&:hover': { ... }` | Kept nested, values converted |
| `(t) => ({ ... })` | Becomes the `styled` callback, `t` renamed to `theme` |
| `<Box component="section" sx>` | `styled('section')` |

Comments inside `sx` are kept. The full rules are in [skills/sx-to-styled/SKILL.md](skills/sx-to-styled/SKILL.md).

The converter leaves these unchanged and explains why: `sx` that reads component variables or props, array or conditional `sx`, `sx` passed from outside a component, and `sx` on plain HTML elements. Use the AI features of the web converter or `/mui-migrate:sx-fix` for these.

## Limitations

- Default names are mechanical (`TaskListListItem`). Use the web converter's naming suggestions or rename them
- Hard-coded colours are replaced only when the `tokens` setting lists them, because the right token depends on your theme and mui-migrate does not read the theme
- `sx` that references a loop variable or props is not turned into `styled` mechanically, because someone has to decide how to pass the value (props and `variants`). Fix these with `/mui-migrate:sx-fix`
- Hard-coded values are detected only in string literals, not inside ternaries or template strings
- A comment placed right after `{` (for example `'&:hover': { // …`) is dropped
- Where an official MUI codemod exists (deprecated props, system props, Grid migration), this project does not reimplement it. See [docs/action-catalog.md](docs/action-catalog.md) (Japanese)
- CLI and ESLint messages are in Japanese unless you choose English (`--lang en` or `"lang": "en"`). Messages that hooks send to Claude are in Japanese; Claude reports to you in your language

## Development

```bash
npm ci
npm test                  # engine fixtures, scripts, ESLint rules
npm run validate:plugin   # claude plugin validate (requires the Claude Code CLI)
npm run web:build
```

To add a test case, put `name.input.tsx` in `engine/test/fixtures/` and run `npm run test:update` to generate `name.expected.tsx`. Check the generated file before committing.

```
.claude-plugin/   plugin.json and marketplace.json (this repository is the plugin)
skills/ agents/ hooks/   Claude Code components
engine/           Conversion engine (depends only on typescript) and fixtures
cli/              CLI entry point
scripts/          Changed-line checks, migration state, mode switching, Jev triage
eslint-plugin/    ESLint rules and their tests
actions/check/    Composite action for pull requests
web/              Web converter (the engine is inlined at build time)
sandbox/          Sample code for trying everything safely
patterns/         Storybook of business screens by state (loading, empty, error, overflow) and width
docs/             Status, action catalogue, CLAUDE.md snippet
```

## Releasing

1. Set the same version in `package.json`, `eslint-plugin/package.json` and `.claude-plugin/*.json` (`npm test` checks that they match), then release by pushing a tag. This attaches the `mui-migrate` and ESLint plugin tarballs to the Release:

   ```bash
   git tag v0.8.1
   git push origin v0.8.1
   ```

2. The comparison screen and the web converter are deployed to Netlify from your machine. The check and benchmark results exist only locally, so Netlify does not build the site. Run `npm run compare` and `npm run bench` in `visual-test`, then:

   ```bash
   npm run site:build
   netlify deploy --no-build --prod --dir dist/site
   ```

## License

MIT

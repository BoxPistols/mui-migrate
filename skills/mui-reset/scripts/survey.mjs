#!/usr/bin/env node
// 既存のプロジェクトで、MUIの既定の見た目がどこに残っているかを調べる。読むだけで、何も書き換えない。
//   node survey.mjs [プロジェクトのフォルダ] [--src <dir>] [--json]
// レシピ（mui-migrate modernize の9つ）ごとに、次を出す。
//   - プロジェクトのテーマがすでに決めていること（提案から外す、または重ね方を確かめる）
//   - 影響を受ける部品が画面のコードに何か所あるか（入れたときに変わる範囲）
//   - 画面のコードに直接書いてあって、テーマでは変わらない箇所
//   - 入れたときに壊れやすい書き方（MUIのクラス名を狙った指定など）
// 文字の並びで探しているので、数は目安。提案の前に、挙がった行を読んで確かめる
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const SKIP_DIRS = new Set(["node_modules", "dist", "build", "out", "coverage", ".next", ".git", ".claude", "storybook-static", ".turbo", ".cache", "__testfixtures__", "__fixtures__", "__mocks__"]);
const SOURCE = /\.(tsx?|jsx?|mjs|cjs)$/;

// 寸法: 入れたときに、部品の大きさや位置がどれだけ変わるか。提案はこの小さい順に出す
//   none: 大きさは変わらない / small: 数pxの変化 / large: 行や欄の高さが変わり、配置に響く
export const RECIPES = [
  {
    id: "ripple",
    title: "リップルを止め、フォーカスの輪郭を出す",
    layout: "none",
    decided: [/disableRipple/, /\bfocusVisible\s*:/, /MuiButtonBase/],
    components: ["Button", "IconButton", "ListItemButton", "MenuItem", "Tab", "Checkbox", "Radio", "Switch"],
    inCode: [/disableRipple=\{false\}/, /disableTouchRipple/, /TouchRipple/],
    fragile: [/\.MuiTouchRipple-/, /\.Mui-focusVisible/],
  },
  {
    id: "motion",
    title: "動きを短くする",
    layout: "none",
    decided: [/\btransitions\s*:/, /transitionDuration/, /reducedMotion/],
    components: ["Menu", "Popover", "Dialog", "Drawer", "Snackbar", "Collapse", "Fade", "Grow", "Slide"],
    inCode: [/transitionDuration=/, /\btimeout=\{/],
    fragile: [/setTimeout\([^)]*,\s*(195|225|300|375)\s*\)/],
  },
  {
    id: "corners",
    title: "角の丸みをそろえる",
    layout: "none",
    decided: [/\bshape\s*:/, /MuiChip/],
    components: ["Chip"],
    inCode: [/<Chip[^>]*borderRadius/],
    fragile: [/\.MuiChip-/],
  },
  {
    id: "color",
    title: "上のバーとChipの色を落ち着かせる",
    layout: "none",
    decided: [/MuiAppBar/, /MuiChip/],
    components: ["AppBar", "Chip"],
    inCode: [/<AppBar[^>]*\s(color=|enableColorOnDark)/, /<(AppBar|Chip)[^>]*\bbgcolor\b/],
    // 塗りのあるバーを前提にした白い文字。バーを描いているファイルだけで探す（白い文字はボタンの上などでも使うため）
    fragile: [/\bcolor(=|:\s*)["'](white|common\.white|#fff(fff)?)["']/i],
    fragileIn: /<AppBar[\s>]/,
  },
  {
    id: "flat",
    title: "影を輪郭に替える",
    layout: "small",
    decided: [/\bshadows\s*:/, /MuiPaper/, /MuiCard\b/, /disableElevation/, /MuiAppBar/],
    components: ["Paper", "Card", "AppBar", "Button", "ButtonGroup", "Menu", "Dialog", "Popover"],
    inCode: [/elevation=\{/, /boxShadow:\s*['"`]/, /\braised\b/, /disableElevation=\{false\}/, /variant=["']elevation["']/],
    fragile: [/\.MuiPaper-elevation/, /theme\.shadows\[/],
  },
  {
    id: "text",
    title: "文字を読みやすくする",
    layout: "small",
    decided: [/textTransform:\s*['"]none['"]/, /MuiTooltip/],
    components: ["Button", "Tab", "Tooltip", "ToggleButton"],
    inCode: [/textTransform:\s*['"]uppercase['"]/],
    fragile: [/\.MuiTooltip-/],
  },
  {
    id: "spacing",
    title: "余白の偏りを直す",
    layout: "small",
    decided: [/MuiCardContent/],
    components: ["CardContent"],
    inCode: [/&:last-child/],
    fragile: [/\.MuiCardContent-/],
  },
  {
    id: "compact",
    title: "大きさを1段階小さくする",
    layout: "large",
    decided: [/size:\s*['"]small['"]/, /dense:\s*true/, /enhanceDensity/, /variant:\s*['"]dense['"]/],
    components: ["Button", "IconButton", "TextField", "Select", "Autocomplete", "Chip", "Checkbox", "Radio", "Switch", "Table", "List", "MenuItem", "Toolbar", "Pagination", "ToggleButton", "Fab"],
    inCode: [/size=["'](medium|large)["']/, /dense=\{false\}/, /variant=["']regular["']/],
    fragile: [/\.Mui(Button|IconButton|TableCell|TableRow|ListItem|MenuItem|Toolbar|InputBase|OutlinedInput)-/, /(min)?[hH]eight:\s*(36|40|48|52|53|56|64)\b/],
  },
  {
    id: "label",
    title: "入力欄のラベルを枠の外の上に置く",
    layout: "large",
    decided: [/MuiInputLabel/, /\bnotched\b/, /MuiOutlinedInput/, /MuiFormHelperText/],
    components: ["TextField", "Select", "Autocomplete", "InputLabel", "FormControl", "DatePicker", "TimePicker"],
    inCode: [/variant=["'](filled|standard)["']/, /\bshrink\b/, /\bnotched\b/],
    fragile: [/\.MuiInputLabel-/, /\.MuiOutlinedInput-notchedOutline/, /& legend|fieldset/],
  },
];

function walk(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    if (e.name.startsWith(".") && e.name !== ".storybook") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(p, out);
    } else if (SOURCE.test(e.name)) out.push(p);
  }
  return out;
}

function muiVersion(root) {
  let declared = null;
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    declared = pkg.dependencies?.["@mui/material"] ?? pkg.devDependencies?.["@mui/material"] ?? pkg.peerDependencies?.["@mui/material"] ?? null;
  } catch {}
  let installed = null;
  try {
    const file = createRequire(path.join(root, "package.json")).resolve("@mui/material/package.json");
    installed = JSON.parse(fs.readFileSync(file, "utf8")).version;
  } catch {}
  return { declared, installed };
}

// 確かめる手段。見た目の検査が無いプロジェクトでは、寸法の変わるレシピを勧めない
// モノレポでは、Storybookやテストの道具がリポジトリの直下にあることが多い。渡されたフォルダから、.gitのあるフォルダまで上へたどって見る
function checkDirs(root) {
  const dirs = [path.resolve(root)];
  for (let i = 0; i < 6; i++) {
    const dir = dirs.at(-1);
    if (fs.existsSync(path.join(dir, ".git"))) return dirs;
    if (path.dirname(dir) === dir) break;
    dirs.push(path.dirname(dir));
  }
  // .gitが見つからなければ、渡されたフォルダだけを見る
  return [dirs[0]];
}

function checks(root) {
  let scripts = {};
  let deps = {};
  const dirs = checkDirs(root);
  // 近いフォルダの指定を優先する
  for (const dir of [...dirs].reverse()) {
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
      scripts = { ...scripts, ...pkg.scripts };
      deps = { ...deps, ...pkg.dependencies, ...pkg.devDependencies };
    } catch {}
  }
  const script = (re) => Object.keys(scripts).find((k) => re.test(k) || re.test(scripts[k])) ?? null;
  return {
    storybook: dirs.some((dir) => fs.existsSync(path.join(dir, ".storybook"))) ? (script(/build-storybook|storybook build/) ?? "(.storybookあり。組み立てのscriptは見つからない)") : null,
    visualTest: ["@playwright/test", "playwright", "chromatic", "reg-suit", "storycap", "loki", "@storybook/test-runner"].filter((d) => deps[d]),
    unitTest: ["vitest", "jest"].filter((d) => deps[d]),
    typecheck: script(/tsc\b/) ?? (deps.typescript ? "npx tsc --noEmit" : null),
  };
}

const lineOf = (text, index) => text.slice(0, index).split("\n").length;

// 同じ行が2つの探し方に当たっても、1件として数える
const unique = (items) => [...new Map(items.map((m) => [`${m.file}:${m.line}`, m])).values()];

function matches(text, re) {
  const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : `${re.flags}g`);
  return [...text.matchAll(g)].map((m) => ({ line: lineOf(text, m.index), text: text.split("\n")[lineOf(text, m.index) - 1].trim().slice(0, 140) }));
}

// 同じ行に設定も書いてある行（`import …; createTheme({ … })`）は除かない
const NAME_ONLY = /^(import\b[^;]*;?$|export\s+[*{][^=;]*\bfrom\b[^;]*;?$|[}\])]*\s*satisfies\b|\w+,?$)/;
// 幅ごとの値（sxやGridの`{ xs: …, md: … }`）。値に書いた幅の名前（maxWidth="xs"）は数えない
// テーマの幅の定義（`breakpoints: { values: { xs: 0, … } }`）は、幅ごとの値ではないので先に除く
const BREAKPOINT_VALUES = /\bvalues\s*:\s*\{[^}]*\}/g;
const RESPONSIVE = /useMediaQuery|breakpoints\.(down|up|between|only|not)\(|pointer:\s*coarse|[{,]\s*(xs|sm|md|lg|xl)\s*:/;

export function survey(root, srcDir) {
  const base = path.resolve(root);
  const src = srcDir ? path.resolve(base, srcDir) : fs.existsSync(path.join(base, "src")) ? path.join(base, "src") : base;
  const files = walk(src).map((file) => ({ file, rel: path.relative(base, file), text: fs.readFileSync(file, "utf8") }));
  const usesMui = files.filter((f) => /from ['"]@mui\//.test(f.text));
  // テーマを作っているファイル。createThemeを呼ぶか、ThemeOptionsを書いているもの
  // themeというフォルダに分けて置いた設定（typography.tsなど）も、テーマの側として数える
  const inThemeDir = (rel) => rel.split(path.sep).slice(0, -1).some((d) => /^themes?$/i.test(d));
  // 見本とテストはcreateThemeを呼ぶことが多いが、プロダクトのテーマを決めている場所ではない
  const isExample = (rel) => /\.(stories|spec|test)\./.test(rel) || rel.split(path.sep).includes("__tests__");
  const themes = files.filter((f) => !isExample(f.rel)).filter((f) => /\b(createTheme|extendTheme|experimental_extendTheme)\s*\(/.test(f.text) || /:\s*ThemeOptions\b/.test(f.text) || /\bComponents<[^>]*Theme/.test(f.text) || inThemeDir(f.rel));
  const themeSet = new Set(themes.map((f) => f.rel));
  const screens = usesMui.filter((f) => !themeSet.has(f.rel));

  const recipes = RECIPES.map((r) => {
    const hits = (list, patterns) => unique(list.flatMap((f) => patterns.flatMap((re) => matches(f.text, re).map((m) => ({ file: f.rel, ...m })))));
    // importの行、satisfiesの行、名前を並べただけの行は、部品の名前が出てくるだけで何も決めていない
    const decided = hits(themes, r.decided).filter((d) => !NAME_ONLY.test(d.text));
    const usage = Object.fromEntries(
      r.components
        // 使っている数は、テーマを作るファイルの中のJSXも数える（小さなプロジェクトでは、App.tsxがテーマも画面も持つ）
        .map((name) => [name, usesMui.reduce((n, f) => n + (f.text.match(new RegExp(`<${name}[\\s/>]`, "g"))?.length ?? 0), 0)])
        .filter(([, n]) => n > 0),
    );
    const inCode = hits(screens, r.inCode);
    const fragile = hits(r.fragileIn ? screens.filter((f) => r.fragileIn.test(f.text)) : screens, r.fragile);
    const used = Object.values(usage).reduce((a, b) => a + b, 0);
    // 既定のまま残っているか: テーマが何も決めておらず、影響する部品を使っている
    const state = used === 0 ? "unused" : decided.length ? "partly" : "default";
    return { id: r.id, title: r.title, layout: r.layout, state, used, usage, decided, inCode, fragile };
  });

  return {
    root: base,
    src: path.relative(base, src) || ".",
    mui: muiVersion(base),
    files: { scanned: files.length, usingMui: usesMui.length },
    themes: themes.map((f) => f.rel),
    dark: themes.some((f) => /colorSchemes|mode:\s*['"]dark['"]|palette\.mode/.test(f.text)),
    touch: usesMui.some((f) => RESPONSIVE.test(f.text.replace(BREAKPOINT_VALUES, ""))),
    checks: checks(base),
    recipes,
  };
}

const LAYOUT = { none: "大きさは変わらない", small: "数pxの変化", large: "行や欄の高さが変わる" };
const STATE = { default: "既定のまま", partly: "テーマが一部を決めている", unused: "影響する部品を使っていない" };

function print(result) {
  const { mui, checks: c } = result;
  const show = (items, max = 5) => {
    for (const m of items.slice(0, max)) console.log(`      ${m.file}:${m.line}  ${m.text}`);
    if (items.length > max) console.log(`      ほか${items.length - max}件（--jsonで全件）`);
  };
  console.log(`対象: ${result.root}（${result.src}、MUIを使うファイル${result.files.usingMui}/${result.files.scanned}）`);
  console.log(`@mui/material: 入っているもの ${mui.installed ?? "見つからない"}、package.json ${mui.declared ?? "記載なし"}`);
  console.log(`テーマのファイル: ${result.themes.length ? result.themes.join(", ") : "見つからない（既定のテーマのまま使っている可能性）"}`);
  console.log(`ダークの配色: ${result.dark ? "あり" : "見つからない"} / 画面の幅での切り替え: ${result.touch ? "あり（指で操作する画面かを確かめる）" : "見つからない"}`);
  console.log(`確かめる手段: Storybook ${c.storybook ?? "なし"} / 見た目の検査 ${c.visualTest.join(", ") || "なし"} / 単体テスト ${c.unitTest.join(", ") || "なし"} / 型 ${c.typecheck ?? "なし"}`);
  console.log("");
  for (const r of result.recipes) {
    console.log(`[${r.id}] ${r.title} — ${STATE[r.state]}・${LAYOUT[r.layout]}`);
    if (r.state === "unused") continue;
    console.log(`    影響する部品: ${Object.entries(r.usage).map(([k, n]) => `${k} ${n}`).join("、")}`);
    if (r.decided.length) {
      console.log(`    テーマがすでに決めていること（${r.decided.length}件）:`);
      show(r.decided);
    }
    if (r.inCode.length) {
      console.log(`    画面のコードに直接書いてあり、テーマでは変わらない（${r.inCode.length}件）:`);
      show(r.inCode);
    }
    if (r.fragile.length) {
      console.log(`    入れると崩れやすい書き方（${r.fragile.length}件）:`);
      show(r.fragile);
    }
  }
}

// シンボリックリンク越しに呼ばれても動くように、実体のパスで比べる
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const srcAt = args.indexOf("--src");
  const srcDir = srcAt >= 0 ? args[srcAt + 1] : undefined;
  const root = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--src") ?? process.cwd();
  if (!fs.existsSync(path.join(root, "package.json"))) {
    console.error(`${root} にpackage.jsonがありません。プロジェクトのフォルダを指定してください`);
    process.exit(2);
  }
  const result = survey(root, srcDir);
  if (args.includes("--json")) console.log(JSON.stringify(result, null, 2));
  else print(result);
}

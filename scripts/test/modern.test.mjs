// 既定の見た目を直すレシピ（modern/recipes.mjs）の形と、書き出すファイルの中身を確かめる。
// 実行: node --test scripts/test/modern.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { datePickers, withLabel } from "../modernize.mjs";
import { DEFAULTS, RECIPES, RECIPE_IDS, buildOptions, merge, resolve, themeArgs, toSource } from "../../modern/recipes.mjs";

const ts = createRequire(import.meta.url)("typescript");

test("レシピは9つで、どれも題と不満と設定を持つ", () => {
  assert.deepEqual(RECIPE_IDS, ["label", "flat", "ripple", "compact", "corners", "text", "spacing", "motion", "color"]);
  for (const recipe of RECIPES) {
    assert.ok(recipe.title && recipe.complaint, recipe.id);
    const options = recipe.build(resolve());
    assert.ok(options && typeof options === "object" && Object.keys(options).length > 0, recipe.id);
  }
});

test("labelのレシピは、ラベルを枠の外の上に置き、枠の切れ目を作らない", () => {
  const { components } = buildOptions({ recipes: ["label"] });
  // 検査の画面と本の見本は、このレシピだけを引数なしで作る
  assert.deepEqual(Object.keys(RECIPES[0].build().components), Object.keys(components));
  assert.deepEqual(components.MuiInputLabel.defaultProps, { shrink: true, disableAnimation: true });
  assert.deepEqual(components.MuiOutlinedInput.defaultProps, { notched: false });
  // 画面のコードがnotchedを渡しても切れ目ができず、filledとstandardにもラベルのぶんの余白が残らない
  assert.deepEqual(components.MuiOutlinedInput.styleOverrides.notchedOutline, { top: 0, "& legend": { display: "none" } });
  assert.deepEqual(components.MuiFilledInput.defaultProps, { hiddenLabel: true });
  assert.deepEqual(components.MuiInput.styleOverrides.root, { "label + &, .MuiInputLabel-root + &": { marginTop: 0 } });
  // スタイルはテーマを受け取る関数。本の章に書いた値と同じであること
  const theme = { typography: { pxToRem: (px) => `${px / 16}rem` } };
  assert.deepEqual(components.MuiInputLabel.styleOverrides.root({ theme }), {
    position: "relative",
    transform: "none",
    maxWidth: "100%",
    marginBottom: 4,
    pointerEvents: "auto",
    fontSize: "0.875rem",
    lineHeight: 1.5,
  });
  assert.deepEqual(components.MuiFormHelperText.styleOverrides.contained, { marginLeft: 0, marginRight: 0 });
});

test("CLIは、--recipesに書かれていなくてもlabelを必ず入れる", () => {
  assert.equal(withLabel(undefined), undefined);
  assert.deepEqual(withLabel("flat, compact"), ["label", "flat", "compact"]);
  assert.deepEqual(withLabel("flat,label"), ["label", "flat"]);
});

test("レシピを重ねても、先に入れたレシピの設定が残る", () => {
  const all = buildOptions();
  for (const recipe of RECIPES) {
    const own = recipe.build(resolve());
    for (const name of Object.keys(own.components ?? {})) assert.ok(all.components[name], `${recipe.id}: ${name}`);
  }
  assert.deepEqual(merge({ a: { b: 1, c: 2 } }, { a: { c: 3 } }), { a: { b: 1, c: 3 } });
});

test("colorのレシピは、色の付いたChipだけを淡くし、flatとcornersの指定を消さない", () => {
  const { components } = buildOptions();
  assert.deepEqual(components.MuiAppBar.defaultProps, { elevation: 0, color: "default" });
  assert.deepEqual(Object.keys(components.MuiAppBar.styleOverrides), ["root", "colorDefault"]);
  assert.deepEqual(Object.keys(components.MuiChip.styleOverrides), ["root", "filled"]);
  const theme = { palette: { primary: { main: "#123456" }, background: { paper: "#fff" }, text: { primary: "#000" } } };
  const chip = (color) => components.MuiChip.styleOverrides.filled({ theme, ownerState: { color } });
  assert.equal(chip("primary").backgroundColor, "color-mix(in srgb, #123456 12%, #fff)");
  assert.equal(chip("primary").color, "color-mix(in srgb, #123456 35%, #000)");
  // 既定の色と、パレットに無い色には何も書かない
  assert.deepEqual(chip("default"), {});
  assert.deepEqual(chip("unknown"), {});
  // CSSテーマ変数があるときは、変数を読む
  const vars = { palette: { primary: { main: "var(--p)" }, background: { paper: "var(--b)" }, text: { primary: "var(--t)" } } };
  assert.equal(components.MuiChip.styleOverrides.filled({ theme: { ...theme, vars }, ownerState: { color: "primary" } }).color, "color-mix(in srgb, var(--p) 35%, var(--t))");
});

test("motionのレシピは、reducedMotionを書かない指定のときにmotionのキーを出さない", () => {
  assert.equal(buildOptions({ recipes: ["motion"] }).motion.reducedMotion, "system");
  assert.equal(buildOptions({ recipes: ["motion"], reducedMotion: false }).motion, undefined);
});

test("無いレシピと、決まっていない指定は断る", () => {
  assert.throws(() => resolve({ recipes: ["flat", "nothing"] }), /レシピがありません/);
  assert.throws(() => resolve({ density: "tight" }), /density/);
  assert.throws(() => resolve({ focusRing: "outline" }), /focusRing/);
  assert.deepEqual(resolve({ radius: undefined }).recipes, DEFAULTS.recipes);
  for (const radius of [NaN, -1, "round"]) assert.throws(() => resolve({ radius }), /radius/);
});

test("既定では、ボタンと入力欄を32px、角の丸みを4pxにそろえる", () => {
  const { shape, components: c } = buildOptions();
  assert.equal(shape.borderRadius, 4);
  assert.deepEqual([c.MuiButton, c.MuiToggleButton].map((x) => x.styleOverrides.sizeSmall.minHeight), [32, 32]);
  // 余白は、1行の欄では文字の側、複数行の欄では枠の側だけに付ける。大きさを指定した欄は変えない
  const pad = (component, slot, ownerState) => c[component].styleOverrides[slot]({ ownerState }).paddingTop;
  const small = { size: "small" };
  assert.deepEqual([pad("MuiOutlinedInput", "input", small), pad("MuiOutlinedInput", "root", small)], [4.5, undefined]);
  assert.deepEqual([pad("MuiOutlinedInput", "input", { ...small, multiline: true }), pad("MuiOutlinedInput", "root", { ...small, multiline: true })], [undefined, 4.5]);
  assert.equal(pad("MuiOutlinedInput", "input", { size: "medium" }), undefined);
  // 枠の中にラベルがあるfilledを詰めると、ラベルと値が重なる
  assert.deepEqual([pad("MuiFilledInput", "input", small), pad("MuiFilledInput", "input", { ...small, hiddenLabel: true })], [undefined, 4.5]);
  assert.equal(buildOptions({ radius: "theme" }).shape, undefined);
});

test("書き出すファイルは、TypeScriptとして構文の誤りが無い", () => {
  for (const params of [{}, { recipes: ["label"] }, { density: "enhance" }, { focusRing: "css", reducedMotion: false }]) {
    const source = toSource(params);
    const { diagnostics } = ts.transpileModule(source, { reportDiagnostics: true, compilerOptions: { module: ts.ModuleKind.ESNext } });
    assert.deepEqual(diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n")), [], JSON.stringify(params));
    assert.match(source, /export function createModernTheme/);
  }
  assert.match(toSource({ recipes: ["label"] }), /\/\/ {3}label: /);
  assert.doesNotMatch(toSource({ recipes: ["label"] }), /\/\/ {3}flat: /);
});

test("動きの長さは、createTheme()の1つめの引数に入る", () => {
  const base = { palette: { primary: { main: "#00695c" } }, transitions: { easing: { sharp: "linear" } } };
  const [first, rest] = themeArgs(base, buildOptions());
  assert.equal(first.transitions.duration.standard, buildOptions().transitions.duration.standard);
  assert.equal(first.transitions.easing.sharp, "linear");
  assert.equal(first.palette, base.palette);
  assert.equal(rest.transitions, undefined);
  assert.ok(rest.components.MuiPaper);
  // 動きのレシピを入れないときは、そのまま2つめに重ねる
  const options = buildOptions({ recipes: ["flat"] });
  assert.deepEqual(themeArgs(base, options), [base, options]);
  assert.match(toSource(), /const \{ transitions, \.\.\.rest \} = modernThemeOptions;\n {2}return createTheme\(\{ \.\.\.base, transitions: \{ \.\.\.base\.transitions, \.\.\.transitions \} \}, rest\);/);
  assert.match(toSource({ density: "enhance" }), /return enhanceDensity\(createTheme\(\{ \.\.\.base, transitions: /);
  assert.match(toSource({ recipes: ["flat"] }), /return createTheme\(base, modernThemeOptions\);/);
});

test("MUI Xの日付の欄は、使うプロジェクトにだけ、ほかの欄と同じ32pxとラベルの設定を足す", () => {
  const names = (o) => Object.keys(o.components).filter((k) => k.startsWith("MuiPickers"));
  assert.deepEqual(names(buildOptions()), []);
  assert.doesNotMatch(toSource(), /Pickers|x-date-pickers/);

  const name = "@mui/x-date-pickers";
  const { components: c } = buildOptions({ datePickers: name });
  assert.deepEqual(c.MuiPickersTextField.defaultProps, { hiddenLabel: true, size: "small" });
  assert.deepEqual(c.MuiPickersOutlinedInput.styleOverrides.notchedOutline, { top: 0, "& legend": { display: "none" } });
  assert.deepEqual(c.MuiPickersOutlinedInput.styleOverrides.sectionsContainer.variants, [{ props: { inputSize: "small" }, style: { paddingTop: 4.5, paddingBottom: 4.5 } }]);
  // ラベルが枠の中に残るfilledは詰めない
  assert.deepEqual(c.MuiPickersFilledInput.styleOverrides.sectionsContainer.variants[0].props, { inputSize: "small", hiddenLabel: true });
  // enhanceDensityは日付の欄には効かないので、enhanceのときも足す
  assert.equal(buildOptions({ datePickers: name, density: "enhance", touchTarget: 36 }).components.MuiPickersOutlinedInput.styleOverrides.sectionsContainer.variants[0].style.paddingTop, 6.5);
  // 部品の名前が型に無いとエラーになるので、型の読み込みも書く
  assert.match(toSource({ datePickers: name }), /import type \{\} from '@mui\/x-date-pickers\/themeAugmentation';/);
  assert.doesNotMatch(toSource({ datePickers: name, recipes: ["text"] }), /themeAugmentation/);
  assert.throws(() => resolve({ datePickers: "dayjs" }), /datePickers/);
});

test("日付の欄のパッケージは、v8以降が入っているときだけ見つける", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "pickers-"));
  const install = (name, version) => {
    const dir = path.join(root, "node_modules", name);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name, version }));
  };
  try {
    fs.writeFileSync(path.join(root, "package.json"), "{}");
    assert.equal(datePickers(root), false);
    install("@mui/x-date-pickers-pro", "9.20.0");
    assert.equal(datePickers(root), "@mui/x-date-pickers-pro");
    install("@mui/x-date-pickers", "8.29.7");
    assert.equal(datePickers(root), "@mui/x-date-pickers");
  } finally {
    fs.rmSync(root, { recursive: true });
  }
  const old = fs.mkdtempSync(path.join(os.tmpdir(), "pickers-"));
  try {
    fs.mkdirSync(path.join(old, "node_modules/@mui/x-date-pickers"), { recursive: true });
    fs.writeFileSync(path.join(old, "node_modules/@mui/x-date-pickers/package.json"), '{"name":"@mui/x-date-pickers","version":"7.29.4"}');
    assert.equal(datePickers(old), false);
  } finally {
    fs.rmSync(old, { recursive: true });
  }
});

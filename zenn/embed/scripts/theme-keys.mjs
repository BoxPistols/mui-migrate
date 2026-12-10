#!/usr/bin/env node
// 既定のテーマ（Material UI v9.6.0、ライトとダーク、CSSテーマ変数あり）のキーを、末端まで書き出す。
// 各キーに、既定値（ライトとダーク）、CSS変数の名前、そのキーを参照している部品を付ける。
//
//   node scripts/theme-keys.mjs   → zenn/theme/keys.json
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { createTheme } = require("@mui/material/styles");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, "..", "..", "theme", "keys.json");
const MATERIAL = path.dirname(require.resolve("@mui/material/package.json"));

const theme = createTheme({ cssVariables: { colorSchemeSelector: "data-theme" }, colorSchemes: { light: true, dark: true } });
// CSS変数を使わない既定のテーマ。ダークの値は mode: 'dark' で作ったものを使う
const plain = createTheme();
const plainDark = createTheme({ palette: { mode: "dark" } });

const describe = (value) => {
  if (typeof value === "function") return { type: "function", value: `(${value.length}個の引数)` };
  if (Array.isArray(value)) return { type: "array", value };
  if (value === null) return { type: "null", value: null };
  return { type: typeof value, value };
};

// 末端まで歩く。配列（shadows など）は1つのキーとして扱う
function walk(node, prefix, out) {
  for (const key of Object.keys(node)) {
    const value = node[key];
    const here = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) walk(value, here, out);
    else out[here] = describe(value);
  }
  return out;
}

const get = (object, dotted) => dotted.split(".").reduce((node, key) => (node == null ? undefined : node[key]), object);

const light = walk(plain, "", {});
const dark = walk(plainDark, "", {});
const withVars = walk(theme, "", {});

// 部品のソースから、テーマのキーへの参照を拾う（theme.palette.action.hover、theme.vars.palette.…、theme.shape.borderRadius など）
const usage = {};
const TOP = ["palette", "typography", "shape", "zIndex", "transitions", "shadows", "breakpoints", "mixins", "spacing", "opacity", "overlays", "direction"];
const reference = new RegExp(`(?:theme|\\(theme\\.vars \\|\\| theme\\))(?:\\.vars)?\\??\\.(${TOP.join("|")})((?:\\??\\.[A-Za-z_$][\\w$]*)*)`, "g");
for (const dir of fs.readdirSync(MATERIAL)) {
  const folder = path.join(MATERIAL, dir);
  if (!/^[A-Z]/.test(dir) || !fs.statSync(folder).isDirectory()) continue;
  for (const file of fs.readdirSync(folder)) {
    if (!file.endsWith(".js") && !file.endsWith(".mjs")) continue;
    const source = fs.readFileSync(path.join(folder, file), "utf8");
    for (const match of source.matchAll(reference)) {
      // palette?.action?.active のような書き方も、同じキーとして数える
      const key = `${match[1]}${match[2]}`.replaceAll("?", "");
      (usage[key] ??= new Set()).add(dir);
    }
  }
}

const keys = {};
for (const key of new Set([...Object.keys(light), ...Object.keys(withVars)])) {
  const entry = { ...(light[key] ?? withVars[key]) };
  if (dark[key] && JSON.stringify(dark[key].value) !== JSON.stringify(entry.value)) entry.dark = dark[key].value;
  // CSSテーマ変数のときだけあるキー（palette.Alert.* など）のダークの値は、colorSchemes.dark から取る
  const scheme = withVars[`colorSchemes.dark.${key}`];
  if (!(key in light) && scheme && JSON.stringify(scheme.value) !== JSON.stringify(entry.value)) entry.dark = scheme.value;
  const variable = get(theme.vars, key);
  if (typeof variable === "string" && variable.startsWith("var(")) entry.cssVar = variable.match(/var\((--[\w-]+)/)[1];
  if (!(key in light)) entry.onlyWithCssVariables = true;
  keys[key] = entry;
}
// 参照は、そのキーと、その上の階層のキーに付ける（palette.primary への参照は palette.primary.main などの親にあたる）
const usedBy = Object.fromEntries(Object.entries(usage).map(([key, set]) => [key, [...set].sort()]).sort(([a], [b]) => a.localeCompare(b)));

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify({ version: require("@mui/material/package.json").version, keys, usedBy }, null, 1)}\n`);

const top = {};
for (const key of Object.keys(keys)) top[key.split(".")[0]] = (top[key.split(".")[0]] ?? 0) + 1;
console.log(`${Object.keys(keys).length} 個のキーを書き出しました: ${OUT}`);
console.log(Object.entries(top).sort((a, b) => b[1] - a[1]).map(([name, count]) => `${name} ${count}`).join(" / "));
console.log(`参照のあるキー: ${Object.keys(usedBy).length}`);

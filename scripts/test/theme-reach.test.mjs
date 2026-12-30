// styledの部品がテーマのcomponentsから変えられるかの判定（scripts/lib/theme-reach.mjs）と、auditへのつながりの検査
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { findStyled } from "../lib/theme-reach.mjs";

const ts = createRequire(import.meta.url)("typescript");
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const HEAD = "import { styled } from '@mui/material/styles';\n";
const kinds = (src) => findStyled(ts, src).map((s) => [s.component, s.target, s.kind, s.exported]);

test("nameと、slotかoverridesResolverがあるものだけを、テーマから変えられる部品にする", () => {
  assert.deepEqual(kinds(`${HEAD}
export const A = styled('div', { name: 'AppA', slot: 'Root' })({ gap: 8 });
export const B = styled('div', { name: 'AppB' })({ gap: 8 });
export const C = styled(Chip, { name: 'AppC', slot: 'Root' })({ gap: 8 });
export const F = styled('div', { name: PREFIX, overridesResolver: (props, styles) => styles.root })({ gap: 8 });
const D = styled(Chip)({ gap: 8 });
const E = styled('div', { shouldForwardProp: (p) => p !== 'on' })({ gap: 8 });
`), [["A", "div", "named", true], ["B", "div", "element", true], ["C", "Chip", "named", true], ["F", "div", "named", true], ["D", "Chip", "component", false], ["E", "div", "element", false]]);
});

test("設定を変数やスプレッドで渡すものは、決めつけずにunknownにする", () => {
  assert.deepEqual(kinds(`${HEAD}const A = styled('div', options)({});\nconst B = styled('div', { ...options })({});\n`).map((k) => k[2]), ["unknown", "unknown"]);
});

test("exportの書き方の違いを、どれも同じに扱う", () => {
  assert.deepEqual(kinds(`${HEAD}
const A = styled('div')({});
const B = styled('li')\`gap: 8px;\`;
const C = styled('p')({}) as typeof Box;
export { A, B as Item };
export default C;
function f() { const A = styled('i')({}); }
`).map((k) => [k[0], k[3]]), [["A", true], ["B", true], ["C", true], ["A", false]]);
  assert.deepEqual(kinds(`${HEAD}export default styled('div')({});`), [[null, "div", "element", true]]);
});

test("別名で読んだMUIのstyledは数え、Emotionのstyledと、MUI以外から読んだ同じ名前の関数は数えない", () => {
  assert.equal(kinds("import { styled as s } from '@mui/material';\nexport const A = s('div')({});").length, 1);
  assert.equal(kinds("import styled from '@emotion/styled';\nexport const A = styled('div')({});").length, 0);
  assert.equal(kinds("import { styled } from './own';\nexport const A = styled('div')({});").length, 0);
});

test("スプレッドが後ろにあれば決めつけず、前にあれば後ろに書いたnameとslotで決める", () => {
  const of = (o) => kinds(`${HEAD}const A = styled('div', ${o})({});`)[0][2];
  assert.equal(of("{ name: 'A', slot: 'Root', ...options }"), "unknown");
  assert.equal(of("{ ...options, name: 'A', slot: 'Root' }"), "named");
});

test("括弧と型の書き足しがあっても、同じ結果になる", () => {
  assert.deepEqual(kinds(`${HEAD}const A = styled(('div'))({});\nexport default (A);\nconst B = styled('div', ({ name: 'B', slot: 'Root' } as const))({});`), [["A", "div", "element", true], ["B", "div", "named", false]]);
  assert.equal(kinds(`${HEAD}const A = styled('div')({});\nexport default A as typeof A;`)[0][3], true);
});

test("import * as で読んだstyledも数え、内側の宣言が隠した名前は数えない", () => {
  assert.deepEqual(kinds("import * as styles from '@mui/material/styles';\nexport const A = styles.styled('div')({});"), [["A", "div", "element", true]]);
  assert.deepEqual(kinds(`${HEAD}const A = styled('div')({});
function f() { const styled = emotionStyled; return styled('span')({}); }
const g = ({ styled }) => styled('b')({});
`).map((k) => k[1]), ["div"]);
});

test("auditは内訳を出し、変えられずexportしているものだけ場所も出す", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-reach-"));
  fs.mkdirSync(path.join(dir, "src"));
  // styledは.tsにも書ける
  fs.writeFileSync(path.join(dir, "src/ui.ts"), `${HEAD}export const Row = styled('div')({ gap: 8 });\nexport const Named = styled('div', { name: 'AppNamed', slot: 'Root' })({ gap: 8 });\nconst Local = styled('p')({ gap: 8 });\n`);
  const audit = (...args) => spawnSync(process.execPath, [path.join(ROOT, "scripts/audit.mjs"), "src", ...args], { cwd: dir, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: dir } }).stdout;
  const out = audit();
  assert.match(out, /styledの部品: 3（テーマから変えられる 1 \/ 変えられずexportしている 1 \/ 変えられないがファイルの中だけで使う 1 \/ 部品を包んだもの 0）/);
  assert.match(out, /\| Row \| src\/ui\.ts:2 \| div \|/);
  assert.doesNotMatch(out, /\| Local \|/);
  assert.equal(JSON.parse(audit("--json")).styled.length, 3);
  const en = audit("--lang", "en");
  assert.match(en, /styled components: 3 \(the theme can restyle 1/);
  assert.doesNotMatch(en, /[ぁ-んァ-ヶ一-龠]/);
  // styledの部品が無ければ、何も出さない
  fs.writeFileSync(path.join(dir, "src/ui.ts"), "export const a = 1;\n");
  assert.doesNotMatch(audit(), /styledの部品/);
});

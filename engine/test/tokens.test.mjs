// tokens（プロジェクトが決めた、直書きの値とテーマの値の対応）の置き換えを確かめる。実行: node --test engine/test/tokens.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { ruleForChange } from "../../rules/rules.mjs";

const require = createRequire(import.meta.url);
const engine = require("../engine.js")(require("typescript"));
const tokens = { colors: { "#1976d2": "primary.main", "#e0e0e0": "divider" }, spacingUnit: 8 };

test("対応が無ければ、common.white / common.black だけを置き換える", () => {
  assert.equal(engine.sxTokenText("color", "#FFF", {}), "'common.white'");
  assert.equal(engine.sxTokenText("color", "#1976d2", {}), null);
  assert.equal(engine.sxTokenText("mt", "16px", {}), null);
  // 色のキーでなければ置き換えない（width: 'white' のような値を色として扱わない）
  assert.equal(engine.sxTokenText("width", "#fff", tokens), null);
});

test("色は表記の違いを同じ値として扱い、palette のパスでない対応は使わない", () => {
  assert.equal(engine.sxTokenText("bgcolor", "#1976D2", tokens), "'primary.main'");
  assert.equal(engine.sxTokenText("borderColor", "#E0E0E0", tokens), "'divider'");
  assert.equal(engine.sxTokenText("color", "#abc", { colors: { "#AABBCC": "text.secondary" } }), "'text.secondary'");
  assert.equal(engine.sxTokenText("color", "#abc", { colors: { "#abc": "var(--brand)" } }), null);
});

test("長さは余白のキーで、0.5 刻みに収まる px だけを置き換える", () => {
  assert.equal(engine.sxTokenText("p", "16px", tokens), "2");
  assert.equal(engine.sxTokenText("gap", "12px", tokens), "1.5");
  assert.equal(engine.sxTokenText("mt", "-8px", tokens), "-1");
  assert.equal(engine.sxTokenText("mt", "13px", tokens), null);
  assert.equal(engine.sxTokenText("mt", "1rem", tokens), null);
  assert.equal(engine.sxTokenText("fontSize", "16px", tokens), null);
});

test("既定の移行で、sx のままの値と styled にする値の両方に効く", () => {
  const src = [
    "import { Box } from '@mui/material';",
    "export const TaskList = ({ tasks }) => (",
    "  <Box sx={{ bgcolor: '#1976d2', p: '16px', mb: '13px' }}>",
    "    {tasks.map((t) => <Box key={t} sx={{ borderColor: '#e0e0e0', px: '8px' }}>{t}</Box>)}",
    "  </Box>",
    ");",
    "",
  ].join("\n");
  const r = engine.migrate(src, { tokens });
  assert.match(r.code, /<Box sx=\{\{ bgcolor: 'primary\.main', p: 2, mb: '13px' \}\}>/);
  assert.match(r.code, /borderColor: theme\.vars\.palette\.divider,/);
  assert.match(r.code, /paddingLeft: theme\.spacing\(1\),/);
  assert.equal(r.syntaxErrors, 0);
  const changes = r.steps.find((s) => s.kind === "refine").changes;
  assert.deepEqual(changes, ["bgcolor: '#1976d2' → 'primary.main'", "p: '16px' → 2"]);
  // 置き換えの記録が、色と長さの解説に結びつく
  assert.deepEqual(changes.map(ruleForChange), ["raw-color-token", "raw-length-spacing"]);
  // 対応を渡さなければ、これまでどおり値を変えない
  assert.match(engine.migrate(src).code, /bgcolor: '#1976d2', p: '16px'/);
});

// styled にそのまま移すと sx の解釈（パレットの色名、余白の倍率）が失われる式を、同じ見た目になる形に直す
test("式の値も、sx と同じ解釈で styled に移す", () => {
  const convert = (sx, head = "") => {
    const src = `${head}\nexport const List = ({ items }) => items.map((i) => <Chip key={i} sx={${sx}} />);\n`;
    const r = engine.migrate(src);
    return { code: r.code, skipped: r.skipped.flatMap((s) => s.reasons) };
  };
  // 三項演算子の中の色名と数値
  let r = convert("{ color: ACTIVE ? 'primary.main' : '#999', mt: ACTIVE ? 1 : 2, px: ACTIVE ? 1 : 0.5 }", "const ACTIVE = true;");
  assert.match(r.code, /color: ACTIVE \? theme\.vars\.palette\.primary\.main : '#999',/);
  assert.match(r.code, /marginTop: ACTIVE \? theme\.spacing\(1\) : theme\.spacing\(2\),/);
  assert.match(r.code, /paddingLeft: ACTIVE \? theme\.spacing\(1\) : theme\.spacing\(0\.5\),\n  paddingRight: ACTIVE \? theme\.spacing\(1\) : theme\.spacing\(0\.5\),/);
  // palette.mode の三項演算子は、関数で包んでいなくても applyStyles に分ける
  r = convert("{ color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.6)' : 'primary.main', borderColor: theme.palette.mode === 'dark' ? '#333' : alpha(theme.palette.primary.main, 0.3) }", "import { alpha } from '@mui/material/styles';");
  assert.match(r.code, /color: theme\.vars\.palette\.primary\.main,\n  \.\.\.theme\.applyStyles\('dark', \{ color: 'rgba\(255,255,255,0\.6\)' \}\),/);
  assert.match(r.code, /borderColor: alpha\(theme\.palette\.primary\.main, 0\.3\),\n  \.\.\.theme\.applyStyles\('dark', \{ borderColor: '#333' \}\),/);
  // 余白の定数は theme.spacing() に通す（数値なら倍率、文字列ならそのまま）。文字列と分かる式はそのまま
  r = convert("{ gap: GAP, mt: `${GAP}px`, p: theme.spacing(1, 2) }", "const GAP = 2;");
  assert.match(r.code, /gap: theme\.spacing\(GAP\),\n  marginTop: `\$\{GAP\}px`,\n  padding: theme\.spacing\(1, 2\),/);
  // 割合になる定数
  r = convert("{ width: HALF, height: SIZE }", "const HALF = 0.5;\nconst SIZE = 24;");
  assert.match(r.code, /width: '50%',\n  height: SIZE,/);
  // 色名かどうか決められない式は変換しない
  r = convert("{ bgcolor: `${TONE}.main` }", "const TONE = 'primary';");
  assert.equal(r.skipped.length, 1);
  assert.match(r.skipped[0], /bgcolor の値（`\$\{TONE\}\.main`）がパレットの色名かどうかを決められない/);
  r = convert("{ bgcolor: BRAND }", "const BRAND = 'primary.main';");
  assert.equal(r.skipped.length, 1);
  r = convert("{ bgcolor: BRAND }", "const BRAND = '#0a66c2';");
  assert.match(r.code, /backgroundColor: BRAND,/);
  // 角丸の倍率が掛かるかどうか決められない式も変換しない
  r = convert("{ borderRadius: RADIUS }", "const RADIUS = 2;");
  assert.match(r.skipped[0], /borderRadius の値（RADIUS）をテーマがどう解釈するかを決められない/);
});

test("styledにする手順は、テーマの値に置き換えた直書きを changes で返す", () => {
  const src = [
    "import { Box } from '@mui/material';",
    "export const A = ({ xs }) => (",
    "  <div>",
    "    {xs.map((x) => (",
    "      <Box key={x} sx={{ p: '16px', bgcolor: '#EEF1F4', mt: '6px' }}>{x}</Box>",
    "    ))}",
    "  </div>",
    ");",
    "",
  ].join("\n");
  const r = engine.migrate(src, { tokens: { colors: { "#eef1f4": "background.default" }, spacingUnit: 8 } });
  // 対応の無い値（mt: '6px' は0.5刻みに収まらない）は載らない
  assert.deepEqual(r.steps.map((s) => s.changes), [["p: '16px' → 2", "bgcolor: '#EEF1F4' → 'background.default'"]]);
  // 対応を渡さなければ、何も置き換えない
  assert.deepEqual(engine.migrate(src, {}).steps.map((s) => s.changes), [[]]);
});

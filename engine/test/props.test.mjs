// 変わる値を props と variants、CSS 変数に移す変換（dynamicProps）の検査。
// 既定では動かないこと、移した結果の形、移さない条件を確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const engine = require("../engine.js")(require("typescript"));

const HEAD = "import Box from '@mui/material/Box';\nimport Chip from '@mui/material/Chip';\nimport Typography from '@mui/material/Typography';\n";
// ループの中に要素を1つ置いた部品を作る
const inLoop = (element) => `${HEAD}
export function TaskList({ tasks, activeId }) {
  return (
    <Box>
      {tasks.map((task, index) => (
        ${element}
      ))}
    </Box>
  );
}
`;
const run = (element, opts = {}) => engine.migrate(inLoop(element), { useVars: "fallback", placement: "bottom", dynamicProps: true, typescript: true, ...opts });
const reasons = (r) => r.skipped.flatMap((s) => s.reasons).join(" / ");

test("指定が無ければ、変数で変わる sx は変換せず、理由を知らせる", () => {
  const r = run("<Box key={task.id} sx={{ color: task.done ? 'text.secondary' : 'text.primary' }} />", { dynamicProps: false });
  assert.equal(r.changed, false);
  assert.match(reasons(r), /変数 task を参照しています/);
});

test("条件で切り替わる値は、真偽値の props と variants に移す", () => {
  const r = run("<Box key={task.id} sx={{ p: 1, color: task.done ? 'text.secondary' : 'text.primary' }} />");
  assert.match(r.code, /<TaskListContainer key=\{task\.id\} done=\{Boolean\(task\.done\)\} \/>/);
  assert.match(r.code, /styled\('div', \{ shouldForwardProp: \(prop\) => prop !== 'done' && prop !== 'sx' && prop !== 'as' \}\)<\{ done: boolean \}>/);
  assert.match(r.code, /\n  color: \(theme\.vars \|\| theme\)\.palette\.text\.primary,\n  variants: \[\n    \{\n      props: \{ done: true \},\n      style: \{\n        color: \(theme\.vars \|\| theme\)\.palette\.text\.secondary,\n      \},\n    \},\n  \],/);
  assert.deepEqual(engine.checkSyntax(r.code), []);
  assert.equal(reasons(r), "");
});

test("同じ条件を使う値は、1つの props と1つの variants にまとまる", () => {
  const r = run("<Box key={task.id} sx={{ color: task.done ? 'text.secondary' : 'text.primary', textDecoration: task.done ? 'line-through' : 'none' }} />");
  assert.equal(r.code.match(/props: \{ done: true \}/g).length, 1);
  assert.match(r.code, /style: \{\n        color: .*\n        textDecoration: 'line-through',\n      \}/);
});

test("否定の条件は、props を肯定の形にして値を入れ替える", () => {
  const r = run("<Box key={task.id} sx={{ opacity: !task.done ? 1 : 0.5 }} />");
  assert.match(r.code, /done=\{Boolean\(task\.done\)\}/);
  assert.match(r.code, /\n  opacity: 1,\n  variants: \[\n    \{\n      props: \{ done: true \},\n      style: \{\n        opacity: 0\.5,/);
});

test("片方が undefined の条件は、variants だけに書く", () => {
  const on = run("<Box key={task.id} sx={{ bgcolor: task.id === activeId ? 'action.selected' : undefined }} />");
  assert.match(on.code, /isActive=\{task\.id === activeId\}/);
  assert.match(on.code, /\(\(\{ theme \}\) => \(\{\n  variants: \[\n    \{\n      props: \{ isActive: true \},/);
  const off = run("<Box key={task.id} sx={{ bgcolor: task.done ? undefined : 'warning.main' }} />");
  assert.match(off.code, /props: \{ done: false \},\n      style: \{\n        backgroundColor: .*warning\.main/);
});

test("続けて書いた条件は、先に書いた条件が勝つ順に variants を並べる", () => {
  const r = run("<Chip key={task.id} sx={{ bgcolor: task.status === 'late' ? 'error.light' : task.progress >= 80 ? 'success.light' : 'grey.200' }} />");
  const order = [...r.code.matchAll(/props: \{ (\w+): true \}/g)].map((m) => m[1]);
  assert.deepEqual(order, ["progressAtLeast80", "late"]);
  assert.match(r.code, /late=\{task\.status === 'late'\}/);
  assert.match(r.code, /progressAtLeast80=\{task\.progress >= 80\}/);
});

test("続きの条件が先の variants にまとまっても、否定の条件の値を入れ替えない", () => {
  // 2つめの値の中の task.late は、1つめの値が作った variants にまとまる。まとまっても「続きに条件がある」と数える
  const r = run("<Box key={task.id} sx={{ color: task.late ? 'error.main' : 'text.primary', opacity: !task.done ? 1 : task.late ? 0.8 : 0.5 }} />");
  assert.deepEqual([...r.code.matchAll(/props: \{ (\w+: \w+) \}/g)].map((m) => m[1]), ["late: true", "done: false"]);
  assert.match(r.code, /\n  opacity: 0\.5,\n  variants/);
  assert.match(r.code, /props: \{ done: false \},\n      style: \{\n        opacity: 1,/);
});

test("!== は === に直した式を渡す", () => {
  const r = run("<Box key={task.id} sx={{ bgcolor: task.status !== 'done' ? 'primary.main' : 'success.main' }} />");
  assert.match(r.code, /done=\{task\.status === 'done'\}/);
  assert.match(r.code, /backgroundColor: .*primary\.main,\n  variants: \[\n    \{\n      props: \{ done: true \},\n      style: \{\n        backgroundColor: .*success\.main/);
});

test("入れ子のセレクタの中の条件は、variants の中でも同じセレクタに入る", () => {
  const r = run("<Box key={task.id} sx={{ '&:hover': { bgcolor: task.done ? 'action.hover' : 'action.selected' } }} />");
  assert.match(r.code, /style: \{\n        '&:hover': \{\n          backgroundColor: .*action\.hover,\n        \},\n      \}/);
});

test("文字列の値は CSS 変数で渡し、数値かもしれない余白は移さない", () => {
  const r = run("<Box key={task.id} sx={{ width: `${task.progress}%`, opacity: task.opacity }} />");
  assert.match(r.code, /style=\{\{ '--TaskListContainer-width': `\$\{task\.progress\}%`, '--TaskListContainer-opacity': task\.opacity \} as React\.CSSProperties\}/);
  assert.match(r.code, /width: 'var\(--TaskListContainer-width\)',\n  opacity: 'var\(--TaskListContainer-opacity\)',/);
  assert.doesNotMatch(r.code, /shouldForwardProp/);
  const spacing = run("<Box key={task.id} sx={{ mt: task.depth }} />");
  assert.equal(spacing.changed, false);
  assert.match(reasons(spacing), /変数 task を参照しています/);
  const color = run("<Box key={task.id} sx={{ color: task.color }} />");
  assert.equal(color.changed, false);
});

test("配列の sx と、三項演算子で切り替える sx も variants に移す", () => {
  const list = run("<Box key={task.id} sx={[{ p: 1 }, task.done && { opacity: 0.5 }, index === 0 ? { mt: 0 } : { mt: 1 }]} />");
  assert.match(list.code, /done=\{Boolean\(task\.done\)\} first=\{index === 0\}/);
  assert.deepEqual([...list.code.matchAll(/props: \{ (\w+: \w+) \}/g)].map((m) => m[1]), ["done: true", "first: true", "first: false"]);
  const whole = run("<Box key={task.id} sx={task.done ? { color: 'text.secondary' } : { color: 'text.primary' }} />");
  assert.deepEqual([...whole.code.matchAll(/props: \{ (\w+: \w+) \}/g)].map((m) => m[1]), ["done: true", "done: false"]);
  // 配列は後ろの要素が勝つ。条件つきの要素の後ろに地のオブジェクトがあると、variants では同じ順にならない
  const late = run("<Box key={task.id} sx={[task.done && { opacity: 0.5 }, { opacity: 1 }]} />");
  assert.equal(late.changed, false);
  assert.match(reasons(late), /配列の sx/);
});

test("元の部品が持っていそうな名前と、要素に既にある属性の名前は避ける", () => {
  const r = run("<Chip key={task.id} label={task.title} sx={{ opacity: task.disabled ? 0.5 : 1, fontWeight: task.label ? 700 : 400 }} />");
  assert.match(r.code, /isDisabled=\{Boolean\(task\.disabled\)\} isLabel=\{Boolean\(task\.label\)\}/);
});

test("名前を決められない条件は state にして、直すよう知らせる", () => {
  const r = run("<Box key={task.id} sx={{ opacity: task.a && task.b ? 0.5 : 1 }} />");
  assert.match(r.code, /state=\{Boolean\(task\.a && task\.b\)\}/);
  assert.match(r.steps.flatMap((s) => s.warnings).join(" / "), /props の名前を決められないため state にしました/);
});

test("移せない形は、変換せずに理由を知らせる", () => {
  const nested = run("<Box key={task.id} sx={{ color: task.done ? (task.late ? 'error.main' : 'text.secondary') : 'text.primary' }} />");
  assert.equal(nested.changed, false);
  assert.match(reasons(nested), /変数 task を参照しています/);
  const styled = run("<Box key={task.id} style={{ top: 0 }} sx={{ width: `${task.progress}%` }} />");
  assert.equal(styled.changed, false);
  assert.match(reasons(styled), /style の指定が既にあるため/);
  const cast = run("<Typography key={task.id} component=\"span\" sx={{ color: task.done ? 'text.secondary' : 'text.primary' }} />");
  assert.equal(cast.changed, false);
  assert.match(reasons(cast), /component の指定がある要素/);
  const responsive = run("<Box key={task.id} sx={{ p: { xs: task.done ? 1 : 2, md: 3 } }} />");
  assert.equal(responsive.changed, false);
});

test("variants に移すと上書きの順番が変わる書き方は、変換しない", () => {
  // sx では後ろの p が pt を上書きする。variants に移した pt は、いつも p に勝ってしまう
  const shorthand = run("<Box key={task.id} sx={{ pt: task.done ? 0 : 1, p: 2 }} />");
  assert.equal(shorthand.changed, false);
  assert.match(reasons(shorthand), /pt の後ろに、同じ指定を書き換える padding があるため/);
  const border = run("<Box key={task.id} sx={{ borderColor: task.done ? 'divider' : 'primary.main', borderLeft: '2px solid' }} />");
  assert.equal(border.changed, false);
  const across = run("<Box key={task.id} sx={[{ pt: task.done ? 0 : 1 }, { p: 2 }]} />");
  assert.equal(across.changed, false);
  assert.match(reasons(across), /paddingTop の後ろに、同じ指定を書き換える padding があるため/);
  // 前に書いた p は、sx でも pt に上書きされる。順番は変わらない
  const before = run("<Box key={task.id} sx={{ p: 2, pt: task.done ? 0 : 1, pb: 1 }} />");
  assert.equal(before.changed, true);
  assert.equal(reasons(before), "");
});

test("同じ条件でも、間に同じプロパティを書き換える条件があれば、variants をまとめない", () => {
  const r = run("<Box key={task.id} sx={[task.done && { pt: 1 }, task.late && { p: 2 }, task.done && { pl: 0 }]} />");
  assert.deepEqual([...r.code.matchAll(/props: \{ (\w+): true \}/g)].map((m) => m[1]), ["done", "late", "done"]);
});

test("文字列から props の名前を作るとき、大文字だけの語は小文字にする", () => {
  const r = run("<Box key={task.id} sx={{ opacity: task.status === 'IN_PROGRESS' ? 1 : 0.5 }} />");
  assert.match(r.code, /inProgress=\{task\.status === 'IN_PROGRESS'\}/);
});

test("JavaScript のファイルには、型の指定を書かない", () => {
  const r = run("<Typography key={task.id} component=\"span\" sx={{ color: task.done ? 'text.secondary' : 'text.primary', width: `${task.progress}%` }} />", { typescript: false });
  assert.match(r.code, /shouldForwardProp: \(prop\) => prop !== 'done' && prop !== 'sx' && prop !== 'as' \}\)\(\(\{ theme \}\)/);
  assert.match(r.code, /style=\{\{ '--TaskListTypography-width': `\$\{task\.progress\}%` \}\}/);
  assert.doesNotMatch(r.code, /as React\.CSSProperties|<\{ done: boolean \}>|as typeof/);
});

test("解析の結果の形（line、tag、loopDepth、raw）は、指定を付けても変わらない", () => {
  const src = inLoop("<Box key={task.id} sx={{ p: '12px', color: task.done ? '#999' : 'text.primary' }} />");
  const [plain] = engine.analyze(src, { useVars: "fallback" }).sites;
  const [dynamic] = engine.analyze(src, { useVars: "fallback", dynamicProps: true }).sites;
  for (const key of ["line", "tag", "loopDepth"]) assert.equal(dynamic[key], plain[key]);
  const shape = (site) => site.raw.map((r) => [r.kind, r.property, r.value, r.line]);
  assert.deepEqual(shape(dynamic), shape(plain));
  assert.deepEqual(shape(dynamic).map((r) => r.slice(0, 3)), [["length", "p", "12px"], ["color", "color", "#999"]]);
});

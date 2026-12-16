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
  assert.match(r.code, /<TaskListItemContainer key=\{task\.id\} done=\{Boolean\(task\.done\)\} \/>/);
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
  assert.match(r.code, /style=\{\{ '--TaskListItemContainer-width': `\$\{task\.progress\}%`, '--TaskListItemContainer-opacity': task\.opacity \} as React\.CSSProperties\}/);
  assert.match(r.code, /width: 'var\(--TaskListItemContainer-width\)',\n  opacity: 'var\(--TaskListItemContainer-opacity\)',/);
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
  assert.match(r.code, /style=\{\{ '--TaskListItemText-width': `\$\{task\.progress\}%` \}\}/);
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

test("部品の中で作った変数を要素に使っている箇所は、変換しない", () => {
  const src = `${HEAD}import A from './A';
import B from './B';
export function TaskList({ tasks }) {
  return (
    <Box>
      {tasks.map((task) => {
        const Icon = task.done ? A : B;
        return <Icon key={task.id} sx={{ p: 1, opacity: task.done ? 0.5 : 1 }} />;
      })}
    </Box>
  );
}
`;
  for (const dynamicProps of [false, true]) {
    const r = engine.migrate(src, { useVars: "fallback", dynamicProps });
    assert.equal(r.changed, false);
    assert.match(reasons(r), /<Icon> は関数の中で作った変数なので、ファイルの直下に置く styled の定義から参照できません/);
  }
  // 値が変わらない sx でも同じ（styled(Icon) がファイルの直下から Icon を参照できない）
  const plain = engine.migrate(src.replace("opacity: task.done ? 0.5 : 1", "m: 0"), { useVars: "fallback" });
  assert.equal(plain.changed, false);
  // 引数で受け取った部品（分割代入を含む）も、関数の中の変数
  const param = engine.migrate(`${HEAD}export function TaskList({ tasks, icon: Icon }) {\n  return <Box>{tasks.map((task) => <Icon key={task.id} sx={{ p: 1 }} />)}</Box>;\n}\n`, { useVars: "fallback" });
  assert.equal(param.changed, false);
  // importの無い断片（貼り付けたコードの一部）の部品は、これまでどおり変換する
  const fragment = engine.migrate("const A = () => items.map((i) => <Chip key={i} sx={{ p: 1 }} />);", { useVars: "fallback" });
  assert.equal(fragment.changed, true);
});

test("ファイルの中で定義した部品が対象のときは、定義をその後ろに置く", () => {
  const src = `${HEAD}import { styled } from '@mui/material/styles';
const Item = styled('li')({ display: 'flex' });
export function TaskList({ tasks }) {
  return <Box>{tasks.map((task) => <Item key={task.id} sx={{ p: 1 }} />)}</Box>;
}
`;
  const r = engine.migrate(src, { useVars: "fallback", placement: "afterImports" });
  assert.equal(r.changed, true);
  assert.ok(r.code.indexOf("const TaskListItem = styled(Item)") > r.code.indexOf("const Item = styled('li')"), r.code);
  assert.deepEqual(engine.checkSyntax(r.code), []);
});

// ここから下は、公式のデモを変換して型の検査にかけて見つかった書き方（dynamicProps に関係なく起きる）
const all = (src, opts = {}) => engine.migrate(src, { useVars: "fallback", placement: "bottom", typescript: true, scope: "all", ...opts });

test("画面の幅ごとの値だけがテーマを使うときも、定義は theme を受け取る", () => {
  for (const value of ["{ xs: 'none', sm: 'block' }", "['none', 'block']"]) {
    const r = all(`${HEAD}export function TaskList() {\n  return <Typography sx={{ display: ${value} }}>Tasks</Typography>;\n}\n`);
    assert.match(r.code, /styled\(Typography\)\(\(\{ theme \}\) => \(\{\n  display: 'none',\n  \[theme\.breakpoints\.up\('sm'\)\]: \{/);
  }
});

test("ファイルの読み込みの時点で使う要素の定義は、使う文の前に置く", () => {
  const src = `${HEAD}// 区切りの記号
const bullet = (
  <Box component="span" sx={{ mx: '2px' }}>
    •
  </Box>
);
const SIZE = 24;
const icons = ['a', 'b'].map((name) => <Box key={name} sx={{ width: SIZE }} />);
export function TaskList() {
  return <Typography sx={{ mb: 1.5 }}>{bullet}{icons}</Typography>;
}
`;
  const r = all(src);
  assert.deepEqual(engine.checkSyntax(r.code), []);
  const at = (text) => { const i = r.code.indexOf(text); assert.ok(i >= 0, `${text} が無い:\n${r.code}`); return i; };
  // コメントは元の文に付いたまま、定義はその前に入る
  assert.ok(at("const StyledLabel = styled('span')") < at("// 区切りの記号"));
  assert.ok(at("// 区切りの記号") < at("const bullet = ("));
  // 参照する定数（SIZE）より後ろ、使う文より前
  assert.ok(at("const SIZE = 24;") < at("const StyledNameContainer = styled('div')"));
  assert.ok(at("const StyledNameContainer = styled('div')") < at("const icons = "));
  // 関数の中で使う定義は、これまでどおり末尾
  assert.ok(at("export function TaskList()") < at("const TaskListText = styled(Typography)"));
  // import の直後に置く指定なら、どれも import の直後
  const top = all(src.replace("const SIZE = 24;\n", "").replace("width: SIZE", "width: 24"), { placement: "afterImports" });
  assert.ok(top.code.indexOf("const StyledLabel = styled('span')") < top.code.indexOf("const bullet = ("));
  assert.deepEqual(engine.checkSyntax(top.code), []);
  // import の無い断片でも、使う文の前に入る
  const fragment = all("const bullet = <Box sx={{ mx: '2px' }} />;\nexport const TaskList = () => <p>{bullet}</p>;\n", { placement: "afterImports" });
  assert.ok(fragment.code.indexOf("styled('div')") < fragment.code.indexOf("const bullet = "), fragment.code);
});

test("部品を包む関数（memo など）に渡した関数の中は、読み込みの時点では動かないものとして扱う", () => {
  const src = `${HEAD}import { memo } from 'react';\nconst SIZE = 24;\nexport const TaskRow = memo(() => <Box sx={{ width: SIZE }} />);\n`;
  const r = all(src);
  assert.ok(r.code.indexOf("export const TaskRow") < r.code.indexOf("styled('div')"), r.code);
});

test("同じファイルの定数のスプレッドは、sx と同じ解釈で定義に書き写す", () => {
  const src = `${HEAD}const panel = { bgcolor: 'background.paper', boxShadow: 24, pt: 2, width: 400 };
const styles = { card: { px: 4 } };
export function TaskList() {
  return (
    <Box>
      <Box sx={{ ...panel, width: 200 }} />
      <Box sx={{ ...styles.card, pl: 1 }} />
    </Box>
  );
}
`;
  const r = all(src);
  assert.match(r.code, /backgroundColor: \(theme\.vars \|\| theme\)\.palette\.background\.paper,\n  boxShadow: theme\.shadows\[24\],\n  paddingTop: theme\.spacing\(2\),\n  width: 200,\n\}\)\)/);
  // オブジェクトのスプレッドと同じく、同じ名前は最初の位置に、最後の値で残る
  assert.match(r.code, /paddingLeft: theme\.spacing\(1\),\n  paddingRight: theme\.spacing\(4\),\n\}\)\)/);
  assert.doesNotMatch(r.code, /\.\.\.panel|\.\.\.styles/);
  // 中身の分からないスプレッド（importしたもの）は、sxとstyledで読み方が違うので、理由を出して残す
  const imported = engine.analyze(`${HEAD}import { panel } from './styles';\nexport function TaskList() {\n  return <Box sx={{ ...panel, width: 200 }} />;\n}\n`, { useVars: "fallback" });
  assert.equal(imported.sites[0].status, "skip");
  assert.match(imported.sites[0].reasons.join(" / "), /スプレッド（\.\.\.panel）の中身が分かりません/);
});

test("xs〜xl 以外をキーにした値は変換せず、要素名のキーは入れ子のセレクタとして移す", () => {
  for (const value of ["{ '@': 'column', '@350': 'row' }", "{ mobile: 'column', laptop: 'row' }"]) {
    const r = all(`${HEAD}export function TaskList() {\n  return <Box sx={{ flexDirection: ${value} }} />;\n}\n`);
    assert.equal(r.changed, false);
    assert.match(reasons(r), /flexDirection の値が、xs〜xl 以外をキーにしたオブジェクトです/);
  }
  const nested = all(`${HEAD}export function TaskList() {\n  return <Box sx={{ span: { mt: 1 }, p: { xs: 1, md: 2 } }} />;\n}\n`);
  assert.match(nested.code, /span: \{\n    marginTop: theme\.spacing\(1\),\n  \},\n  padding: theme\.spacing\(1\),/);
});

test("型の引数を持つ MUI の部品には、元の部品の型を付け直す", () => {
  const src = (from) => `${HEAD}import Autocomplete from '${from}';\nexport function TaskList({ tasks }) {\n  return <Autocomplete sx={{ width: 300 }} options={tasks} renderInput={() => null} />;\n}\n`;
  assert.match(all(src("@mui/material/Autocomplete")).code, /styled\(Autocomplete\)\(\{\n  width: 300,\n\}\) as typeof Autocomplete;/);
  // JavaScript のファイルと、MUI 以外から読み込んだ同じ名前の部品には付けない
  assert.doesNotMatch(all(src("@mui/material/Autocomplete"), { typescript: false }).code, /as typeof/);
  assert.doesNotMatch(all(src("./Autocomplete")).code, /as typeof/);
  // 型を付け直すと足した props の型が消えるので、props が要る変換はしない
  const dynamic = engine.migrate(`${HEAD}import Autocomplete from '@mui/material/Autocomplete';\nexport function TaskList({ tasks }) {\n  return tasks.map((task) => <Autocomplete key={task.id} sx={{ opacity: task.done ? 0.5 : 1 }} options={[]} renderInput={() => null} />);\n}\n`, { useVars: "fallback", dynamicProps: true, typescript: true });
  assert.equal(dynamic.changed, false);
  assert.match(reasons(dynamic), /<Autocomplete> は型の引数を持つ部品なので、props を自動では足せません/);
});

test("テーマに足した色の名前（salmon.light）も、palette から読む形にする", () => {
  const r = all(`${HEAD}export function TaskList() {\n  return <Box sx={{ bgcolor: 'salmon.light', border: '1px solid brand.dark', color: 'tomato' }} />;\n}\n`);
  assert.match(r.code, /backgroundColor: \(theme\.vars \|\| theme\)\.palette\.salmon\.light,/);
  // border の文字列の中の色名は、sx もテーマから読まない。そのまま残す
  assert.match(r.code, /border: '1px solid brand\.dark',/);
  // 点の無い名前は CSS の色の名前として、そのまま残す
  assert.match(r.code, /color: 'tomato',/);
});

test("数値の border は、0 も sx と同じ「0px solid」にする", () => {
  // border: 0 と書くと線の種類が none になり、後ろの borderBottomWidth の線が出なくなる
  const r = all(`${HEAD}export function TaskList() {\n  return <Box sx={{ border: 0, borderBottomWidth: 2, borderLeft: 1 }} />;\n}\n`);
  assert.match(r.code, /border: '0px solid',\n  borderBottomWidth: 2,\n  borderLeft: '1px solid',/);
});

test("serverComponents のときは、'use client' の無いファイルを styled に移さず、理由を知らせる", () => {
  const body = `export function TaskList({ tasks }: { tasks: string[] }) {\n  return <>{tasks.map((t) => <Box key={t} sx={{ p: 2 }} />)}</>;\n}\n`;
  const server = all(`${HEAD}${body}`, { serverComponents: true });
  assert.equal(server.changed, false);
  assert.match(server.skipped[0].reasons[0], /^'use client' の無いファイルはサーバーコンポーネントになり得るので/);
  // 'use client' があれば変換する。指定が無ければ前と同じに変換する
  // 'use client' は先頭に残す（後ろに回ると効かない）
  assert.match(all(`'use client';\n${HEAD}${body}`, { serverComponents: true }).code, /^'use client';\n[\s\S]*= styled\('div'\)/);
  assert.match(all(`"use client"\n${HEAD}${body}`, { serverComponents: true }).code, /^"use client"\n[\s\S]*= styled\('div'\)/);
  assert.match(all(`${HEAD}${body}`).code, /= styled\('div'\)/);
});

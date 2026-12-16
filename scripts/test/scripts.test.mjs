// 変更行の検査と集中移行の状態管理を、一時的な git リポジトリで確かめる。
// 実行: node --test scripts/test/
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const FIXTURE = fs.readFileSync(path.join(ROOT, "engine/test/fixtures/task-list.input.tsx"), "utf8");

function run(cmd, args, cwd, env = {}) {
  return spawnSync(cmd, args, { cwd, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: cwd, ...env } });
}

function makeRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-"));
  fs.mkdirSync(path.join(dir, "src/components"), { recursive: true });
  fs.mkdirSync(path.join(dir, ".claude/mui-migrate"), { recursive: true });
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  fs.writeFileSync(path.join(dir, "src/components/TaskList.tsx"), FIXTURE);
  fs.writeFileSync(path.join(dir, ".claude/mui-migrate/config.json"), JSON.stringify({
    mode: "new",
    lintCommand: `node ${path.join(ROOT, "scripts/test/fake-eslint.mjs")}`,
    lintRules: ["mui-migrate/"],
  }));
  run("git", ["init", "-q", "-b", "main"], dir);
  run("git", ["-c", "user.name=t", "-c", "user.email=t@t", "add", "-A"], dir);
  run("git", ["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "init"], dir);
  return dir;
}

const check = (dir, ...args) => run(process.execPath, [path.join(ROOT, "scripts/check-changes.mjs"), ...args], dir);
const migration = (dir, ...args) => run(process.execPath, [path.join(ROOT, "scripts/migration.mjs"), ...args], dir);
const hook = (dir, file, env = {}) =>
  spawnSync(process.execPath, [path.join(ROOT, "hooks/post-edit.mjs")], {
    cwd: dir, encoding: "utf8", input: JSON.stringify({ session_id: "s", tool_input: { file_path: path.join(dir, file) } }),
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir, ...env },
  });

test("変更していないファイルは指摘しない", () => {
  const dir = makeRepo();
  assert.equal(check(dir).status, 0);
});

test("変更した行の直書きだけを指摘し、既存の直書きは無視する", () => {
  const dir = makeRepo();
  const f = path.join(dir, "src/components/TaskList.tsx");
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("<List sx={{ width: 1", "<List sx={{ color: '#123', width: 1"));
  const r = check(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /TaskList\.tsx:9 /);
  assert.doesNotMatch(r.stderr, /TaskList\.tsx:18 /); // 既存の直書き（18行目）は出ない
});

test("warn モードでは止めない、off では何もしない", () => {
  const dir = makeRepo();
  const f = path.join(dir, "src/components/TaskList.tsx");
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("<List sx={{ width: 1", "<List sx={{ color: '#123', width: 1"));
  const warn = check(dir, "--json");
  assert.equal(JSON.parse(warn.stdout).results.length, 1);
  assert.equal(check(dir).status, 1);
  assert.equal(run(process.execPath, [path.join(ROOT, "scripts/check-changes.mjs")], dir, { SX_MIGRATION_MODE: "warn" }).status, 0);
  assert.equal(run(process.execPath, [path.join(ROOT, "scripts/check-changes.mjs")], dir, { SX_MIGRATION_MODE: "off" }).status, 0);
});

test("新しいファイルのループ内 sx を指摘する（--staged）", () => {
  const dir = makeRepo();
  fs.writeFileSync(path.join(dir, "src/components/New.tsx"),
    "import { Box } from '@mui/material';\nexport const New = ({ xs }: any) => <>{xs.map((x: any) => <Box key={x} sx={{ p: 1 }} />)}</>;\n");
  run("git", ["add", "-A"], dir);
  const r = check(dir, "--staged");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /loop-sx/);
});

test("編集後のフックは変更行の違反を exit 2 で差し戻す", () => {
  const dir = makeRepo();
  const rel = "src/components/TaskList.tsx";
  const f = path.join(dir, rel);
  assert.equal(hook(dir, rel).status, 0);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("<List sx={{ width: 1", "<List sx={{ color: '#123', width: 1"));
  const r = hook(dir, rel);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /TaskList\.tsx:9 /);
  const t = hook(dir, rel, { SX_MIGRATION_MODE: "touched" });
  assert.equal(t.status, 2);
  assert.match(t.stderr, /変更していない繰り返し描画の sx/);
  const w = hook(dir, rel, { SX_MIGRATION_MODE: "warn" });
  assert.equal(w.status, 0);
  assert.match(w.stdout, /additionalContext/);
});

test("既存のループ内sxの値を変えただけなら差し戻さず、範囲外なら残して報告するよう伝える", () => {
  const dir = makeRepo();
  const rel = "src/components/TaskList.tsx";
  const f = path.join(dir, rel);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("py: 1.5,", "py: 2,"));
  const r = hook(dir, rel);
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(r.stderr, /loop-sx/);
  assert.match(JSON.parse(r.stdout).hookSpecificOutput.additionalContext, /13行目 <ListItem>.*依頼の範囲の外なら/s);
  assert.equal(check(dir).status, 0);
});

test("既存のループの中に新しく足したsxは、これまでどおり差し戻す", () => {
  const dir = makeRepo();
  const rel = "src/components/TaskList.tsx";
  const f = path.join(dir, rel);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("{t.name}</Typography>\n", "{t.name}</Typography>\n            <Box sx={{ p: 1 }} />\n"));
  const r = hook(dir, rel);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /TaskList\.tsx:22 \[loop-sx\]/);
});

// 1行で書いた既存のループ内sx（21行目の<Typography>）を変えたとき。フック・--staged・--rangeで同じ結果になること
const LINE21 = "<Typography sx={{ flex: 1, fontWeight: 'medium' }}>{t.name}</Typography>";
function judgeAll(dir, rel) {
  const hookResult = hook(dir, rel);
  run("git", ["add", "-A"], dir);
  const stagedResult = check(dir, "--staged");
  run("git", ["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "edit"], dir);
  const rangeResult = check(dir, "--range", "HEAD~1");
  return [hookResult, stagedResult, rangeResult];
}

for (const [name, after] of [
  ["値を変えた", "<Typography sx={{ flex: 1, fontWeight: 'bold' }}>{t.name}</Typography>"],
  ["同じ行の別の部分だけを変えた", "<Typography sx={{ flex: 1, fontWeight: 'medium' }}>{t.id}</Typography>"],
]) {
  test(`1行で書いた既存のループ内sxで、${name}だけなら差し戻さない（フック・--staged・--range）`, () => {
    const dir = makeRepo();
    const rel = "src/components/TaskList.tsx";
    const f = path.join(dir, rel);
    fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(LINE21, after));
    const [h, st, rg] = judgeAll(dir, rel);
    assert.equal(h.status, 0, h.stderr);
    assert.match(JSON.parse(h.stdout).hookSpecificOutput.additionalContext, /21行目 <Typography>/);
    assert.equal(st.status, 0, st.stderr);
    assert.equal(rg.status, 0, rg.stderr);
  });
}

test("既存のループ内sxと同じ行に新しく足したsxは、新しいほうだけを差し戻す（フック・--staged・--range）", () => {
  const dir = makeRepo();
  const rel = "src/components/TaskList.tsx";
  const f = path.join(dir, rel);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(LINE21, `${LINE21}<Box sx={{ p: 1 }} />`));
  for (const r of judgeAll(dir, rel)) {
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /TaskList\.tsx:21 \[loop-sx\] 繰り返し描画される <Box>/);
    assert.doesNotMatch(r.stderr, /\[loop-sx\] 繰り返し描画される <Typography>/);
  }
});

// 既存のループ内sxの隣の行に、同じ要素を新しく足す。変わっていない隣の要素を、足した要素の相手に選ばないこと
const NEW_TYPO = "<Typography sx={{ p: 1 }}>x</Typography>";
for (const [name, edit, line] of [
  ["次の行に足す", (src) => src.replace(LINE21, `${LINE21}\n            ${NEW_TYPO}`), 22],
  ["前の行に足す", (src) => src.replace(LINE21, `${NEW_TYPO}\n            ${LINE21}`), 21],
  ["離れた2か所を同時に変える", (src) => src.replace(LINE21, LINE21.replace("'medium'", "'bold'")).replace("color: '#fff' }}\n            />", `color: '#fff' }}\n            />\n            ${NEW_TYPO}`), 26],
]) {
  test(`既存のループ内sxの隣に同じ要素を足したら、足したほうを差し戻す: ${name}（フック・--staged・--range）`, () => {
    const dir = makeRepo();
    const rel = "src/components/TaskList.tsx";
    const f = path.join(dir, rel);
    fs.writeFileSync(f, edit(fs.readFileSync(f, "utf8")));
    for (const r of judgeAll(dir, rel)) {
      assert.notEqual(r.status, 0);
      const flagged = [...r.stderr.matchAll(/TaskList\.tsx:(\d+) \[loop-sx\]/g)].map((m) => Number(m[1]));
      assert.deepEqual(flagged, [line], r.stderr);
    }
  });
}

test("集中移行の状態: sync → next → set。ループ内 sx が残るファイルは確認済みにできない", () => {
  const dir = makeRepo();
  assert.equal(migration(dir, "sync").status, 0);
  const next = migration(dir, "next", "1");
  assert.match(next.stdout, /TaskList\.tsx/);
  assert.equal(migration(dir, "set", "src/components/TaskList.tsx", "excluded").status, 1); // 理由が無い
  assert.equal(migration(dir, "set", "src/components/TaskList.tsx", "verified").status, 1); // ループ内 sx が残る
  assert.equal(migration(dir, "set", "src/components/TaskList.tsx", "excluded", "外部ライブラリの都合").status, 0);
  const state = JSON.parse(fs.readFileSync(path.join(dir, ".claude/mui-migrate/migration.json"), "utf8"));
  assert.equal(state.files["src/components/TaskList.tsx"].status, "excluded");
});

// typescript 7 はJavaScriptのAPIを持たない。対象のプロジェクトが7系でも、同梱のtypescriptに切り替えて動くこと
test("対象のプロジェクトのtypescriptが対応外なら、同梱のものに切り替えて知らせる", async () => {
  const { loadTypescript, isSupported } = await import("../lib/typescript.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-ts7-"));
  fs.writeFileSync(path.join(dir, "package.json"), '{"name":"t","private":true}');
  const tsDir = path.join(dir, "node_modules/typescript");
  fs.mkdirSync(tsDir, { recursive: true });
  fs.writeFileSync(path.join(tsDir, "package.json"), '{"name":"typescript","version":"7.0.2","main":"index.js"}');
  fs.writeFileSync(path.join(tsDir, "index.js"), 'module.exports = { version: "7.0.2" };');
  const warnings = [];
  const ts = loadTypescript(dir, { warn: (m) => warnings.push(m) });
  assert.ok(isSupported(ts));
  assert.notEqual(ts.version, "7.0.2");
  assert.match(warnings[0], /7\.0\.2には対応していない/);
  assert.equal(isSupported({ version: "7.0.2" }), false);

  const r = run("node", [path.join(ROOT, "cli/mui-migrate.mjs"), "audit", "."], dir);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /対応していない/);
});

const cli = (dir, ...args) => run(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), ...args], dir);

test("init は設定を作り、すでにある設定は書き換えない", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-init-"));
  fs.mkdirSync(path.join(dir, "src"));
  fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules");
  const first = cli(dir, "init");
  assert.equal(first.status, 0, first.stderr);
  const file = path.join(dir, ".claude/mui-migrate/config.json");
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), {
    mode: "new", srcDir: "src", useVars: "fallback", tokens: { common: false, colors: {}, spacingUnit: 0 },
  });
  assert.equal(fs.readFileSync(path.join(dir, ".gitignore"), "utf8"), "node_modules\n.claude/mui-migrate/config.local.json\n.claude/tmp/\n");
  assert.match(first.stdout, /eslint-plugin\/index\.js/);

  fs.writeFileSync(file, JSON.stringify({ mode: "warn" }));
  const second = cli(dir, "init");
  assert.match(second.stdout, /すでにあります/);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), { mode: "warn" });
  assert.equal(fs.readFileSync(path.join(dir, ".gitignore"), "utf8").match(/config\.local\.json/g).length, 1);
});

test("convert は設定の tokens と useVars を使う", () => {
  const dir = makeRepo();
  fs.writeFileSync(path.join(dir, ".claude/mui-migrate/config.json"), JSON.stringify({ tokens: { colors: { "#1976d2": "primary.main" }, spacingUnit: 8 } }));
  fs.writeFileSync(path.join(dir, "src/components/Tags.tsx"), [
    "import { Box, Chip } from '@mui/material';",
    "export const Tags = ({ tags }: { tags: string[] }) => (",
    "  <Box sx={{ p: '16px', bgcolor: '#fff' }}>",
    "    {tags.map((t) => <Chip key={t} label={t} sx={{ color: '#1976d2', mr: '8px' }} />)}",
    "  </Box>",
    ");",
    "",
  ].join("\n"));
  const r = cli(dir, "convert", "src/components/Tags.tsx", "--write", "--no-format");
  assert.equal(r.status, 0, r.stderr);
  const out = fs.readFileSync(path.join(dir, "src/components/Tags.tsx"), "utf8");
  // 余白は tokens.spacingUnit で数値に、色は tokens.colors でパレットに。#fff は common を有効にしていないので残す
  assert.match(out, /<Box sx=\{\{ p: 2, bgcolor: '#fff' \}\}>/);
  assert.match(out, /color: \(theme\.vars \|\| theme\)\.palette\.primary\.main,\n  marginRight: theme\.spacing\(1\),/);
  // --vars を付けると theme.vars.palette
  fs.writeFileSync(path.join(dir, "src/components/Tags.tsx"), "export const Tags = ({ tags }) => tags.map((t) => <Chip key={t} sx={{ color: 'text.primary' }} />);\n");
  cli(dir, "convert", "src/components/Tags.tsx", "--write", "--no-format", "--vars");
  assert.match(fs.readFileSync(path.join(dir, "src/components/Tags.tsx"), "utf8"), /color: theme\.vars\.palette\.text\.primary,/);
});

test("convert は --lang en で、要約・理由・解説を英語で出し、日本語を混ぜない", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-lang-"));
  for (const name of ["TaskList", "StatusPanel", "SummaryCard"]) {
    fs.copyFileSync(path.join(ROOT, `sandbox/src/components/${name}.tsx`), path.join(dir, `${name}.tsx`));
  }
  const files = ["TaskList.tsx", "StatusPanel.tsx", "SummaryCard.tsx"];
  const en = cli(dir, "convert", ...files, "--lang", "en");
  assert.equal(en.status, 0, en.stderr);
  // 差分の行（コードの中身）を除いた、道具が書いた行だけを見る
  const own = en.stdout.split("\n").filter((l) => l && !/^(---|\+\+\+|[+\- ] |@@|  …)/.test(l) || /^  (Kept|Moved|Left|Note|Guide|Add)/.test(l));
  assert.ok(own.some((l) => /moved to styled .*\(dry run; add --write to write\)$/.test(l)), en.stdout);
  assert.ok(own.some((l) => /^  Left as is, line \d+ <Chip>: References the variable t/.test(l)), en.stdout);
  assert.ok(own.some((l) => /^  Guide: .*rules\/en\/loop-sx-to-styled\.md/.test(l)), en.stdout);
  for (const line of own) assert.doesNotMatch(line, /[぀-ヿ一-鿿]/, `日本語が残っています: ${line}`);
  // 環境変数でも同じ。指定が無ければ日本語のまま
  const env = run(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), "convert", "TaskList.tsx"], dir, { MUI_MIGRATE_LANG: "en" });
  assert.match(env.stdout, /Left as is, line/);
  assert.match(cli(dir, "convert", "TaskList.tsx").stdout, /残した\d+行目 <Chip>/);
  // --lang の値をファイルとして読まない
  assert.doesNotMatch(en.stderr, /ENOENT/);
});

test("similar は、同じ要素に同じ指定をしているものが2つ以上のファイルにあるときだけ候補に出す", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-similar-"));
  fs.mkdirSync(path.join(dir, "src"));
  const a = `import Box from '@mui/material/Box';\nimport { styled } from '@mui/material/styles';\nconst Row = styled('li')({ display: 'flex', gap: 8 });\nexport const A = () => <Box sx={{ p: 2, borderRadius: 1 }} />;\n`;
  // キーの順が違っても同じ指定として数える。変数を含む指定と、キーが1つの指定は数えない
  const b = `import Box from '@mui/material/Box';\nimport { styled } from '@mui/material/styles';\nconst Item = styled('li')({ gap: 8, display: 'flex' });\nexport const B = ({ n }) => <><Box sx={{ borderRadius: 1, p: 2 }} /><Box sx={{ p: n, m: 1 }} /><Box sx={{ m: 1 }} /></>;\n`;
  const c = `import Box from '@mui/material/Box';\nexport const C = ({ n }) => <Box sx={{ p: n, m: 1 }} />;\n`;
  fs.writeFileSync(path.join(dir, "src/A.tsx"), a);
  fs.writeFileSync(path.join(dir, "src/B.tsx"), b);
  fs.writeFileSync(path.join(dir, "src/C.tsx"), c);
  const r = cli(dir, "similar", "src", "--json");
  assert.equal(r.status, 0, r.stderr);
  const groups = JSON.parse(r.stdout);
  assert.deepEqual(groups.map((g) => [g.element, g.style, g.places.length]).sort(), [
    ["Box", "{ borderRadius: 1, p: 2 }", 2],
    ["li", '{ display: "flex", gap: 8 }', 2],
  ]);
  assert.match(cli(dir, "similar", "src").stdout, /同じ指定がある要素: 2組/);
});

test("similar --proposeは、sxの組を名前の付いたstyledの部品にした案を出し、元のファイルは書き換えない", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-similar-"));
  // 既定のsrcDir（src）と違うフォルダを指定して、指定が効くことも確かめる
  fs.mkdirSync(path.join(dir, "app"));
  const a = `import Typography from '@mui/material/Typography';\nexport const A = () => <Typography sx={{ color: 'text.secondary', fontSize: 12 }} />;\n`;
  const b = `import { Typography } from '@mui/material';\nimport { styled } from '@mui/material/styles';\n// styledの数はpxなので、sxの同じ文字とは別の組にする\nconst T = styled(Typography)({ fontSize: 12, color: 'text.secondary' });\nexport const B = () => <><T /><Typography sx={{ fontSize: 12, color: 'text.secondary' }} /></>;\n`;
  fs.writeFileSync(path.join(dir, "app/A.tsx"), a);
  fs.writeFileSync(path.join(dir, "app/B.tsx"), b);
  const r = JSON.parse(cli(dir, "similar", "app", "--propose", "--json").stdout);
  assert.deepEqual(r.items.map((i) => [i.name, i.places.length]), [["Text", 2]]);
  assert.match(r.code, /^import Typography from "@mui\/material\/Typography";/);
  assert.match(r.code, /export const Text = styled\(Typography\)\(\(\{ theme \}\) => \(\{\n  color: \(theme\.vars \|\| theme\)\.palette\.text\.secondary,\n  fontSize: 12,/);
  const out = path.join(dir, "app/shared.tsx");
  assert.equal(cli(dir, "similar", "app", "--propose", "--out", out).status, 0);
  assert.equal(fs.readFileSync(out, "utf8"), r.code);
  // 既にあるファイルには書かない
  assert.equal(cli(dir, "similar", "app", "--propose", "--out", out).status, 1);
  assert.equal(fs.readFileSync(path.join(dir, "app/A.tsx"), "utf8"), a);
});

test("Next.js の App Router では、'use client' の無いファイルを styled に移さず、フックも部品を分ける形を案内する", () => {
  const dir = makeRepo();
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ dependencies: { next: "15.0.0" } }));
  fs.mkdirSync(path.join(dir, "src/app"));
  const src = "import Box from '@mui/material/Box';\nexport const List = ({ xs }: { xs: string[] }) => <>{xs.map((x) => <Box key={x} sx={{ p: 1 }} />)}</>;\n";
  fs.writeFileSync(path.join(dir, "src/components/Server.tsx"), src);
  fs.writeFileSync(path.join(dir, "src/components/Client.tsx"), `'use client';\n${src}`);
  const server = cli(dir, "convert", "src/components/Server.tsx");
  assert.match(server.stdout, /変換する箇所がありません\n  残した2行目 <Box>: 'use client' の無いファイルは/);
  assert.match(cli(dir, "convert", "src/components/Client.tsx").stdout, /styledにした1か所/);
  // 設定で false にすれば、App Router でも前と同じに変換する
  fs.writeFileSync(path.join(dir, ".claude/mui-migrate/config.json"), JSON.stringify({ mode: "new", serverComponents: false }));
  assert.match(cli(dir, "convert", "src/components/Server.tsx").stdout, /styledにした1か所/);
  fs.writeFileSync(path.join(dir, ".claude/mui-migrate/config.json"), JSON.stringify({ mode: "new", lintCommand: `node ${path.join(ROOT, "scripts/test/fake-eslint.mjs")}`, lintRules: ["mui-migrate/"] }));
  const r = hook(dir, "src/components/Server.tsx");
  assert.equal(r.status, 2);
  assert.match(r.stderr, /サーバーコンポーネントでは styled を呼べません/);
  assert.doesNotMatch(hook(dir, "src/components/Client.tsx").stderr, /サーバーコンポーネント/);
});

test("'use client' の判定は、先頭のコメントを飛ばし、コメントの中の文字は数えず、長いコメントの列でも止まらない", async () => {
  const { hasUseClient } = await import("../lib/config.mjs");
  assert.equal(hasUseClient("// header\n/* note */\n'use client';\nimport x from 'x';"), true);
  assert.equal(hasUseClient('"use strict";\n"use client"'), true);
  assert.equal(hasUseClient("// 'use client' is required\nexport const a = 1;"), false);
  assert.equal(hasUseClient("import x from 'x';\n'use client';"), false);
  const start = Date.now();
  assert.equal(hasUseClient("/* h */\n".repeat(5000) + "import x from 'x';"), false);
  assert.ok(Date.now() - start < 200);
});

test("モノレポでは、ファイルに近い package.json の場所で App Router を見分ける", async () => {
  const { serverComponentsFor } = await import("../lib/config.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-mono-"));
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.mkdirSync(path.join(dir, "apps/web/src/app/tasks"), { recursive: true });
  fs.writeFileSync(path.join(dir, "apps/web/package.json"), JSON.stringify({ dependencies: { next: "15.0.0" } }));
  assert.equal(serverComponentsFor(dir, {}, "apps/web/src/app/tasks/page.tsx"), true);
  assert.equal(serverComponentsFor(dir, {}), false);
  assert.equal(serverComponentsFor(dir, { serverComponents: false }, "apps/web/src/app/tasks/page.tsx"), false);
});

test("audit --jsonとcheck --jsonは、パイプに出した大きい結果を最後まで書く", () => {
  const dir = makeRepo();
  // パイプの1回ぶん（64KB）を大きく超える結果にする
  for (let i = 0; i < 150; i++) fs.writeFileSync(path.join(dir, `src/components/Copy${i}.tsx`), FIXTURE);
  const audit = cli(dir, "audit", "src", "--json");
  assert.equal(audit.status, 0, audit.stderr);
  assert.ok(audit.stdout.length > 100_000, `出力は${audit.stdout.length}文字`);
  assert.equal(JSON.parse(audit.stdout).sites.length, JSON.parse(fs.readFileSync(path.join(dir, ".claude/tmp/sx-audit.json"), "utf8")).sites.length);

  const checked = check(dir, "--json");
  assert.equal(checked.status, 0, checked.stderr);
  assert.ok(checked.stdout.length > 100_000, `出力は${checked.stdout.length}文字`);
  assert.equal(JSON.parse(checked.stdout).results.length, 150);
});

test("auditの表は30行で切り、残りの件数と詳細の場所を出す", () => {
  const dir = makeRepo();
  const rows = Array.from({ length: 35 }, (_, i) => `    <Box sx={{ p: '${i + 1}px', mt: '4px' }} />`).join("\n");
  fs.writeFileSync(path.join(dir, "src/components/Many.tsx"), `import { Box } from '@mui/material';\nexport const Many = () => (\n  <>\n${rows}\n  </>\n);\n`);
  const r = cli(dir, "audit", "src");
  assert.equal(r.status, 0, r.stderr);
  const total = Number(/sx: (\d+) か所/.exec(r.stdout)[1]);
  assert.ok(total > 30, r.stdout);
  assert.match(r.stdout, new RegExp(`ほか${total - 30}件は\\.claude/tmp/sx-audit\\.jsonにあります`));
  const en = cli(dir, "audit", "src", "--lang", "en");
  assert.match(en.stdout, new RegExp(`${total - 30} more in \\.claude/tmp/sx-audit\\.json`));
});

test("convertに何も渡さないと、フォルダを渡せることとauditで場所が分かることを出す。ヘルプはauditが書くファイルを伝える", () => {
  const dir = makeRepo();
  const r = cli(dir, "convert", "--all");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /変換するファイルかフォルダを指定してください（例: mui-migrate convert src）/);
  assert.match(r.stderr, /mui-migrate audit/);
  assert.match(r.stderr, /--allは、ループの外のsxもstyledに移す指定です/);
  assert.match(cli(dir, "convert", "--all", "--lang", "en").stderr, /mui-migrate audit/);
  assert.match(cli(dir, "--help").stdout, /auditは、詳細を`\.claude\/tmp\/sx-audit\.json`に書きます/);
});

test("convert --allでループの外のsxを移したときは、ループの解説でなく1か所だけの調整の解説を出す", () => {
  const dir = makeRepo();
  fs.writeFileSync(path.join(dir, "src/components/Panel.tsx"), "import { Box } from '@mui/material';\nexport const Panel = () => <Box sx={{ display: 'flex', gap: 2 }} />;\n");
  const r = cli(dir, "convert", "src/components/Panel.tsx", "--all");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /styledにした1か所/);
  assert.doesNotMatch(r.stdout, /loop-sx-to-styled\.md/);
  assert.match(r.stdout, /one-off-sx\.md/);
  // ループの中のsxは、これまでどおりループの解説
  assert.match(cli(dir, "convert", "src/components/TaskList.tsx").stdout, /loop-sx-to-styled\.md/);
});

test("convert --writeは、変換の前からprettierの設定どおりでないファイルを整形しない", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-fmt-"));
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.mkdirSync(path.join(dir, "node_modules/.bin"), { recursive: true });
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.symlinkSync(path.join(ROOT, "node_modules/typescript"), path.join(dir, "node_modules/typescript"));
  // 偽のprettier: 「// unformatted」のあるファイルを整形前と見なし、--writeは先頭に印を足す
  const fake = "#!/usr/bin/env node\nconst fs = require('fs');\nconst [mode, file] = process.argv.slice(2);\nconst text = fs.readFileSync(file, 'utf8');\nif (mode === '--check') process.exit(text.includes('// unformatted') ? 1 : 0);\nfs.writeFileSync(file, '// formatted\\n' + text);\n";
  fs.writeFileSync(path.join(dir, "node_modules/.bin/prettier"), fake, { mode: 0o755 });
  const body = "import { Box } from '@mui/material';\nexport const List = ({ items }: { items: string[] }) => items.map((i) => <Box key={i} sx={{ p: 2, display: 'flex' }} />);\n";
  fs.writeFileSync(path.join(dir, "src/Clean.tsx"), body);
  fs.writeFileSync(path.join(dir, "src/Dirty.tsx"), `// unformatted\n${body}`);
  const r = cli(dir, "convert", "src/Clean.tsx", "src/Dirty.tsx", "--write");
  assert.equal(r.status, 0, r.stderr);
  assert.match(fs.readFileSync(path.join(dir, "src/Clean.tsx"), "utf8"), /^\/\/ formatted\n/);
  assert.doesNotMatch(fs.readFileSync(path.join(dir, "src/Dirty.tsx"), "utf8"), /\/\/ formatted/);
  assert.match(r.stdout, /src\/Clean\.tsx: .*prettier で整形しました/);
  assert.match(r.stdout, /src\/Dirty\.tsx: .*変換の前からprettierの設定どおりでないので、整形していません/);
});

// 表示の言語の切り替え。--lang en、環境変数 MUI_MIGRATE_LANG、設定の lang のどれでも英語になり、既定は日本語のまま
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { ESLint } from "eslint";
import tsParser from "@typescript-eslint/parser";
import plugin from "../../eslint-plugin/index.js";
import { RECIPES } from "../../modern/recipes.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const JA = /[ぁ-んァ-ヶ一-龠]/;
const SOURCE = "import Box from '@mui/material/Box';\nexport const List = ({ items }: { items: string[] }) => <Box>{items.map((t) => <Box key={t} sx={{ p: 2, color: '#333' }}>{t}</Box>)}</Box>;\n";

function project(config) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-lang-")));
  fs.mkdirSync(path.join(dir, "src"));
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  fs.writeFileSync(path.join(dir, "src", "List.tsx"), SOURCE);
  if (config) {
    fs.mkdirSync(path.join(dir, ".claude", "mui-migrate"), { recursive: true });
    fs.writeFileSync(path.join(dir, ".claude", "mui-migrate", "config.json"), JSON.stringify(config));
  }
  return dir;
}

function cli(dir, args, env = {}) {
  const clean = { ...process.env, CLAUDE_PROJECT_DIR: dir };
  delete clean.MUI_MIGRATE_LANG;
  return spawnSync(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), ...args], { cwd: dir, encoding: "utf8", env: { ...clean, ...env } });
}

test("auditは、--lang en・環境変数・設定のどれでも英語になり、何も無ければ日本語", () => {
  const dir = project();
  assert.match(cli(dir, ["audit", "src"]).stdout, /1 か所/);
  for (const r of [cli(dir, ["audit", "src", "--lang", "en"]), cli(dir, ["audit", "--lang", "en", "src"]), cli(dir, ["audit", "src"], { MUI_MIGRATE_LANG: "en" }), cli(project({ lang: "en" }), ["audit", "src"])]) {
    assert.match(r.stdout, /sx: 1 places \(1 files\)/);
    assert.doesNotMatch(r.stdout, JA);
  }
});

test("--lang enのenを、対象のフォルダとして読まない", () => {
  const dir = project({ srcDir: "src" });
  const r = cli(dir, ["audit", "--lang", "en"]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /sx: 1 places/);
});

test("環境変数と引数は設定より優先する（設定が英語でも日本語に戻せる）", () => {
  const dir = project({ lang: "en", srcDir: "src" });
  assert.match(cli(dir, ["audit", "src"], { MUI_MIGRATE_LANG: "ja" }).stdout, /1 か所/);
  // --lang ja の ja を、対象のフォルダとして読まない
  for (const args of [["audit", "--lang", "ja"], ["audit", "--lang=ja"]]) {
    const r = cli(dir, args);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /1 か所/);
  }
});

test("設定が既にあるとき、init --lang enは設定を書き換えず、足す行を知らせる", () => {
  const dir = project({ mode: "new" });
  const r = cli(dir, ["init", "--lang", "en"]);
  assert.match(r.stdout, /add "lang": "en" to \.claude\/mui-migrate\/config\.json/);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, ".claude/mui-migrate/config.json"), "utf8")), { mode: "new" });
});

test("init --lang enは、英語で案内し、設定にも言語を書く", () => {
  const dir = project();
  const r = cli(dir, ["init", "--lang", "en"]);
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(r.stdout, JA);
  assert.match(r.stdout, /check --staged/);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, ".claude/mui-migrate/config.json"), "utf8")).lang, "en");
  // 書いた設定で、次からは指定なしでも英語になる
  assert.doesNotMatch(cli(dir, ["audit", "src"]).stdout, JA);
});

test("checkの指摘が英語になる", () => {
  const dir = project({ mode: "new", lang: "en", lintCommand: "node -e \"process.exit(127)\"" });
  const git = (...args) => spawnSync("git", args, { cwd: dir, encoding: "utf8" });
  git("init", "-q", "-b", "main");
  fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules\n");
  fs.writeFileSync(path.join(dir, "src", "List.tsx"), "export const x = 1;\n");
  git("add", "-A");
  git("-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-qm", "init");
  fs.writeFileSync(path.join(dir, "src", "List.tsx"), SOURCE);
  const r = cli(dir, ["check"]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /problem\(s\) in the changed lines \(mode: new/);
  assert.match(r.stderr, /is rendered in a loop with sx/);
  assert.match(r.stderr, /'#333' is hard-coded/);
  assert.doesNotMatch(r.stderr, JA);
});

test("modernize --listが英語になり、どのレシピにも英語の説明がある", () => {
  for (const r of RECIPES) assert.ok(r.titleEn && r.complaintEn, r.id);
  const r = cli(project(), ["modernize", "--list", "--lang", "en"]);
  assert.match(r.stdout, /^flat\s+Shadows become outlines/m);
  assert.doesNotMatch(r.stdout, JA);
});

test("ESLintの指摘は、設定のlangで英語になり、無ければ日本語", async () => {
  const lint = async (dir) => {
    const eslint = new ESLint({
      cwd: dir,
      overrideConfigFile: true,
      overrideConfig: [{ files: ["**/*.tsx"], languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } }, ...plugin.configs.recommended }],
    });
    const [result] = await eslint.lintFiles([path.join(dir, "src", "List.tsx")]);
    return result.messages.map((m) => `${m.ruleId}: ${m.message}`);
  };
  const saved = process.env.MUI_MIGRATE_LANG;
  delete process.env.MUI_MIGRATE_LANG;
  try {
    const ja = await lint(project());
    assert.equal(ja.length, 2);
    for (const m of ja) assert.match(m, JA);
    const en = await lint(project({ lang: "en" }));
    assert.deepEqual(en, [
      "mui-migrate/no-loop-sx: <Box> is rendered in a loop with sx. Use styled instead (styles are computed once per item)",
      "mui-migrate/no-raw-sx-values: color: '#333' is a hard-coded colour. Use a theme value (theme.vars.palette.*)",
    ]);
  } finally {
    if (saved !== undefined) process.env.MUI_MIGRATE_LANG = saved;
  }
});

test("similar・upgrade-checkが英語になる（--lang enの位置を問わない）", () => {
  const dir = project();
  fs.writeFileSync(path.join(dir, "src", "Other.tsx"), SOURCE.replace("List", "Other"));
  for (const args of [["similar", "src", "--lang", "en"], ["upgrade-check", "--lang", "en", "src"], ["similar", "src", "--propose", "--lang", "en"], ["similar", "--propose", "--theme-prefix", "App", "src", "--lang", "en"]]) {
    const r = cli(dir, args);
    assert.equal(r.status, 0, `${args.join(" ")}: ${r.stderr}`);
    assert.doesNotMatch(r.stdout, JA, args.join(" "));
  }
  assert.match(cli(dir, ["upgrade-check", "src", "--lang", "en"]).stdout, /Elements \(Box\): 4 \(2 files\)/);
  assert.match(cli(dir, ["similar", "src", "--lang", "en"]).stdout, /2 places/);
  // --theme-prefixの値の誤りと、--proposeの付け忘れ
  for (const args of [["--propose", "--theme-prefix"], ["--propose", "--theme-prefix", "app"], ["--propose", "--theme-prefix", "MuiApp"], ["--theme-prefix", "App"]]) {
    const r = cli(dir, ["similar", "src", ...args, "--lang", "en"]);
    assert.equal(r.status, 2, args.join(" "));
    assert.match(r.stderr, /--theme-prefix/);
    assert.doesNotMatch(r.stderr, JA);
  }
});

test("compare-storybookの使い方の誤りが英語になる", () => {
  const r = cli(project(), ["compare-storybook", "--lang", "en"]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /^Usage: mui-migrate compare-storybook/);
});

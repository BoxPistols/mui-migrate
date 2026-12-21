// node --test scripts/test/icons.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { scanIcons, renderPage, fontToComponent, componentToFont, splitVariant, searchKey, shapesToSvg } from "../../skills/mui-icons/scripts/icons.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE = path.join(HERE, "fixtures/icons/example-app");
const SCRIPT = path.join(HERE, "../../skills/mui-icons/scripts/icons.mjs");

// フィクスチャを一時フォルダに写し、@mui/icons-materialの代わりに小さな定義を置く（実物の形はテストで問わない）
function project({ withPackage = true } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "mui-icons-"));
  fs.cpSync(FIXTURE, root, { recursive: true });
  if (withPackage) {
    const dir = path.join(root, "node_modules/@mui/icons-material");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: "@mui/icons-material", version: "9.6.0" }));
    for (const name of ["Add", "Delete", "DeleteOutlined", "ThreeDRotation", "Edit", "Menu", "SettingsRounded"]) {
      fs.writeFileSync(
        path.join(dir, `${name}.mjs`),
        `import createSvgIcon from "./utils/createSvgIcon.mjs";\nimport { jsx as _jsx } from "react/jsx-runtime";\nexport default createSvgIcon([_jsx("path", { d: "M0 0h${name.length}v1z", opacity: ".3" }, "0"), _jsx("circle", { cx: "12", cy: "12", r: "2" }, "1")], '${name}');\n`,
      );
    }
  }
  return root;
}

const byName = (r, name) => r.icons.find((i) => i.name === name);

test("フォントの名前と部品名を行き来できる（数字で始まる名前も）", () => {
  assert.equal(fontToComponent("add_circle"), "AddCircle");
  assert.equal(fontToComponent("3d_rotation"), "ThreeDRotation");
  assert.equal(fontToComponent("20mp"), "TwentyZeroMp");
  assert.equal(fontToComponent("30fps_select"), "ThirtyFpsSelect");
  assert.equal(fontToComponent("18_up_rating"), "EighteenUpRating");
  assert.equal(fontToComponent("360"), "ThreeSixty");
  assert.equal(fontToComponent("4g_plus_mobiledata"), "FourGPlusMobiledata");
  assert.equal(componentToFont("AddCircleOutline"), "add_circle_outline");
  assert.equal(componentToFont("ThreeDRotation"), null);
  // 語に直すのは先頭の数字だけ
  for (const [font, component] of [["filter_1", "Filter1"], ["signal_wifi_4_bar", "SignalWifi4Bar"], ["crop_16_9", "Crop169"], ["grid_3x3", "Grid3x3"], ["star_purple500", "StarPurple500"], ["add_a_photo", "AddAPhoto"], ["two_wheeler", "TwoWheeler"]]) {
    assert.equal(fontToComponent(font), component);
    assert.equal(componentToFont(component), font);
  }
  assert.deepEqual(splitVariant("DeleteOutlined"), { base: "Delete", variant: "Outlined" });
  assert.deepEqual(splitVariant("SettingsTwoTone"), { base: "Settings", variant: "TwoTone" });
  assert.deepEqual(splitVariant("Add"), { base: "Add", variant: "Filled" });
  assert.equal(searchKey("add_circle"), searchKey("AddCircle"));
});

test("importとフォントの書き方を同じアイコンにまとめ、書き方と変種の内訳を持つ", () => {
  const r = scanIcons(project());
  const add = byName(r, "Add");
  assert.equal(add.count, 3);
  assert.deepEqual(add.styles, { import: 1, font: 2 });
  assert.deepEqual(add.font, ["add"]);
  assert.equal(add.mixed.styles, true);
  assert.equal(add.mixed.variants, false);

  const del = byName(r, "Delete");
  assert.deepEqual(del.variants, { Filled: 1, Outlined: 2 });
  assert.equal(del.importName, "DeleteOutlined");
  assert.deepEqual(del.exists, { Outlined: true, Filled: true });
  assert.equal(del.mixed.variants, true);

  const rotation = byName(r, "ThreeDRotation");
  assert.deepEqual(rotation.styles, { import: 1, font: 1 });
  assert.equal(rotation.fontName, "3d_rotation");

  assert.equal(byName(r, "Settings").importName, "SettingsRounded");
  assert.equal(byName(r, "Edit").count, 1, "Icons.Editを数える");
  assert.deepEqual(byName(r, "NotARealIcon").exists, { Filled: false });
  assert.equal(r.summary.missing, 1);
  assert.deepEqual(byName(r, "Menu").locations, [{ file: "src/shell/AppHeader.tsx", line: 9, style: "import", variant: "Filled", group: "src/shell" }]);
});

test("名前を式で組み立てた箇所は数えず、ファイルと行を出す", () => {
  const r = scanIcons(project());
  assert.deepEqual(
    r.uncounted.map((u) => [u.file, u.line, u.reason]),
    [
      ["src/features/tasks/TaskRow.tsx", 6, "namespace"],
      ["src/features/tasks/TaskToolbar.tsx", 16, "font"],
    ],
  );
  assert.equal(r.summary.uncounted, 2);
});

test("独自のSVGアイコンを定義と使用箇所で数え、取れる形だけを持つ", () => {
  const r = scanIcons(project());
  const custom = Object.fromEntries(r.custom.map((c) => [c.name, c]));
  assert.deepEqual(Object.keys(custom).sort(), ["ShapeFromPropsIcon", "SyncDotIcon", "TaskBadgeIcon"]);
  assert.equal(custom.TaskBadgeIcon.kind, "createSvgIcon");
  assert.equal(custom.TaskBadgeIcon.count, 2, "export defaultは使用箇所に数えない");
  assert.deepEqual(custom.TaskBadgeIcon.shapes, [{ tag: "path", attrs: { d: "M4 4h16v16H4z" } }]);
  assert.equal(custom.SyncDotIcon.kind, "SvgIcon");
  assert.equal(custom.SyncDotIcon.count, 1, "別名のパスからのimportも、同じ名前の定義が1つなら結ぶ");
  assert.deepEqual(custom.SyncDotIcon.shapes, [{ tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } }]);
  assert.equal(custom.ShapeFromPropsIcon.shapes, null);
});

test("まとまりは既定でファイルのフォルダ、--group-depthで浅くできる", () => {
  assert.deepEqual(scanIcons(project()).groups.map((g) => g.name), ["src/features/tasks", "src/shell"]);
  assert.deepEqual(scanIcons(project(), { groupDepth: 1 }).groups.map((g) => g.name), ["src"]);
});

test("@mui/icons-materialが無ければ、形を描かず実在を未確認にする", () => {
  const r = scanIcons(project({ withPackage: false }));
  assert.equal(r.iconsMaterial, null);
  assert.deepEqual(byName(r, "Add").exists, { Filled: null });
  assert.equal(byName(r, "Add").shapes, null);
});

test("形は決めた要素と属性だけを通し、値をエスケープする", () => {
  const svg = shapesToSvg([{ tag: "path", attrs: { d: 'M0 0"/><script>alert(1)</script>', fillOpacity: ".3", onload: "x" } }, { tag: "script", attrs: { d: "x" } }]);
  assert.equal(svg, '<path d="M0 0&quot;/&gt;&lt;script&gt;alert(1)&lt;/script&gt;" fill-opacity=".3"/>');
});

test("HTMLは外のファイルを読まず、データと日英の文言を埋め込む", () => {
  const r = scanIcons(project());
  for (const lang of ["ja", "en"]) {
    const html = renderPage(r, { lang });
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.doesNotMatch(html, /<(script|link)[^>]+(src|href)=/, "外のファイルを読まない");
    assert.match(html, /M0 0h3v1z/, "Addの形を埋め込む");
    assert.doesNotMatch(html.slice(html.indexOf("const DATA")), /<\/script>(?![\s\S]*<\/body>)/);
  }
  assert.match(renderPage(r, { lang: "en" }), /Icons in use/);
});

test("コマンドとして動き、HTMLを書き出す", () => {
  const root = project();
  const out = path.join(root, "out.html");
  const run = spawnSync(process.execPath, [SCRIPT, root, "--out", out, "--lang", "en"], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /7 icons/);
  assert.ok(fs.existsSync(out));
  const json = spawnSync(process.execPath, [SCRIPT, root, "--json"], { encoding: "utf8", cwd: root });
  assert.equal(json.status, 0, json.stderr);
  assert.equal(JSON.parse(json.stdout).summary.icons, 7);
  assert.ok(!fs.existsSync(path.join(root, "mui-icons.html")), "--jsonだけならHTMLを書かない");
  const bad = spawnSync(process.execPath, [SCRIPT, path.join(root, "nothing")], { encoding: "utf8" });
  assert.equal(bad.status, 2);
});

// 1つのファイルを足したプロジェクトを読む
function scanWith(files) {
  const root = project();
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  return scanIcons(root);
}
const customOf = (r, name) => r.custom.find((c) => c.name === name);

test("同じ名前の引数や変数は、importしたアイコンの使用に数えない", () => {
  const r = scanWith({
    "src/Shadow.tsx": `import SaveIcon from '@mui/icons-material/Save';
import * as Icons from '@mui/icons-material';
import { Icon } from '@mui/material';
function label(SaveIcon: string) { return SaveIcon; }
function pick({ Icons }: any) { return Icons.Close; }
function own() { const Icon = 'i'; return <Icon>close</Icon>; }
function late() { if (true) { var SaveIcon = 1; } return SaveIcon; }
export const App = () => { const x = 1; return <SaveIcon />; };
`,
  });
  assert.deepEqual(byName(r, "Save").locations.map((l) => l.line), [8]);
  assert.equal(byName(r, "Close"), undefined);
});

test("名前空間の開始タグと終了タグは1回に数える", () => {
  const r = scanWith({ "src/Pair.tsx": `import * as Icons from '@mui/icons-material';\nexport const A = () => <Icons.Save></Icons.Save>;\n` });
  assert.equal(byName(r, "Save").count, 1);
});

test("独自のアイコンは、別の名前のdefault importと、複数の別名でも数える", () => {
  const r = scanWith({
    "src/Alias.tsx": `import Badge, { SyncDotIcon as A, SyncDotIcon as B } from './icons/TaskBadgeIcon';\nexport const X = () => <><Badge /><A /><B /></>;\n`,
    "src/icons/Inline.tsx": `import { createSvgIcon } from '@mui/material';\nexport default createSvgIcon(<path d="M1 1h1" />, 'InlineIcon');\n`,
    "src/UseInline.tsx": `import Other from './icons/Inline';\nexport const Y = () => <Other />;\n`,
  });
  assert.equal(customOf(r, "TaskBadgeIcon").count, 3);
  assert.equal(customOf(r, "SyncDotIcon").count, 3);
  assert.equal(customOf(r, "InlineIcon").count, 1);
});

test("外のパッケージの同じ名前の部品は、独自のアイコンに数えない", () => {
  const use = (src) => `import { TaskBadgeIcon } from '${src}';\nexport const X = () => <TaskBadgeIcon />;\n`;
  const r = scanWith({
    "package.json": JSON.stringify({ name: "example-app", dependencies: { "example-declared": "^1.0.0", "@example/icons": "workspace:*" } }),
    "node_modules/example-installed/package.json": "{}",
    "src/Declared.tsx": use("example-declared"),
    "src/Installed.tsx": use("example-installed/icons"),
    "src/Workspace.tsx": use("@example/icons"),
  });
  const files = customOf(r, "TaskBadgeIcon").locations.map((l) => l.file);
  assert.deepEqual(files.filter((f) => /^src\/[^/]+$/.test(f)), ["src/Workspace.tsx"]);
});

test("塗らない形と線だけの形を、塗った形にしない", () => {
  const r = scanWith({
    "src/icons/Line.tsx": `import { createSvgIcon } from '@mui/material';\nexport const LineIcon = createSvgIcon(<><path fill="none" d="M0 0h24v24H0z" /><path fill="none" stroke="#123456" strokeWidth="2" d="M4 4h9" /></>, 'Line');\n`,
  });
  assert.equal(
    shapesToSvg(customOf(r, "LineIcon").shapes),
    '<path fill="none" d="M0 0h24v24H0z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M4 4h9"/>',
  );
});

test("--outは、ソースやほかのファイルを上書きしない", () => {
  const root = project();
  const run = (out) => spawnSync(process.execPath, [SCRIPT, root, "--out", out], { encoding: "utf8" });
  const source = path.join(root, "src/shell/AppHeader.tsx");
  const link = path.join(root, "link.html");
  const page = path.join(root, "index.html");
  fs.symlinkSync(source, link);
  fs.writeFileSync(page, "<!doctype html><title>app</title>");
  for (const file of [source, link, page]) {
    const before = fs.readFileSync(file, "utf8");
    assert.equal(run(file).status, 2);
    assert.equal(fs.readFileSync(file, "utf8"), before);
  }
  const out = path.join(root, "icons.html");
  assert.equal(run(out).status, 0);
  assert.equal(run(out).status, 0, "前に書き出した一覧は書き直せる");
});

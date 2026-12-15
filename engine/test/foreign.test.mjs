// MUI以外の部品に書いたsxを、styledに移さないことの検査。
// styled(部品)は指定をclassNameで渡すので、sxだけを受け取る部品では指定が届かなくなる（型の検査は通る）
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const engine = require("../engine.js")(require("typescript"));

const status = (head, tag, opts = {}) => {
  const site = engine.analyze(`${head}\nexport function TaskList() { return <${tag} sx={{ mt: 1 }} />; }`, { scope: "all", ...opts }).sites.at(-1);
  return site.status === "skip" ? `残す: ${site.reasons.join(" / ")}` : "移す";
};

const MOVED = [
  ["@mui/materialの部品", "import Box from '@mui/material/Box';", "Box"],
  ["@mui/materialから名前で読んだ部品", "import { Box } from '@mui/material';", "Box"],
  ["別名で読んだ@muiの部品", "import { Button as MuiButton } from '@mui/material';", "MuiButton"],
  ["@mui/labの部品", "import { TabPanel } from '@mui/lab';", "TabPanel"],
  ["@mui/x-date-pickersの部品", "import { DatePicker } from '@mui/x-date-pickers';", "DatePicker"],
  ["@mui/icons-materialのアイコン", "import AddIcon from '@mui/icons-material/Add';", "AddIcon"],
  ["同じファイルでstyledで作った部品", "import Box from '@mui/material/Box';\nimport { styled } from '@mui/material/styles';\nconst Row = styled(Box)({ display: 'flex' });", "Row"],
  ["同じファイルでstyledのテンプレートで作った部品", "import { styled } from '@mui/material/styles';\nconst Row = styled('div')`display: flex;`;", "Row"],
  ["どこから来たか書いていない部品（貼り付けたコードの断片）", "", "Box"],
];

const KEPT = [
  ["ライブラリの部品", "import { TextField } from 'example-admin';", "TextField", "'example-admin'"],
  ["ライブラリの部品の中の部品", "import { DataTable } from 'example-admin';", "DataTable.Col", "'example-admin'"],
  ["ほかのファイルから読んだ自作の部品", "import AvatarField from './AvatarField';", "AvatarField", "'./AvatarField'"],
  ["名前空間で読んだライブラリの部品", "import * as Admin from 'example-admin';", "Admin.TextField", "'example-admin'"],
  ["同じファイルの関数の部品", "import Avatar from '@mui/material/Avatar';\nfunction AvatarField({ sx }) { return <Avatar sx={sx} />; }", "AvatarField", "このファイル"],
  ["同じファイルの矢印関数の部品", "import Avatar from '@mui/material/Avatar';\nconst AvatarField = ({ sx }) => <Avatar sx={sx} />;", "AvatarField", "このファイル"],
];

for (const [name, head, tag] of MOVED) {
  test(`移す: ${name}`, () => assert.equal(status(head, tag), "移す"));
}

for (const [name, head, tag, from] of KEPT) {
  test(`残す: ${name}`, () => {
    const s = status(head, tag);
    assert.match(s, /^残す: /);
    assert.ok(s.includes("MUI以外の部品"), s);
    assert.ok(s.includes(from), s);
  });
}

test("設定のstyledTargetsに名前を書いた部品は移す", () => {
  assert.equal(status("import { TextField } from 'example-admin';", "TextField", { styledTargets: ["TextField"] }), "移す");
  assert.equal(status("import { DataTable } from 'example-admin';", "DataTable.Col", { styledTargets: ["DataTable.Col"] }), "移す");
  assert.match(status("import { TextField } from 'example-admin';", "TextField", { styledTargets: ["NumberField"] }), /^残す/);
});

test("残した部品のsxは、変換後のコードにそのまま残る", () => {
  const src = "import AvatarField from './AvatarField';\nexport function TaskList() { return <AvatarField sx={{ mt: 1 }} />; }";
  const out = engine.migrate(src, { scope: "all" });
  assert.equal(out.code, src);
  assert.equal(out.skipped.length, 1);
});

test("関数の中で作った部品と、引数で受け取った部品は、ファイルの直下のstyledから参照できないので残す", () => {
  const inside = {
    矢印関数: "const Row = ({ sx }) => <Avatar sx={sx} />;",
    関数宣言: "function Row({ sx }) { return <Avatar sx={sx} />; }",
    styledで作った部品: "const Row = styled(Avatar)({ margin: 0 });",
  };
  for (const [name, def] of Object.entries(inside)) {
    const src = `import Avatar from '@mui/material/Avatar';\nimport { styled } from '@mui/material/styles';\nexport function TaskList({ items }) {\n  ${def}\n  return items.map((i) => <Row key={i} sx={{ mt: 1 }} />);\n}\n`;
    for (const scope of ["loop", "all"]) {
      const site = engine.analyze(src, { scope }).sites.find((s) => s.tag === "Row");
      assert.equal(site.status, "skip", `${name}（${scope}）`);
      assert.match(site.reasons.join(""), /関数の中で作った変数/, `${name}（${scope}）`);
    }
  }
  const param = "export function TaskList({ items, Item }) {\n  return items.map((i) => <Item key={i} sx={{ mt: 1 }} />);\n}\n";
  assert.equal(engine.analyze(param, { scope: "all" }).sites[0].status, "skip");
});

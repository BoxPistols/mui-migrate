// sxだけを受け取る部品にstyled()をかぶせると、指定が画面に届かないことを、実際に描いて確かめる。
// MUI以外の部品のsxを移さない理由の裏づけ。MUIの入っている場所（visual-test/node_modules）が無ければ飛ばす
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const base = fileURLToPath(new URL("../../visual-test/", import.meta.url));
const installed = fs.existsSync(`${base}node_modules/@mui/material`);
const require = createRequire(`${base}package.json`);

test("sxだけを受け取る部品にstyledをかぶせると、指定が届かない", { skip: !installed && "visual-test/node_modulesがありません" }, () => {
  const React = require("react");
  const { renderToString } = require("react-dom/server");
  const Avatar = require("@mui/material/Avatar").default;
  const { styled } = require("@mui/material/styles");
  const h = React.createElement;

  // sxだけを受け取り、classNameを受け取らない部品
  const SxOnly = ({ sx }) => h(Avatar, { sx });
  // classNameも受け取る部品
  const WithClassName = ({ sx, className }) => h(Avatar, { sx, className });

  // 指定の入った規則のクラスが、描いた要素のclassに付いているかを見る（規則そのものは、届かなくても書き出される）
  const reaches = (html) => {
    const rules = [...html.matchAll(/\.([\w-]+)\{[^}]*margin-top:37px/g)].map((m) => m[1]);
    const classes = html.match(/<div class="([^"]*)"/)[1].split(" ");
    return rules.some((r) => classes.includes(r));
  };
  const viaSx = renderToString(h(SxOnly, { sx: { marginTop: "37px" } }));
  const viaStyled = renderToString(h(styled(SxOnly)({ marginTop: "37px" })));
  const viaStyledWithClassName = renderToString(h(styled(WithClassName)({ marginTop: "37px" })));

  assert.equal(reaches(viaSx), true, "sxで書いた指定は届く");
  assert.equal(reaches(viaStyled), false, "styledに移すと、classNameを受け取らない部品には届かない");
  assert.equal(reaches(viaStyledWithClassName), true, "classNameを受け取る部品には届く");
});

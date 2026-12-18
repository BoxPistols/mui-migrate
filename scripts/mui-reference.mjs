#!/usr/bin/env node
// MUI公式のドキュメント（Material UI、MITライセンス）の日本語訳を、原文と突き合わせて検査する。
//   node scripts/mui-reference.mjs snapshot --upstream <mui/material-uiのdocs/data/material> --api <APIのページを置いたフォルダ>
//       原文の構成（見出し・デモの印・コード・リンク・表）を zenn/reference/upstream/pages.json に、
//       デモのコードを zenn/reference/upstream/demos.json に写す。原文の文章そのものは写さない
//   node scripts/mui-reference.mjs check [id ...]   訳（zenn/reference/ja/<id>.md）が原文の構成と合っているかを確かめる
//   node scripts/mui-reference.mjs status           訳し終えたページの数を区分ごとに出す
// 訳すときの決まりは zenn/reference/README.md
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const REF = path.join(ROOT, "zenn", "reference");
const PAGES = path.join(REF, "upstream", "pages.json");
const DEMOS = path.join(REF, "upstream", "demos.json");

const sha = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);
// 原文の題や見出しには、改行しない空白（U+00A0）が混じる。見た目が同じなので、比べるときは普通の空白として扱う
const plain = (s) => (s ?? "").replace(/\u00a0/g, " ");
const noEmoji = (s) => s.replace(/[\p{Extended_Pictographic}\ufe0f]/gu, "").replace(/\s+/g, " ").trim();

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// 先頭の front matter を外し、key: value を取り出す
function splitFrontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].replace(/^(['"])(.*)\1$/, "$2");
  }
  return { meta, body: text.slice(m[0].length) };
}

// 表の1行をセルに分ける（\| は区切りにしない）
const cells = (line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((c) => c.trim());

// 訳と原文で同じでなければならないものを取り出す
export function fingerprint(source, { api = false } = {}) {
  const { body } = splitFrontMatter(plain(source));
  const fp = { headings: [], markers: [], fences: [], callouts: [], links: [], codes: [], rows: [] };
  const lines = body.split("\n");
  let fence = null;
  let prose = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const open = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (open && open[2][0] === fence.mark[0] && open[2].length >= fence.mark.length && !open[3].trim()) {
        fp.fences.push(`${fence.lang}:${sha(fence.body.join("\n"))}`);
        fence = null;
      } else fence.body.push(line.slice(Math.min(fence.indent, line.length - line.trimStart().length)));
      continue;
    }
    if (open) {
      fence = { mark: open[2], lang: open[3].trim(), indent: open[1].length, body: [] };
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) fp.headings.push({ level: h[1].length, text: h[2].trim() });
    else if (/^\s*\{\{.*\}\}\s*$/.test(line)) fp.markers.push(line.trim());
    else if (/^\s*:::(info|warning|success|error)\b/.test(line)) fp.callouts.push(line.trim().split(/\s/)[0]);
    else if (api && /^\s*\|/.test(line) && !/^\s*\|[\s:|-]+\|\s*$/.test(line) && !/^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? "")) {
      // 原文の表は、型の中の | で列がずれ、後ろに空の列が付くことがある。空の列を除いた最後の列を説明として扱う
      const row = cells(line);
      while (row.length && !row[row.length - 1]) row.pop();
      // 型の中の | は、訳ではエスケープしてつなぎ直す。比べるときは区切りの書き方の違いを無視する
      fp.rows.push(row.slice(0, -1).join("|").replace(/\\\|/g, "|").replace(/\s*\|\s*/g, "|"));
    }
    prose.push(line);
  }
  const flat = prose.join("\n");
  // 表の中の説明以外の列は rows で確かめるので、APIのページではインラインコードを見ない
  for (const m of flat.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) fp.links.push(m[1]);
  if (!api) for (const m of flat.matchAll(/(?<!`)`([^`\n]+)`(?!`)/g)) fp.codes.push(m[1]);
  fp.links.sort();
  fp.codes = [...new Set(fp.codes)].sort();
  return fp;
}

// 訳から、この本で足した注釈（:::annot 〜 :::）を外す
export const stripAnnotations = (text) => text.replace(/^:::annot[^\n]*\n[\s\S]*?\n:::[ \t]*$/gm, "");

const jaPath = (id) => path.join(REF, "ja", `${id}.md`);

export function loadPages() {
  return JSON.parse(fs.readFileSync(PAGES, "utf8"));
}

// 1ページを検査して、違いを文で返す（空なら合っている）
export function checkPage(page) {
  const file = jaPath(page.id);
  if (!fs.existsSync(file)) return ["訳がありません"];
  const raw = fs.readFileSync(file, "utf8");
  const errors = [];
  const { meta } = splitFrontMatter(raw);
  if (!meta.title) errors.push("先頭に title がありません");
  if (noEmoji(plain(meta.original)) !== noEmoji(page.title)) errors.push(`original が原文の題と違います（原文: ${page.title}）`);
  const fp = fingerprint(stripAnnotations(raw), { api: page.section === "api" });
  const up = page.fp;
  if (fp.headings.length !== up.headings.length) errors.push(`見出しの数が違います（原文 ${up.headings.length}、訳 ${fp.headings.length}）`);
  for (let i = 0; i < Math.min(fp.headings.length, up.headings.length); i++) {
    // 原文の見出しの絵文字は、訳に入れない（文章の検査が見出しの絵文字を止める）。比べるときは外す
    const a = { ...up.headings[i], text: noEmoji(up.headings[i].text) };
    const b = { ...fp.headings[i], text: noEmoji(fp.headings[i].text) };
    if (a.level !== b.level || !(b.text === a.text || b.text.endsWith(`（${a.text}）`))) {
      errors.push(`見出し${i + 1}: 原文「${"#".repeat(a.level)} ${a.text}」に対して訳「${"#".repeat(b.level)} ${b.text}」。訳は原文と同じか「日本語（${a.text}）」の形にする`);
      break;
    }
  }
  const same = (name, label, match = (x, y) => x === y) => {
    if (fp[name].length === up[name].length && up[name].every((x, i) => match(x, fp[name][i]))) return;
    const rest = [...fp[name]];
    const missing = up[name].filter((x) => {
      const at = rest.findIndex((y) => match(x, y));
      if (at < 0) return true;
      rest.splice(at, 1);
      return false;
    });
    errors.push(`${label}が原文と違います（原文 ${up[name].length}、訳 ${fp[name].length}）${missing.length ? `。訳に無いもの: ${missing.slice(0, 5).join(" / ")}` : `。順番か、訳にだけあるもの: ${rest.slice(0, 5).join(" / ")}`}`);
  };
  same("markers", "デモなどの印（{{...}}）");
  same("fences", "コードのブロック");
  same("callouts", "注意書き（:::info など）");
  same("links", "リンク先");
  // 原文の説明の中に | があると、説明の前半までが「説明以外の列」に入る（getItemAriaLabelの'first' | 'last'など）。
  // そのままだと説明を訳せないので、訳の列（名前・型・既定値）が原文の行の先頭と合っていればよいことにする
  same("rows", "表の、説明以外の列", (x, y) => x === y || (y.split("|").length >= 3 && x.startsWith(`${y}|`)));
  const lost = up.codes.filter((c) => !fp.codes.includes(c));
  if (lost.length) errors.push(`インラインコードが訳にありません: ${lost.slice(0, 8).map((c) => `\`${c}\``).join(" ")}${lost.length > 8 ? ` ほか${lost.length - 8}個` : ""}`);
  if (/\*\*/.test(stripFences(raw))) errors.push("太字（**）を使っています");
  return errors;
}

const stripFences = (text) => text.replace(/^(\s*)(`{3,}|~{3,})[\s\S]*?^\1\2[ \t]*$/gm, "");

function snapshot(upstream, apiDir) {
  const pages = [];
  const demos = {};
  for (const file of walk(upstream).filter((f) => f.endsWith(".md")).sort()) {
    const rel = path.relative(upstream, file).replace(/\\/g, "/");
    const text = fs.readFileSync(file, "utf8");
    const { meta, body } = splitFrontMatter(text);
    const fp = fingerprint(text);
    const h1 = fp.headings.find((h) => h.level === 1);
    const dir = path.dirname(file);
    for (const marker of fp.markers) {
      const m = marker.match(/"demo":\s*"([^"]+)"/);
      if (!m) continue;
      const base = m[1].replace(/\.(js|tsx)$/, "");
      const key = `${path.dirname(rel)}/${base}`;
      const tsx = path.join(dir, `${base}.tsx`);
      const js = path.join(dir, `${base}.js`);
      const src = fs.existsSync(tsx) ? tsx : fs.existsSync(js) ? js : null;
      if (!src) continue;
      const preview = `${src}.preview`;
      demos[key] = { lang: src.endsWith(".tsx") ? "tsx" : "jsx", code: fs.readFileSync(src, "utf8"), ...(fs.existsSync(preview) ? { preview: fs.readFileSync(preview, "utf8") } : {}) };
    }
    pages.push({
      id: rel.replace(/\.md$/, ""),
      section: rel.split("/")[0],
      title: h1 ? h1.text : meta.title ?? rel,
      components: meta.components ? meta.components.split(",").map((s) => s.trim()).filter(Boolean) : [],
      meta: Object.fromEntries(["materialDesign", "waiAria", "githubSource", "githubLabel"].filter((k) => meta[k]).map((k) => [k, meta[k]])),
      lines: body.split("\n").length,
      fp,
    });
  }
  for (const file of fs.readdirSync(apiDir).filter((f) => f.endsWith(".md")).sort()) {
    const text = fs.readFileSync(path.join(apiDir, file), "utf8");
    const fp = fingerprint(text, { api: true });
    pages.push({ id: `api/${file.replace(/\.md$/, "")}`, section: "api", title: fp.headings[0]?.text ?? file, components: [], meta: {}, lines: text.split("\n").length, fp });
  }
  fs.mkdirSync(path.dirname(PAGES), { recursive: true });
  fs.writeFileSync(PAGES, JSON.stringify(pages, null, 1) + "\n");
  fs.writeFileSync(DEMOS, JSON.stringify(demos, null, 1) + "\n");
  console.log(`${pages.length}ページ、デモ${Object.keys(demos).length}個を写しました`);
}

function main() {
  const [cmd, ...args] = process.argv.slice(2);
  const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : "");
  if (cmd === "snapshot") return snapshot(path.resolve(value("--upstream")), path.resolve(value("--api")));
  const pages = loadPages();
  if (cmd === "status") {
    const by = {};
    for (const p of pages) {
      by[p.section] ??= { all: 0, done: 0, ok: 0 };
      by[p.section].all++;
      if (fs.existsSync(jaPath(p.id))) {
        by[p.section].done++;
        if (!checkPage(p).length) by[p.section].ok++;
      }
    }
    for (const [s, v] of Object.entries(by)) console.log(`${s}: ${v.all}ページ中、訳あり${v.done}、検査を通過${v.ok}`);
    return;
  }
  if (cmd === "check") {
    const targets = args.length ? pages.filter((p) => args.includes(p.id)) : pages.filter((p) => fs.existsSync(jaPath(p.id)));
    const unknown = args.filter((id) => !pages.some((p) => p.id === id));
    if (unknown.length) console.error(`原文に無いid: ${unknown.join(", ")}`);
    let bad = unknown.length;
    for (const p of targets) {
      const errors = checkPage(p);
      if (!errors.length) continue;
      bad++;
      console.error(`${p.id}\n${errors.map((e) => `  - ${e}`).join("\n")}`);
    }
    console.log(bad ? `${targets.length}ページ中、${bad}ページに違いがあります` : `${targets.length}ページは原文の構成と合っています`);
    process.exit(bad ? 1 : 0);
  }
  console.error("使い方: node scripts/mui-reference.mjs snapshot|check|status");
  process.exit(2);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

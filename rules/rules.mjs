// rules/*.md の解説を読み、変換の結果（変更・注意・残した理由・違反）を、どの解説に当たるかに結びつける。
// 画面（visual-test）・CLI・Hook がここだけを使い、同じ解説を出す
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const RULES_DIR = dirname(fileURLToPath(import.meta.url));

// 先頭の --- で囲んだ部分を読む。値は1行の文字列と、「- 見出し | URL」の並びだけを扱う
function parseFrontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  let listKey = null;
  for (const line of m[1].split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      const [label, url] = item[1].split(" | ").map((s) => s.trim());
      meta[listKey].push({ label, url });
      continue;
    }
    const kv = line.match(/^([a-z]+):\s*(.*)$/);
    if (!kv) continue;
    if (kv[2] === "") {
      listKey = kv[1];
      meta[listKey] = [];
    } else {
      listKey = null;
      meta[kv[1]] = kv[2].replace(/^'(.*)'$/, "$1");
    }
  }
  return { meta, body: text.slice(m[0].length) };
}

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    // 解説どうしのリンク（start.md）は、GitHubではファイルを、画面では同じページの解説を開く
    .replace(/\[([^\]]+)\]\(([a-z0-9-]+)\.md\)/g, '<a href="#guide/$2">$1</a>');
}

const cells = (row) => row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

// 「| 見出し | … |」の行が続いたものを表にする。2行目は区切りの行
function renderTable(rows) {
  const [head, , ...body] = rows.map(cells);
  const th = head.map((c) => `<th scope="col">${inline(c)}</th>`).join("");
  const tr = body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("");
  return `<div class="table-scroll"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

// 解説で使う書き方（段落・箇条書き・番号つきの並び・コード・小見出し・リンク・表）だけをHTMLにする
// highlightを渡すと、コードの囲みの中身をその関数が返すHTMLにする（検査の画面の色付け用）。nullを返した囲みはそのまま出す
export function renderMarkdown(md, { highlight } = {}) {
  const out = [];
  const lines = md.split("\n");
  let para = [];
  let list = [];
  let ordered = false;
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(""))}</p>`);
    if (list.length) out.push(`<${ordered ? "ol" : "ul"}>${list.map((li) => `<li>${inline(li)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`);
    para = [];
    list = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      flush();
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i]);
      const colored = highlight ? highlight(code.join("\n"), fence[1]) : null;
      out.push(`<pre class="snippet"><code>${colored ?? escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i]);
      i--;
      out.push(renderTable(rows));
      continue;
    }
    const h = line.match(/^(#{3,4})\s+(.*)$/);
    if (h) {
      flush();
      out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`);
      continue;
    }
    const li = line.match(/^(?:- |(\d+)\. )(.*)$/);
    if (li) {
      if (para.length || (list.length && ordered !== !!li[1])) flush();
      ordered = !!li[1];
      list.push(li[2]);
      continue;
    }
    if (line.trim() === "") {
      flush();
      continue;
    }
    if (list.length) flush();
    para.push(line.trim());
  }
  flush();
  return out.join("\n");
}

// 「## 見出し」で区切った節に分ける
function sections(body, opts) {
  const parts = [];
  let current = null;
  for (const line of body.split("\n")) {
    const h = line.match(/^## (.*)$/);
    if (h) {
      current = { heading: h[1].trim(), markdown: "" };
      parts.push(current);
    } else if (current) {
      current.markdown += line + "\n";
    }
  }
  return parts.map((p) => ({ ...p, headingHtml: inline(p.heading), markdown: p.markdown.trim(), html: renderMarkdown(p.markdown, opts) }));
}

export function loadRules(dir = RULES_DIR, opts = {}) {
  const rules = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md")) {
    const { meta, body } = parseFrontMatter(readFileSync(join(dir, f), "utf8"));
    if (!meta.id) continue;
    rules[meta.id] = { id: meta.id, title: meta.title, summary: meta.summary, visible: meta.visible, refs: meta.refs ?? [], file: join(dir, f), sections: sections(body, opts) };
  }
  // 読む順（sx を残すか → styled にするか → 値の直し → テーマ）。一覧に無いものは末尾
  const ordered = {};
  for (const id of RULE_ORDER) if (rules[id]) ordered[id] = rules[id];
  return { ...ordered, ...rules };
}

const RULE_ORDER = [
  "start",
  "one-off-sx",
  "loop-sx-to-styled",
  "dynamic-sx-in-loop",
  "typography-variant",
  "palette-mode-apply-styles",
  "raw-color-token",
  "raw-length-spacing",
  "theme-variants",
  "theme-override",
  "icons",
  "qa",
];

// エンジンの変換の記録（文字列）から、当たる解説を決める。文言はエンジン（engine/engine.js）の changes / notes / reasons に合わせる
export function ruleForChange(text) {
  if (/^typography:/.test(text)) return "typography-variant";
  if (/palette\.mode/.test(text)) return "palette-mode-apply-styles";
  if (/common\.(white|black)|直書きの色|→ '(?:divider|[a-z]+\.[\w.]+)'$/.test(text)) return "raw-color-token";
  if (/: '-?[\d.]+px' → -?[\d.]+$/.test(text)) return "raw-length-spacing";
  return "one-off-sx";
}

export function ruleForStep(step) {
  if (step.kind !== "styled") return null;
  // ループの外のsxをstyledにするのは、利用者が--all（scope: "all"）で選んだとき。ループの解説は当たらない
  return step.loopDepth === 0 ? "one-off-sx" : "loop-sx-to-styled";
}

export function ruleForSkipReason(text) {
  if (/変数 .* を参照|配列の sx|三項演算子で切り替える|同じ見た目のまま styled に移せません|CSS 変数を自動では足せません|props を自動では足せません|variants に移すと見た目が変わります/.test(text)) return "dynamic-sx-in-loop";
  if (/palette/.test(text)) return "palette-mode-apply-styles";
  return null;
}

// Hook と check の違反の種類（scripts/lib/check.mjs と ESLint の規則の名前）
export function ruleForViolation(kind, detail = "") {
  if (kind === "loop-sx" || /no-loop-sx$/.test(kind)) return "loop-sx-to-styled";
  if (kind === "raw-value" || /no-raw-sx-values$/.test(kind)) {
    // 色の値（#、rgb、hsl、色の名前）でなければ長さとみなす
    return /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|color|bgcolor|border.*Color|fill|stroke/i.test(detail) ? "raw-color-token" : "raw-length-spacing";
  }
  if (kind === "theme-override") return "theme-override";
  return null;
}

// CLI と Hook で1行に添える形。公式のページは先頭の1つだけ出す
export function ruleLine(rules, id) {
  const r = rules[id];
  if (!r) return "";
  const ref = r.refs[0] ? `  公式: ${r.refs[0].url}` : "";
  return `解説: ${r.title}（${r.file}）${ref}`;
}

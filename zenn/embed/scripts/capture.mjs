#!/usr/bin/env node
// 公式のデモをブラウザで描き、Zenn の html-embed に載せる HTML と CSS を取り出す。
//
//   node scripts/capture.mjs                     すべてのデモ
//   node scripts/capture.mjs components/buttons  id がこの文字で始まるデモだけ
//   node scripts/capture.mjs --shots <フォルダ> … 元の画面と埋め込みの画面を画像で残す
//
// Zenn の埋め込みは button・文字の入力欄・select・textarea・form を消し、外部の画像と JavaScript を止める
// （zenn-markdown-html の utils/html-embed.ts と、埋め込み用のページの CSP）。
// そのため、消される要素を見た目の同じ span や div に置き換え、画像は中に持てる絵に差し替える。
// 置き換えたあとの HTML を、Zenn と同じ変換と同じ土台のページで描き直し、元の画面と画素ごとに比べる。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import zennMarkdown from "zenn-markdown-html";
import { bookDemos, loadDemos } from "./extract.mjs";
import { lightOnly, shrink } from "./shrink.mjs";

const markdownToHtml = zennMarkdown.default ?? zennMarkdown;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const DIST = path.join(ROOT, "dist");
const OUT = path.resolve(ROOT, "..", "reference", "embeds");

const ORIGIN = "http://localhost:4173";
// Zenn の本文の幅（PCで約700px）
const WIDTH = 700;
// html-embed のコードブロック1つの上限（zenn-markdown-html の HTML_EMBED_MAX_BYTES）
export const MAX_BYTES = 50 * 1024;
// 元の画面と違う画素の割合が、これを超えたデモは載せない
export const MAX_DIFF = 0.01;
// 小さくした見本と元の見本は、同じ画面になるはず。違う画素がこの割合を超えたら、小さくした見本は使わない
const SAME = 0.0002;
const WORKERS = 6;

// Zenn の埋め込み用のページ（https://embed.zenn.studio/html、2026-12-10 取得）の土台の CSS
const EMBED_BASE_CSS =
  'html,body{margin:0;padding:0;overflow:hidden;background:transparent}body{font-family:-apple-system,BlinkMacSystemFont,"Hiragino Kaku Gothic ProN","Hiragino Sans",Meiryo,sans-serif}#html-embed-root{display:flow-root;overflow:auto}';
// 同じページの CSP から、表示に効く部分（画像は data: と Zenn に上げたものだけ、外部への通信はなし）
const EMBED_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src data:";

// 写真の代わりに置く絵。公式のデモの写真は MIT ライセンスの対象と確かめられないので、本には載せない
export const PLACEHOLDER_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill="#c5d3e0"/><circle cx="118" cy="34" r="13" fill="#eef3f8"/><path d="M0 120 48 62l30 34 22-24 60 48z" fill="#8fa5ba"/></svg>';
const PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(PLACEHOLDER_SVG)}`;

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };

// ブラウザの中で動かす。#root の中を、Zenn の埋め込みで消されない形に置き換えて、HTML と CSS を返す
function serializeInPage({ placeholder }) {
  const root = document.querySelector("#root");

  // 置き換える前後で見た目が変わらないように比べる指定
  const PROPS = [
    "display", "box-sizing", "font-family", "font-size", "font-weight", "font-style", "line-height", "letter-spacing",
    "text-align", "text-transform", "text-indent", "white-space", "color", "background-color", "cursor", "vertical-align",
    "padding-top", "padding-right", "padding-bottom", "padding-left",
    "margin-top", "margin-right", "margin-bottom", "margin-left",
    "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
    "border-top-style", "border-right-style", "border-bottom-style", "border-left-style",
    "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
    "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
    "align-items", "justify-content", "flex-direction", "outline-style", "overflow-x", "overflow-y",
  ];
  const DROP_ATTRS = new Set(["type", "value", "placeholder", "name", "disabled", "readonly", "required", "autocomplete", "form", "size", "maxlength", "minlength", "min", "max", "step", "rows", "cols", "multiple", "tabindex", "inputmode", "autofocus", "spellcheck", "autocapitalize"]);

  const snapshot = (el) => {
    const style = getComputedStyle(el);
    return Object.fromEntries(PROPS.map((prop) => [prop, style.getPropertyValue(prop)]));
  };

  // 見えない要素か（消しても画面が変わらないか）
  const invisible = (el) => {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return style.display === "none" || style.visibility === "hidden" || style.opacity === "0" || rect.width <= 1 || rect.height <= 1 || style.clipPath === "inset(50%)" || style.clip === "rect(0px, 0px, 0px, 0px)";
  };
  const outOfFlow = (el) => ["absolute", "fixed"].includes(getComputedStyle(el).position) || getComputedStyle(el).display === "none";

  // 要素を別のタグに置き換え、見た目の違う指定だけを style に足す
  const swap = (el, tag, { text, extra } = {}) => {
    const before = snapshot(el);
    const next = document.createElement(tag);
    for (const attr of el.attributes) if (!DROP_ATTRS.has(attr.name) && !attr.name.startsWith("on")) next.setAttribute(attr.name, attr.value);
    if (text === undefined) next.append(...el.childNodes);
    else if (text instanceof Node) next.append(text);
    else next.textContent = text;
    el.replaceWith(next);
    const after = snapshot(next);
    for (const prop of PROPS) if (before[prop] !== after[prop]) next.style.setProperty(prop, before[prop]);
    for (const [prop, value] of Object.entries(extra ?? {})) next.style.setProperty(prop, value);
    return next;
  };

  // 入力欄の幅が、入力欄そのものの大きさ（size 属性）で決まっているか
  const intrinsicWidth = (el) => {
    const width = el.getBoundingClientRect().width;
    const size = el.getAttribute("size");
    el.setAttribute("size", "1");
    const changed = Math.abs(el.getBoundingClientRect().width - width) > 0.5;
    if (size === null) el.removeAttribute("size");
    else el.setAttribute("size", size);
    return changed ? width : null;
  };

  for (const el of [...root.querySelectorAll("script, noscript, template, iframe, object, embed, video, audio, link, meta")]) el.remove();

  for (const el of [...root.querySelectorAll("input")]) {
    const type = (el.getAttribute("type") ?? "text").toLowerCase();
    if (type === "checkbox" || type === "radio") {
      // 残る要素。いまの選択の状態を属性に書く
      el.toggleAttribute("checked", el.checked);
      el.removeAttribute("value");
      el.removeAttribute("name");
      continue;
    }
    if (type === "hidden" || (invisible(el) && outOfFlow(el))) {
      el.remove();
      continue;
    }
    const fixed = intrinsicWidth(el);
    const rect = el.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(el).paddingLeft) + parseFloat(getComputedStyle(el).paddingRight);
    const border = parseFloat(getComputedStyle(el).borderLeftWidth) + parseFloat(getComputedStyle(el).borderRightWidth);
    const contentBox = getComputedStyle(el).boxSizing === "content-box";
    let content = type === "password" ? "•".repeat(el.value.length) : el.value;
    let node = content;
    if (!el.value && el.placeholder) {
      const style = getComputedStyle(el, "::placeholder");
      if (style.opacity !== "0") {
        node = document.createElement("span");
        node.textContent = el.placeholder;
        node.style.opacity = style.opacity;
        if (style.color !== getComputedStyle(el).color) node.style.color = style.color;
      } else node = "";
    }
    const extra = { overflow: "hidden", "white-space": "nowrap" };
    if (fixed !== null) {
      extra.width = `${Math.round((contentBox ? rect.width - padding - border : rect.width) * 100) / 100}px`;
      extra["max-width"] = "100%";
    }
    if (getComputedStyle(el).display === "inline-block" || getComputedStyle(el).display === "inline") {
      // 素の入力欄。高さは行の高さで決まらないので書く
      extra.display = "inline-block";
      extra.height = `${Math.round((contentBox ? rect.height - parseFloat(getComputedStyle(el).paddingTop) - parseFloat(getComputedStyle(el).paddingBottom) - parseFloat(getComputedStyle(el).borderTopWidth) - parseFloat(getComputedStyle(el).borderBottomWidth) : rect.height) * 100) / 100}px`;
    }
    swap(el, "span", { text: node, extra });
  }

  for (const el of [...root.querySelectorAll("textarea")]) {
    if (invisible(el) && outOfFlow(el)) {
      el.remove();
      continue;
    }
    let node = el.value;
    if (!el.value && el.placeholder) {
      const style = getComputedStyle(el, "::placeholder");
      node = "";
      if (style.opacity !== "0") {
        node = document.createElement("span");
        node.textContent = el.placeholder;
        node.style.opacity = style.opacity;
      }
    }
    const rect = el.getBoundingClientRect();
    const fixed = intrinsicWidth(el);
    const extra = { "white-space": "pre-wrap", "overflow-wrap": "break-word" };
    if (fixed !== null && getComputedStyle(el).boxSizing === "border-box") extra.width = `${Math.round(rect.width * 100) / 100}px`;
    swap(el, "div", { text: node, extra });
  }

  for (const el of [...root.querySelectorAll("select")]) {
    if (invisible(el) && outOfFlow(el)) {
      el.remove();
      continue;
    }
    const rect = el.getBoundingClientRect();
    const text = [...el.selectedOptions].map((option) => option.textContent).join(", ");
    const extra = { overflow: "hidden", "white-space": "nowrap" };
    if (getComputedStyle(el).boxSizing === "border-box" && !/100%/.test(el.style.width)) extra["min-width"] = `${Math.round(Math.min(rect.width, 240) * 100) / 100}px`;
    swap(el, "span", { text, extra });
  }

  for (const el of [...root.querySelectorAll("button")]) {
    const next = swap(el, "span");
    if (!next.hasAttribute("role")) next.setAttribute("role", "button");
  }
  for (const el of [...root.querySelectorAll("form")]) swap(el, "div");
  for (const el of [...root.querySelectorAll("option, optgroup, datalist")]) el.remove();

  // 画像は外から読み込めないので、中に持てる絵に差し替える
  for (const el of [...root.querySelectorAll("img")]) {
    if (!/^data:/.test(el.getAttribute("src") ?? "")) el.setAttribute("src", placeholder);
    el.removeAttribute("srcset");
    el.removeAttribute("loading");
  }
  for (const el of [...root.querySelectorAll("[style*='url(']")]) {
    el.setAttribute("style", el.getAttribute("style").replace(/url\((?!["']?data:)[^)]*\)/g, `url("${placeholder}")`));
  }
  for (const el of [...root.querySelectorAll("[contenteditable]")]) el.removeAttribute("contenteditable");
  for (const el of [...root.querySelectorAll("a[href], area[href]")]) el.removeAttribute("href");

  const html = root.innerHTML;

  // ---- CSS ----
  const classes = new Set();
  for (const el of root.querySelectorAll("[class]")) for (const name of el.classList) classes.add(name);

  const minify = (text) =>
    text
      .replace(/\s*\{\s*/g, "{")
      .replace(/;\s*\}/g, "}")
      .replace(/\s*\}\s*/g, "}")
      .replace(/;\s+/g, ";")
      .replace(/:\s+/g, ":")
      .replace(/,\s+/g, ",")
      .replace(/url\((?!["']?data:)[^)]*\)/g, `url("${placeholder}")`);

  // Emotion のクラスだけを指すセレクタで、そのクラスがどの要素にも無い規則は要らない
  const selectorUsed = (selectorText) =>
    selectorText.split(",").some((selector) => {
      const names = selector.match(/\.css-[\w-]+/g);
      return !names || names.every((name) => classes.has(name.slice(1)));
    });

  const variables = []; // { selector, declarations: Map }
  const rules = [];
  const keyframes = new Map();

  const visit = (rule, into) => {
    if (rule instanceof CSSStyleRule) {
      if (!selectorUsed(rule.selectorText)) return;
      const vars = new Map();
      const rest = [];
      for (const name of rule.style) {
        if (name.startsWith("--")) vars.set(name, rule.style.getPropertyValue(name).trim());
      }
      if (vars.size > 0) {
        // 変数を並べた規則。使う変数だけを残すので、ほかの指定と分けて持つ
        const clone = rule.cssText.replace(/--[\w-]+\s*:\s*[^;]*;?/g, "");
        const body = clone.slice(clone.indexOf("{") + 1, clone.lastIndexOf("}")).trim();
        variables.push({ selector: rule.selectorText, declarations: vars, rest: body, into });
        void rest;
        return;
      }
      into.push(minify(rule.cssText));
    } else if (rule instanceof CSSKeyframesRule) {
      keyframes.set(rule.name, minify(rule.cssText));
    } else if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule || rule instanceof CSSContainerRule || rule instanceof CSSLayerBlockRule) {
      const inner = [];
      for (const child of rule.cssRules) visit(child, inner);
      if (inner.length > 0) {
        const head = rule.cssText.slice(0, rule.cssText.indexOf("{")).trim();
        into.push(`${head}{${inner.join("")}}`);
      }
    } else if (rule instanceof CSSFontFaceRule || rule instanceof CSSImportRule) {
      // 外のフォントは読み込めない
    } else {
      into.push(minify(rule.cssText));
    }
  };
  // 書かれたとおりの CSS（Emotion が <style> に1つずつ書いた規則）を、余分な区切りだけ除いて使う
  const raw = (text) => text.replace(/;\s*\}/g, "}").replace(/url\((?!["']?data:)[^)]*\)/g, `url("${placeholder}")`).trim();
  const hasVariables = (rule) => rule instanceof CSSStyleRule && [...rule.style].some((name) => name.startsWith("--"));
  const anyUsed = (rule) => (rule instanceof CSSStyleRule ? selectorUsed(rule.selectorText) : rule.cssRules ? [...rule.cssRules].some(anyUsed) : true);
  for (const sheet of document.styleSheets) {
    let list;
    try {
      list = sheet.cssRules;
    } catch {
      continue;
    }
    const text = sheet.ownerNode instanceof HTMLStyleElement ? sheet.ownerNode.textContent : "";
    const only = list.length === 1 ? list[0] : null;
    if (only && text && !hasVariables(only) && !(only instanceof CSSKeyframesRule) && !(only instanceof CSSFontFaceRule) && !(only instanceof CSSImportRule)) {
      if (anyUsed(only)) rules.push(raw(text));
      continue;
    }
    for (const rule of list) visit(rule, rules);
  }

  // 使っている変数だけを残す（変数の値が別の変数を使うこともあるので、増えなくなるまで繰り返す）
  const used = new Set();
  const scan = (text) => {
    let grew = false;
    for (const match of text.matchAll(/var\(\s*(--[\w-]+)/g)) {
      if (!used.has(match[1])) {
        used.add(match[1]);
        grew = true;
      }
    }
    return grew;
  };
  scan(html);
  scan(rules.join(""));
  scan([...keyframes.values()].join(""));
  for (const block of variables) scan(block.rest);
  for (let grew = true; grew; ) {
    grew = false;
    for (const block of variables) for (const [name, value] of block.declarations) if (used.has(name) && scan(value)) grew = true;
  }
  const variableRules = [];
  for (const block of variables) {
    const kept = [...block.declarations].filter(([name]) => used.has(name)).map(([name, value]) => `${name}:${value}`);
    const body = [...kept, block.rest && minify(block.rest).replace(/;$/, "")].filter(Boolean).join(";");
    if (body) variableRules.push(`${block.selector}{${body}}`);
  }

  const css = variableRules.join("") + rules.join("");
  const usedKeyframes = [...keyframes].filter(([name]) => new RegExp(`\\b${name}\\b`).test(css + html)).map(([, text]) => text);
  const rect = root.getBoundingClientRect();
  return { html, css: css + usedKeyframes.join(""), height: Math.ceil(rect.height) };
}

// Zenn と同じ変換にかけ、埋め込みのページに渡される HTML を得る
async function throughZenn(block) {
  const out = await markdownToHtml(`\`\`\`html-embed\n${block}\n\`\`\`\n`, { embedOrigin: "https://embed.zenn.studio", htmlEmbed: true });
  const match = out.match(/data-content="([^"]*)"/);
  if (!match) return { error: out.replace(/<[^>]+>/g, "").trim().slice(0, 120) || "埋め込みに変換されませんでした" };
  return { html: decodeURIComponent(match[1]) };
}

// 埋め込みのページと同じ土台で描くページ
const embedPage = (content, theme) =>
  `<!DOCTYPE html><html lang="ja" data-theme="${theme}" style="color-scheme:${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${EMBED_BASE_CSS}</style></head><body><div id="html-embed-root" role="region">${content}</div></body></html>`;

function diffRatio(a, b) {
  const left = PNG.sync.read(a);
  const right = PNG.sync.read(b);
  if (left.width !== right.width || Math.abs(left.height - right.height) > 1) {
    return { ratio: 1, note: `大きさが違う（${left.width}×${left.height} と ${right.width}×${right.height}）` };
  }
  // 高さの1pxの違いは、小数の高さの丸め方の違い。上から同じ高さぶんを比べる
  const height = Math.min(left.height, right.height);
  const crop = (png) => png.data.subarray(0, png.width * height * 4);
  const count = pixelmatch(crop(left), crop(right), null, left.width, height, { threshold: 0.1 });
  return { ratio: count / (left.width * height) };
}

// 地の色とほとんど同じ色の文字（読めない文字）を探す。ページの中で動く。
// 入れ子のテーマの明るい箱の中で、文字がページの色（ダークでは白）を継ぐと起きる。画像の比較では、ダークの見た目の誤りは見つからない
function faintTextInPage(limit) {
  const parse = (value) => {
    const m = value.match(/^rgba?\(([^)]+)\)$/) ?? value.match(/^color\(srgb ([^)]+)\)$/);
    if (!m) return null;
    const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.some(Number.isNaN)) return null;
    const scale = value.startsWith("color(") ? 255 : 1;
    return { r: parts[0] * scale, g: parts[1] * scale, b: parts[2] * scale, a: parts[3] ?? 1 };
  };
  const over = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
  const luminance = ({ r, g, b }) => {
    const f = (v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const found = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.nodeValue.trim();
    const element = node.parentElement;
    if (!text || !element || element.closest("style, script")) continue;
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    if (rect.width <= 1 || rect.height <= 1 || style.visibility === "hidden" || style.display === "none") continue;
    // 外側から順に地の色を重ねる。画像やグラデーションの上の文字は判定しない
    const chain = [];
    for (let e = element; e; e = e.parentElement) chain.unshift(e);
    let background = { r: 255, g: 255, b: 255, a: 1 };
    let unknown = false;
    let opacity = 1;
    for (const e of chain) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage !== "none") unknown = true;
      const color = parse(cs.backgroundColor);
      if (!color) unknown = true;
      else if (color.a > 0) {
        background = over(color, background);
        if (color.a === 1) unknown = false;
      }
      opacity *= Number(cs.opacity);
    }
    const color = parse(style.color);
    // opacity が 0 の文字（OutlinedInput の枠の切り欠きを作る legend など）は、わざと見えなくしてある
    if (unknown || !color || opacity === 0) continue;
    const shown = over({ ...color, a: color.a * opacity }, background);
    const [hi, lo] = [luminance(shown), luminance(background)].sort((a, b) => b - a);
    if ((hi + 0.05) / (lo + 0.05) < limit) found.push(text.slice(0, 40));
  }
  return [...new Set(found)].slice(0, 5);
}

// 読めない文字とみなすコントラスト比。無効の部品（比は2.5前後）は残し、地と同じ色の文字だけを拾う
const FAINT = 1.4;

async function main() {
  const args = process.argv.slice(2);
  let shots = null;
  const prefixes = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--shots") shots = path.resolve(args[++i]);
    else prefixes.push(args[i]);
  }
  const { usable } = loadDemos();
  const ids = [...usable.map(([id]) => id), ...bookDemos()].filter((id) => prefixes.length === 0 || prefixes.some((prefix) => id.startsWith(prefix)));
  if (shots) fs.mkdirSync(shots, { recursive: true });

  const indexFile = path.join(OUT, "index.json");
  const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")) : {};
  const pages = new Map(); // 埋め込みの確認用のページの中身

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: WIDTH, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === ORIGIN && url.pathname.startsWith("/__embed/")) {
      const body = pages.get(url.pathname) ?? "";
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", headers: { "content-security-policy": EMBED_CSP }, body });
    }
    if (url.origin === ORIGIN) {
      const file = path.join(DIST, url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname));
      if (!file.startsWith(DIST) || !fs.existsSync(file)) {
        // 公式のサイトの中の画像（/static/images/…）も、同じ絵で返す
        if (route.request().resourceType() === "image") return route.fulfill({ status: 200, contentType: "image/svg+xml", body: PLACEHOLDER_SVG });
        return route.fulfill({ status: 404, body: "" });
      }
      return route.fulfill({ status: 200, contentType: MIME[path.extname(file)] ?? "application/octet-stream", body: fs.readFileSync(file) });
    }
    // 外の画像は、どれも同じ絵で返す（描いた結果が通信の状態で変わらないようにする）
    if (route.request().resourceType() === "image") return route.fulfill({ status: 200, contentType: "image/svg+xml", body: PLACEHOLDER_SVG });
    return route.abort();
  });

  const queue = [...ids];
  const results = {};
  let done = 0;

  const work = async () => {
    const page = await context.newPage();
    for (let id = queue.shift(); id; id = queue.shift()) {
      const entry = { status: "ok" };
      try {
        await page.goto(`${ORIGIN}/index.html?demo=${encodeURIComponent(id)}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__demo, null, { timeout: 15000 });
        const state = await page.evaluate(() => window.__demo);
        if (state.status !== "ok") throw new Error(`描けませんでした: ${state.message ?? state.status}`);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(350);
        const root = page.locator("#root");
        const original = await root.screenshot({ animations: "disabled", caret: "hide" });
        const data = await page.evaluate(serializeInPage, { placeholder: PLACEHOLDER });
        const plain = `${data.html}<style>${data.css}</style>`;
        entry.height = data.height;
        const key = `/__embed/${encodeURIComponent(id)}`;
        // 見本を、Zenn の変換を通して埋め込みのページと同じ土台で描く
        const render = async (content, theme) => {
          pages.set(key, embedPage(content, theme));
          await page.goto(`${ORIGIN}${key}`, { waitUntil: "load" });
          await page.waitForTimeout(100);
          return page.locator("#html-embed-root").screenshot({ animations: "disabled", caret: "hide" });
        };
        const faint = async (content, theme) => {
          await render(content, theme);
          return page.evaluate(faintTextInPage, FAINT);
        };
        // 小さくした見本を先に試す。元の見本と、ライトでもダークでも同じ画面になるときだけ使う
        let parts = data;
        let block = plain;
        let zenn = Buffer.byteLength(plain) > MAX_BYTES ? { error: "50KBを超えます" } : await throughZenn(plain);
        let embedded = zenn.error ? null : await render(zenn.html, "light");
        const reduced = shrink(data.html, data.css);
        const small = `${reduced.html}<style>${reduced.css}</style>`;
        const zennSmall = Buffer.byteLength(small) > MAX_BYTES ? { error: "50KBを超えます" } : await throughZenn(small);
        if (!zennSmall.error) {
          const light = await render(zennSmall.html, "light");
          // 元の見本が50KBを超えていて比べられないときは、元の画面とだけ比べる（下の検査）
          const same = embedded === null || (diffRatio(embedded, light).ratio <= SAME && diffRatio(await render(zenn.html, "dark"), await render(zennSmall.html, "dark")).ratio <= SAME);
          if (same) {
            parts = reduced;
            block = small;
            zenn = zennSmall;
            embedded = light;
            entry.shrunk = true;
          }
        }
        entry.bytes = Buffer.byteLength(block);
        if (entry.bytes > MAX_BYTES) throw new Error(`50KBを超えます（${entry.bytes}バイト）`);
        if (zenn.error) throw new Error(`Zennの変換: ${zenn.error}`);
        const diff = diffRatio(original, embedded);
        entry.diff = Math.round(diff.ratio * 100000) / 100000;
        // 載せるのは止めず、一覧に残して最後に知らせる（公式のデモにもあるので、直すかどうかは見て決める）
        let unreadable = { light: await faint(zenn.html, "light"), dark: await faint(zenn.html, "dark") };
        // ダークでだけ読めない文字があるときは、いつもライトで描く見本にする。ライトの画面が変わらず、ダークで読めるようになるときだけ使う
        if (unreadable.dark.some((text) => !unreadable.light.includes(text))) {
          const fixed = lightOnly(parts.html, parts.css);
          const fixedBlock = `${fixed.html}<style>${fixed.css}</style>`;
          const zennFixed = Buffer.byteLength(fixedBlock) > MAX_BYTES ? { error: "50KBを超えます" } : await throughZenn(fixedBlock);
          if (!zennFixed.error && diffRatio(embedded, await render(zennFixed.html, "light")).ratio <= SAME) {
            const after = { light: await faint(zennFixed.html, "light"), dark: await faint(zennFixed.html, "dark") };
            if (after.dark.every((text) => after.light.includes(text))) {
              block = fixedBlock;
              zenn = zennFixed;
              unreadable = after;
              entry.lightOnly = true;
              entry.bytes = Buffer.byteLength(block);
            }
          }
        }
        if (unreadable.light.length || unreadable.dark.length) entry.faint = unreadable;
        if (shots) {
          const base = path.join(shots, id.replace(/\//g, "__"));
          fs.writeFileSync(`${base}.original.png`, original);
          fs.writeFileSync(`${base}.embed.png`, embedded);
          fs.writeFileSync(`${base}.dark.png`, await render(zenn.html, "dark"));
        }
        pages.delete(key);
        if (diff.ratio > MAX_DIFF) throw new Error(`元の画面と違います（${diff.note ?? `${(diff.ratio * 100).toFixed(2)}%`}）`);
        const file = path.join(OUT, `${id}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, `${block}\n`);
      } catch (error) {
        entry.status = "skip";
        entry.reason = String(error.message ?? error).split("\n")[0].slice(0, 200);
        fs.rmSync(path.join(OUT, `${id}.html`), { force: true });
      }
      results[id] = entry;
      done += 1;
      if (done % 50 === 0) console.log(`${done} / ${ids.length}`);
    }
    await page.close();
  };
  await Promise.all(Array.from({ length: Math.min(WORKERS, ids.length) }, work));
  await browser.close();

  Object.assign(index, results);
  const sorted = Object.fromEntries(Object.keys(index).sort().map((id) => [id, index[id]]));
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(indexFile, `${JSON.stringify(sorted, null, 1)}\n`);

  const ok = Object.values(results).filter((entry) => entry.status === "ok");
  const skipped = Object.entries(results).filter(([, entry]) => entry.status !== "ok");
  console.log(`${ok.length} 個を書き出しました。載せないデモ ${skipped.length} 個`);
  for (const [id, entry] of skipped) console.log(`  - ${id}: ${entry.reason}`);
  const faintOnes = Object.entries(results).filter(([, entry]) => entry.faint);
  if (faintOnes.length) console.log(`地の色とほとんど同じ色の文字がある見本 ${faintOnes.length} 個`);
  for (const [id, entry] of faintOnes) console.log(`  - ${id}: ${["light", "dark"].filter((mode) => entry.faint[mode].length).map((mode) => `${mode} ${JSON.stringify(entry.faint[mode])}`).join(" / ")}`);
  if (ok.length > 0) {
    const bytes = ok.map((entry) => entry.bytes).sort((a, b) => a - b);
    console.log(`大きさ: 中央 ${bytes[Math.floor(bytes.length / 2)]} / 最大 ${bytes.at(-1)} / 合計 ${bytes.reduce((a, b) => a + b, 0)} バイト`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();

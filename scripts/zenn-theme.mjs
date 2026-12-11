#!/usr/bin/env node
// テーマのキーを1つずつ説明する章（zenn/theme/chapters/*.md）を、Zenn の本文に変える。
// 章の中の次の印を、既定のテーマの値（zenn/theme/keys.json）と見本に置き換える。
//
//   {{keys palette.primary}}            キーの表（既定値のライトとダーク、CSS変数、使っている部品）
//   {{colors palette.primary}}          色の見本（ライトとダークの値を、それぞれの地の上に出す）
//   {{type h1 h2 h3}}                   文字の見本（typography のバリアント）
//   {{demo palette-primary/Usage}}      この本で書いたデモ（zenn/embed/src/book/）を描いた見本とコード
//   {{code reset-tutorial/theme.ts src/theme.ts}}  同じフォルダのファイルを、コードとしてそのまま出す（2つめは表示するファイル名）
//
//   node scripts/zenn-theme.mjs coverage   どの章にも見出しが無いキーを出す
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const THEME = path.join(ROOT, "zenn", "theme");
const BOOK_DEMOS = path.join(ROOT, "zenn", "embed", "src", "book");
const EMBEDS = path.join(ROOT, "zenn", "reference", "embeds", "book");

let cache;
export function loadThemeKeys() {
  cache ??= JSON.parse(fs.readFileSync(path.join(THEME, "keys.json"), "utf8"));
  return cache;
}

export function themeChapterSlugs() {
  return fs.readdirSync(path.join(THEME, "chapters")).filter((name) => name.endsWith(".md")).map((name) => name.slice(0, -3)).sort();
}

export function readThemeChapter(slug) {
  const text = fs.readFileSync(path.join(THEME, "chapters", `${slug}.md`), "utf8");
  const m = text.match(/^---\ntitle: (.+)\n---\n/);
  if (!m) throw new Error(`zenn/theme/chapters/${slug}.md の先頭に title がありません`);
  return { title: m[1].replace(/^"(.*)"$/, "$1"), body: expandTheme(text.slice(m[0].length), slug) };
}

// prefix の下のキー（prefix そのものも含む）
function under(prefix) {
  const { keys } = loadThemeKeys();
  const found = Object.keys(keys).filter((key) => key === prefix || key.startsWith(`${prefix}.`));
  if (found.length === 0) throw new Error(`テーマにキーがありません: ${prefix}`);
  return found;
}

const show = (value) => {
  if (value === undefined) return "";
  if (typeof value === "string") return value;
  return JSON.stringify(value);
};
const code = (text) => (text === "" ? "" : `\`${String(text).replace(/\|/g, "\\|")}\``);

// そのキーか、その上の階層を参照している部品
function usedBy(key) {
  const { usedBy: usage } = loadThemeKeys();
  const names = new Set();
  for (const [ref, list] of Object.entries(usage)) if (ref === key || ref.startsWith(`${key}.`)) list.forEach((name) => names.add(name));
  return [...names].sort();
}

function keysTable(prefixes) {
  const { keys } = loadThemeKeys();
  const rows = prefixes.flatMap(under).map((key) => {
    const entry = keys[key];
    const light = entry.type === "function" ? "関数" : code(show(entry.value));
    const dark = "dark" in entry ? code(show(entry.dark)) : entry.type === "function" ? "関数" : "ライトと同じ";
    const variable = entry.cssVar ? code(entry.cssVar) : "なし";
    return `| ${code(key)} | ${light} | ${dark} | ${variable} |`;
  });
  return ["| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |", "| --- | --- | --- | --- |", ...rows].join("\n");
}

const escapeHtml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// 見本の土台。読んでいる画面の配色（Zenn が <html data-theme> に付ける）に合わせる
const SPECIMEN_CSS =
  '.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}' +
  '[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}' +
  ".tk *{box-sizing:border-box}" +
  '.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}';

const COLORS_CSS =
  ".tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}" +
  ".tk .head{font-size:12px;font-weight:600;margin-bottom:4px}" +
  ".tk .name{align-self:center;overflow-wrap:anywhere}" +
  ".tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}" +
  ".tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}" +
  ".tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}" +
  ".tk .val{font-size:12px;overflow-wrap:anywhere}" +
  "@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}";

const isColor = (value) => typeof value === "string" && /^(#|rgba?\(|hsla?\(|color\()/.test(value);

function colorsEmbed(prefixes) {
  const { keys } = loadThemeKeys();
  const rows = prefixes
    .flatMap(under)
    .filter((key) => isColor(keys[key].value))
    .map((key) => {
      const light = keys[key].value;
      const dark = keys[key].dark ?? light;
      const cell = (scheme, value) => `<div class="cell ${scheme}"><span class="chip" style="background:${escapeHtml(value)}"></span><span class="val">${escapeHtml(value)}</span></div>`;
      return `<div class="row"><code class="name">${escapeHtml(key)}</code>${cell("l", light)}${cell("d", dark)}</div>`;
    });
  if (rows.length === 0) throw new Error(`色の値を持つキーがありません: ${prefixes.join(" ")}`);
  const head = '<div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div>';
  return embed(`<div class="tk">${head}${rows.join("")}</div><style>${SPECIMEN_CSS}${COLORS_CSS}</style>`);
}

const TYPE_CSS =
  ".tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme=\"dark\"] .tk .t{border-color:#3a414b}" +
  ".tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}" +
  ".tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}";

function typeEmbed(variants) {
  const { keys } = loadThemeKeys();
  const rows = variants.map((variant) => {
    const prop = (name) => keys[`typography.${variant}.${name}`]?.value;
    if (prop("fontSize") === undefined) throw new Error(`typography にバリアントがありません: ${variant}`);
    const style = ["fontSize", "fontWeight", "lineHeight", "letterSpacing", "textTransform"]
      .filter((name) => prop(name) !== undefined)
      .map((name) => `${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${prop(name)}`)
      .join(";");
    const meta = `${variant}　${prop("fontSize")} / 太さ ${prop("fontWeight")} / 行の高さ ${prop("lineHeight")}${prop("letterSpacing") ? ` / 字間 ${prop("letterSpacing")}` : ""}`;
    return `<div class="t"><span class="meta">${escapeHtml(meta)}</span><span class="s" style="${escapeHtml(style)}">Heading ${escapeHtml(variant)} 見出し</span></div>`;
  });
  return embed(`<div class="tk">${rows.join("")}</div><style>${SPECIMEN_CSS}${TYPE_CSS}</style>`);
}

function embed(html) {
  if (Buffer.byteLength(html) > 50 * 1024) throw new Error("見本が50KBを超えます");
  return `\`\`\`html-embed\n${html}\n\`\`\``;
}

// これより長いデモのコードは、折りたたんで出す
const FOLD_LINES = 40;

// この本で書いたデモ。描いた見本（あれば）とコードを出す
function demoBlock(name) {
  const file = path.join(BOOK_DEMOS, `${name}.tsx`);
  if (!fs.existsSync(file)) throw new Error(`デモがありません: zenn/embed/src/book/${name}.tsx`);
  const source = fs.readFileSync(file, "utf8").replace(/\n+$/, "");
  const view = path.join(EMBEDS, `${name}.html`);
  const parts = [];
  if (fs.existsSync(view)) parts.push(`\`\`\`html-embed\n${fs.readFileSync(view, "utf8").trim()}\n\`\`\``);
  const fileName = `${path.posix.basename(name)}.tsx`;
  const code = `\`\`\`tsx:${fileName}\n${source}\n\`\`\``;
  const lines = source.split("\n").length;
  // 長いコードは折りたたむ。見本のすぐ下に本文の続きが来るようにする（公式のデモと同じ扱い）
  parts.push(lines > FOLD_LINES ? `:::details ${fileName}（コード、${lines}行）\n${code}\n:::` : code);
  return parts.join("\n\n");
}

// デモのフォルダにあるファイルを、コードとしてそのまま出す。型の検査にかけたファイルを、章と見本で共有する
function codeBlock(name, label) {
  const file = path.join(BOOK_DEMOS, name);
  if (!fs.existsSync(file)) throw new Error(`ファイルがありません: zenn/embed/src/book/${name}`);
  const source = fs.readFileSync(file, "utf8").replace(/\n+$/, "");
  return `\`\`\`${path.extname(name).slice(1)}:${label ?? path.posix.basename(name)}\n${source}\n\`\`\``;
}

export function expandTheme(markdown, slug = "") {
  return markdown.replace(/^\{\{(keys|colors|type|demo|code) ([^}]+)\}\}$/gm, (_, kind, rest) => {
    const args = rest.trim().split(/\s+/);
    try {
      if (kind === "keys") return keysTable(args);
      if (kind === "colors") return colorsEmbed(args);
      if (kind === "type") return typeEmbed(args);
      if (kind === "code") return codeBlock(args[0], args[1]);
      return demoBlock(args[0]);
    } catch (error) {
      throw new Error(`${slug}: {{${kind} ${rest}}} ${error.message}`);
    }
  });
}

// 章の見出しに出てくるキー。「### `palette.primary.main`」のように、見出しにコードとして書いたものを数える
// キーの説明として数えるのは、キーの章（key-*）の見出しだけ。同じフォルダの手順の章（MUIリセットなど）は数えない
const isKeyChapter = (slug) => slug.startsWith("key-");

export function coveredKeys() {
  const covered = new Set();
  for (const slug of themeChapterSlugs().filter(isKeyChapter)) {
    const text = fs.readFileSync(path.join(THEME, "chapters", `${slug}.md`), "utf8");
    for (const line of text.split("\n")) {
      if (!/^#{1,4} /.test(line)) continue;
      for (const match of line.matchAll(/`([^`]+)`/g)) covered.add(match[1]);
    }
  }
  return covered;
}

// 索引の章の中で、キーの説明がある章へのリンクを置く場所の印（本文に出ない私用領域の文字）。
// 章を分けたあとでないと、どの章のどの見出しかが決まらないので、build-zenn.mjs が resolveKeyLinks で解く
const KEY_OPEN = "\uE002";
const KEY_CLOSE = "\uE003";
const isCopy = (key) => /^(colorSchemes\.(light|dark)|vars)\./.test(key);

// 既定のテーマの全キーを、説明のある章と並べた索引の章
export function themeIndex() {
  const { keys } = loadThemeKeys();
  const brief = (value) => {
    const text = show(value);
    return text.length > 44 ? `${text.slice(0, 43)}…` : text;
  };
  const groups = new Map();
  for (const key of Object.keys(keys)) {
    if (isCopy(key)) continue;
    const top = key.split(".")[0];
    if (!groups.has(top)) groups.set(top, []);
    groups.get(top).push(key);
  }
  // 本の章の並び（色、文字、寸法、動き）に合わせる。ここに無いものは後ろに置く
  const ORDER = ["palette", "opacity", "overlays", "defaultColorScheme", "colorSpace", "cssVarPrefix", "colorSchemeSelector", "rootSelector", "typography", "font", "spacing", "shape", "shadows", "breakpoints", "containerQueries", "zIndex", "transitions", "motion", "mixins", "direction"];
  const rank = (top) => (ORDER.includes(top) ? ORDER.indexOf(top) : ORDER.length);
  // 下の階層を持たないキー（関数や、値が1つの設定）は、1つの表にまとめる
  const LEAVES = "テーマの直下のキー";
  const leaves = [...groups].filter(([top, list]) => list.length === 1 && list[0] === top).map(([top]) => top);
  const sorted = [...groups].filter(([top]) => !leaves.includes(top)).sort(([a], [b]) => rank(a) - rank(b));
  if (leaves.length) sorted.push([LEAVES, leaves.sort((a, b) => rank(a) - rank(b))]);
  const copies = Object.keys(keys).filter(isCopy).length;
  const out = [
    `Material UI v9.6.0の既定のテーマ（CSSテーマ変数を有効にし、ライトとダークの配色を持たせたもの）のキーを、末端まで並べた索引です。キーは${Object.keys(keys).length}個あります。右の列から、そのキーを説明している章へ移れます。`,
    "",
    `このうち${copies}個は、ほかのキーの写しです。\`colorSchemes.light.*\`と\`colorSchemes.dark.*\`は配色ごとの値、\`vars.*\`は同じキーをCSS変数の参照にしたもので、「テーマのキー：colorSchemes・opacity・overlays」と「テーマのキー：CSSテーマ変数の設定と関数」の章で説明しています。下の表には、写しでない${Object.keys(keys).length - copies}個を載せています。`,
    "",
    "既定値の列は、ライトの値です。ダークで値が変わるキーは、かっこの中にダークの値を書いています。長い値は途中までにしています。",
  ];
  for (const [top, list] of sorted) {
    out.push("", `## ${top}（${list.length}個）`);
    list.forEach((key, i) => {
      // 表は途中で章を分けられないので、30行ごとに区切る
      if (i % 30 === 0) out.push("", "| キー | 既定値 | 説明のある章 |", "|---|---|---|");
      const entry = keys[key];
      const value = entry.type === "function" ? "（関数）" : code(brief(entry.value)) || "（未設定）";
      const dark = entry.dark === undefined ? "" : `（ダーク: ${code(brief(entry.dark))}）`;
      out.push(`| ${code(key)} | ${value}${dark} | ${KEY_OPEN}${key}${KEY_CLOSE} |`);
    });
  }
  return { title: "テーマのキー：全キーの索引", body: `${out.join("\n")}\n` };
}

// 索引の印を、キーの見出しがある章へのリンクにする。chapters は [{ book, slug, title, from, body }]（章に分けたあとのもの）。
// idOf は見出しの文字からZennのidを作る関数（章ごとに、同じ見出しの2つめからは番号が付く）
export function resolveKeyLinks(chapters, { user, idOf }) {
  const where = new Map();
  for (const chapter of chapters) {
    if (chapter.from !== "theme" || !isKeyChapter(chapter.slug)) continue;
    const used = new Set();
    let fence = null;
    for (const line of chapter.body.split("\n")) {
      const f = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/);
      if (fence) {
        if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
        continue;
      }
      if (f) {
        fence = f[2];
        continue;
      }
      const heading = line.match(/^#{1,4} (.*)$/);
      if (!heading) continue;
      const zid = idOf(heading[1], used);
      for (const match of heading[1].matchAll(/`([^`]+)`/g)) if (!where.has(match[1])) where.set(match[1], { ...chapter, zid });
    }
  }
  const pattern = new RegExp(`${KEY_OPEN}([^${KEY_CLOSE}]*)${KEY_CLOSE}`, "g");
  return chapters.map((chapter) =>
    chapter.body.includes(KEY_OPEN)
      ? {
          ...chapter,
          body: chapter.body.replace(pattern, (_, key) => {
            const to = where.get(key) ?? ["light", "dark"].map((mode) => where.get(`colorSchemes.${mode}.${key}`)).find(Boolean);
            if (!to) throw new Error(`索引のキーに、説明のある章がありません: ${key}`);
            const label = to.title.replace(/^テーマのキー：/, "").replace(/（\d+\/\d+）.*$/, "");
            return user ? `[${label}](https://zenn.dev/${user}/books/${to.book}/viewer/${to.slug}#${to.zid})` : label;
          }),
        }
      : chapter,
  );
}

// どの章にも見出しが無いキー。colorSchemes.light.*・colorSchemes.dark.*・vars.* は、ほかのキーの写し
// （配色ごとの値と、CSS変数の参照）なので、元のキーに見出しがあれば、見出しがあるものとして数える
export function missingKeys() {
  const { keys } = loadThemeKeys();
  const covered = coveredKeys();
  const original = (key) => key.replace(/^(colorSchemes\.(light|dark)|vars)\./, "");
  // ダークの配色にだけあるキー（palette.text.icon など）は、colorSchemes.dark.* の見出しで説明している
  const has = (key) => covered.has(key) || ["light", "dark"].some((mode) => covered.has(`colorSchemes.${mode}.${key}`));
  return Object.keys(keys).filter((key) => !covered.has(key) && !(original(key) !== key && has(original(key))));
}

if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === "coverage") {
  const { keys } = loadThemeKeys();
  const missing = missingKeys();
  console.log(`キー ${Object.keys(keys).length} 個のうち、見出しのあるもの ${Object.keys(keys).length - missing.length} 個、無いもの ${missing.length} 個`);
  const groups = {};
  for (const key of missing) groups[key.split(".").slice(0, 2).join(".")] = (groups[key.split(".").slice(0, 2).join(".")] ?? 0) + 1;
  for (const [group, count] of Object.entries(groups).sort((a, b) => b[1] - a[1]).slice(0, 40)) console.log(`  ${group} ${count}`);
}

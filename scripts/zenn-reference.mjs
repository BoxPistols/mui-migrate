// MUI公式ドキュメントの訳（zenn/reference/ja）を、Zennの章の本文に変える。build-zenn.mjs から使う。
// 訳のファイルは原文と同じ書き方（MUIのドキュメントの記法）のままにしてあり、Zennの記法への変換はここだけで行う
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { demoImage } from "./zenn-images.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REF = path.join(ROOT, "zenn", "reference");
const SITE = "https://mui.com";

// 変換の途中でだけ使う印。本文に出ない私用領域の文字で囲む
const OPEN = "";
const CLOSE = "";

let cache;
export function loadReference() {
  if (cache) return cache;
  const read = (name) => JSON.parse(fs.readFileSync(path.join(REF, "upstream", name), "utf8"));
  const pages = Object.fromEntries(read("pages.json").map((p) => [p.id, p]));
  const urls = read("urls.json");
  const byUrl = Object.fromEntries(Object.entries(urls).map(([id, url]) => [url, id]));
  cache = { pages, demos: read("demos.json"), urls, byUrl };
  return cache;
}

// MUIの公式サイトが見出しに付けるid（docsのtextToHashと同じ決まり）。同じ名前の2つめからは -2、-3 が付く
export function muiHash(text, used) {
  const base = text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`']/g, "")
    .toLowerCase()
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/[!@#$%^&*()=_+[\]{}`~;:'"|,.<>/?\s]+/g, "-")
    .replace(/[\p{Extended_Pictographic}️]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  let hash = base;
  for (let i = 2; used.has(hash); i++) hash = `${base}-${i}`;
  used.add(hash);
  return hash;
}

// Zennが見出しに付けるid（markdown-it-anchorの既定）。見出しの文字だけを取り出し、空白をハイフンにして、URLの形にする
function headingText(markdown) {
  // コードの中の * や _ は強調の記号ではないので、先によけておく
  const codes = [];
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(`+)(.+?)\1/g, (_, ticks, body) => `${OPEN}${codes.push(body) - 1}${CLOSE}`)
    .replace(/~~(.+?)~~/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(?<![\\*])\*(?!\*)(.+?)(?<![\\*])\*/g, "$1")
    .replace(/(?<![A-Za-z0-9\\])_(.+?)_(?![A-Za-z0-9])/g, "$1")
    .replace(/\\([\\`*_{}[\]()#+\-.!<>|~])/g, "$1");
  return text.replace(new RegExp(`${OPEN}(\\d+)${CLOSE}`, "g"), (_, i) => codes[Number(i)]);
}
export function zennId(markdown, used) {
  const base = encodeURIComponent(headingText(markdown).trim().toLowerCase().replace(/\s+/g, "-"));
  let id = base;
  for (let i = 1; used.has(id); i++) id = `${base}-${i}`;
  used.add(id);
  return id;
}

const FENCE = /^(\s*)(`{3,}|~{3,})(.*)$/;

// コードのブロックの外の行だけを fn に渡す
function mapOutsideFences(text, fn) {
  const out = [];
  let fence = null;
  let buffer = [];
  const flush = () => {
    if (buffer.length) out.push(fn(buffer.join("\n")));
    buffer = [];
  };
  for (const line of text.split("\n")) {
    const m = line.match(FENCE);
    if (fence) {
      out.push(line);
      if (m && m[2][0] === fence[0] && m[2].length >= fence.length && !m[3].trim()) fence = null;
    } else if (m) {
      flush();
      fence = m[2];
      out.push(line);
    } else buffer.push(line);
  }
  flush();
  return out.join("\n");
}

// 文の中のコード（`…`）を印に置き換えてから fn を当て、あとで戻す。コードの中の <a> などを変換に巻き込まないため
function protectInlineCode(text, fn) {
  const kept = [];
  const masked = text.replace(/(?<!`)(`+)(?!`)([^\n]*?)(?<!`)\1(?!`)/g, (all) => `${OPEN}C${kept.push(all) - 1}${CLOSE}`);
  return fn(masked).replace(new RegExp(`${OPEN}C(\\d+)${CLOSE}`, "g"), (_, i) => kept[Number(i)]);
}

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? "";
const inlineCode = (s) => (s.includes("`") ? `\`\` ${s} \`\`` : `\`${s}\``);

// 訳に残っているHTMLを、Zennが表示できる書き方に変える（ZennはHTMLのタグを文字として表示する）
function convertHtml(text) {
  return protectInlineCode(text, (s) =>
    s
      .replace(/<!--[\s\S]*?-->\n?/g, "")
      .replace(/^[ \t]*<\/?codeblock[^>]*>[ \t]*$/gm, "")
      // ライトとダークで出し分けている画像は、ライトのほうだけを残す
      .replace(/<(span|div) class="only-dark-mode">[\s\S]*?<\/\1>\n?/g, "")
      .replace(/<code>([\s\S]*?)<\/code>/g, (_, body) => inlineCode(body))
      .replace(/<kbd[^>]*>([\s\S]*?)<\/kbd>/g, (_, body) => inlineCode(body.replace(/<[^>]+>/g, "")))
      .replace(/<img\b[^>]*>/g, (tag) => `![${attr(tag, "alt")}](${attr(tag, "src")})`)
      .replace(/<object\b[^>]*>([\s\S]*?)<\/object>/g, (tag, body) => `![${body.trim()}](${attr(tag, "data")})`)
      .replace(/<video\b[^>]*>[\s\S]*?<\/video>/g, (tag) => `[動画を公式サイトで見る](${attr(tag.match(/<source\b[^>]*>/)?.[0] ?? tag, "src")})`)
      .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/g, (tag) => {
        const src = attr(tag, "src");
        const video = src.match(/youtube\.com\/embed\/([\w-]+)/);
        return video ? `@[youtube](${video[1]})` : `[${attr(tag, "title") || src}](${src})`;
      })
      .replace(/<\/?(span|div)\b[^>]*>[ \t]*\n?/g, "")
      .replace(/<a\b[^>]*>([\s\S]*?)<\/a>/g, (tag, body) => `[${body.replace(/\s*\n\s*/g, " ").trim()}](${attr(tag.slice(0, tag.indexOf(">") + 1), "href")})`)
      .replace(/<p class="description">([\s\S]*?)<\/p>/g, "$1")
      .replace(/<\/?p\b[^>]*>[ \t]*\n?/g, "")
      .replace(/^[ \t]*<details>\s*\n\s*<summary>([\s\S]*?)<\/summary>/gm, (_, summary) => details(summary))
      .replace(/^[ \t]*<\/details>/gm, ":::")
      .replace(/^[ \t]*<hr\s*\/?>[ \t]*$/gm, "\n---"),
  );
}

// 折りたたみの始まりの行。題が日本語で始まるときは、区切りを全角の空白にする
// （半角の空白だと、日本語と英数字の間の空白として文章の検査に指摘される。Zennはどちらの空白も区切りとして読む）
const details = (summary) => `:::details${/^[\x21-\x7e]/.test(summary.trim()) ? " " : "\u3000"}${summary.trim()}`;

// id を指す属性の値が、同じコードのブロックの中に無いとき、ブロックの前に印を置く。
// 公式の例には、部品の一部だけを見せるものがあり、指す先の要素を省いている。
// Zenn用のリポジトリのコードの検査（参照先の無い id を探す）に、意図した省略であることを伝える
const REF_ATTRS = /\b(aria-describedby|aria-labelledby|aria-errormessage|aria-controls|aria-owns|aria-activedescendant|aria-details|htmlFor|for|list)="([^"{}]+)"/g;
function allowExternalRefs(text) {
  return text.replace(/^```(tsx|jsx|ts|js|html)\n([\s\S]*?)\n```$/gm, (all, lang, body) => {
    const missing = [...body.matchAll(REF_ATTRS)].flatMap((m) => m[2].split(/\s+/)).some((id) => id && !new RegExp(`\\bid=["'{]+${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["'}]`).test(body));
    return missing ? `<!-- allow-external-ref -->\n\n${all}` : all;
  });
}

// コードの見出しの書き方を、Zennの「言語:ファイル名」に合わせる（```bash npm、```tsx title="src/theme.tsx"）
function fenceInfo(info) {
  const text = info.trim();
  const title = text.match(/^(\S+)\s+title="([^"]+)"$/);
  if (title) return `${title[1]}:${title[2]}`;
  const label = text.match(/^(\S+)\s+(\S.*)$/);
  return label ? `${label[1]}:${label[2].replace(/\s+/g, "-")}` : text;
}

const fenceFor = (code) => "`".repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)));
const block = (info, code) => `${fenceFor(code)}${info}\n${code.replace(/\n+$/, "")}\n${fenceFor(code)}`;

// デモのコードの中の、長いデータの配列（映画100本、国の一覧など）を、先頭の3件だけにする。
// 同じ配列がデモごとに繰り返され、Autocompleteのページだけでコードが20万字になるため。配列でない部分は変えない
export function elideData(code) {
  const lines = code.split("\n");
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    out.push(lines[i]);
    if (!/^(export )?const \w+(: [^=]+)? = \[$/.test(lines[i])) continue;
    const end = lines.indexOf("];", i + 1);
    if (end < 0) continue;
    const body = lines.slice(i + 1, end);
    // 1件の終わりは、字下げが2つで、次の行に続かない行
    const ends = body.map((l, n) => (/^ {2}\S/.test(l) && !/[{[(]$/.test(l) ? n : -1)).filter((n) => n >= 0);
    if (body.length <= 20 || ends.length < 12 || !body.every((l) => /^ {2}/.test(l) || !l.trim())) continue;
    out.push(...body.slice(0, ends[2] + 1), `  // …ほか${ends.length - 3}件は省略しています。全体は公式のソースにあります`);
    i = end - 1;
  }
  return out.join("\n");
}

const SOURCE = "https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material";

// Zenn は、章のファイルが200KBを超えるとデプロイを止める（200KBが200,000バイトか204,800バイトかは分からないので、小さいほうで数える）
export const CHAPTER_MAX_BYTES = 200 * 1000;

// これより長いデモ（設定を切り替えて試す画面など）は、コードを載せずに公式のソースへのリンクにする
const LONGEST_DEMO = 200;

// デモの印（{{"demo": "BasicButtons.js"}}）を、デモのコードに置き換える。公式サイトでは動くデモが出る場所
function demoBlock(marker, { id, demos, pageUrl, hash }) {
  const name = marker.demo.replace(/\.(js|tsx?)$/, "");
  const key = `${path.posix.dirname(id)}/${name}`;
  const demo = demos[key];
  const live = `${SITE}${pageUrl}${hash ? `#${hash}` : ""}`;
  // デモを描いた画面の画像。描けなかったデモには画像が無い
  const view = demoImage(key, `デモ「${path.posix.basename(name)}」の画面`);
  const label = `デモ「${path.posix.basename(name)}」（[公式サイトで動きを見る](${live})）${view ? `\n\n${view}` : ""}`;
  if (!demo) return label;
  // JavaScriptのデモは、公式のリポジトリでは拡張子が.js（コードの色分けはjsxのまま）
  const ext = demo.lang === "jsx" ? "js" : demo.lang;
  const file = `${path.posix.basename(name)}.${ext}`;
  const code = elideData(demo.code.replace(/\n+$/, ""));
  const lines = code.split("\n").length;
  if (/^:::/m.test(code)) throw new Error(`デモのコードに、行頭が ::: の行があります: ${id} ${name}`);
  const source = `${SOURCE}/${path.posix.dirname(id)}/${name}.${ext}`;
  if (lines > LONGEST_DEMO) {
    const link = `コードは${lines}行あるので載せていません。[${file}の全体（GitHub）](${source})`;
    return demo.preview ? `${label}\n\n${block(demo.lang, demo.preview)}\n\n${link}` : `${label}\n\n${link}`;
  }
  const full = block(`${demo.lang}:${file}`, code);
  if (demo.preview) return `${label}\n\n${block(demo.lang, demo.preview)}\n\n:::details ${file}（コードの全体、${lines}行）\n${full}\n:::`;
  if (lines <= 50) return `${label}\n\n${full}`;
  return `${label}\n\n:::details ${file}（コード、${lines}行）\n${full}\n:::`;
}

const CALLOUT = { info: "message", success: "message", warning: "message alert", error: "message alert" };
export const ANNOTATION = "【この本の注釈】";

// 訳の1ページを、Zennの本文に変える。shift は見出しを下げる段の数（APIのページは章の中で1段下げる）。
// 見出しの後ろには、あとでidを割り当てるための印を付ける。章をまたぐリンクも印にしておき、resolveLinks で解く
export function renderPage(id, { shift = 0 } = {}) {
  const { pages, demos, urls } = loadReference();
  const page = pages[id];
  if (!page) throw new Error(`原文の写しに無いページです: ${id}`);
  const file = path.join(REF, "ja", `${id}.md`);
  if (!fs.existsSync(file)) throw new Error(`訳がありません: zenn/reference/ja/${id}.md`);
  const raw = fs.readFileSync(file, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "");
  const pageUrl = urls[id];
  if (!pageUrl) throw new Error(`公式サイトのURLが分かりません: ${id}`);

  // 公式サイトがidを付けるのはh2とh3だけ。ページの題（h1）にはidを付けず、同じ名前の数にも入れない。h4・h5・h6にも付けない
  // （Alertのページのh4「Filled」にidが無いことを、公式サイトのHTMLで確かめた）。
  // h4から下の見出しのデモは、すぐ上のh2かh3の位置へつなぐ（liveが公式サイトの位置、keyが本の中で見出しを見分ける名前）
  const usedHashes = new Set();
  const deepHashes = new Set();
  let near = "";
  const hashes = page.fp.headings.map((h) => {
    if (h.level === 1) return { key: "", live: "" };
    if (h.level <= 3) {
      near = muiHash(h.text, usedHashes);
      return { key: near, live: near };
    }
    return { key: `deep:${muiHash(h.text, deepHashes)}`, live: near };
  });
  let index = -1;
  let currentHash = "";
  let fence = null;
  const containers = [];
  const out = [];
  // Zennは、囲みの中に折りたたみを入れるとき、外側の囲みのコロンを4つにする決まり
  const widen = () => {
    const c = containers.at(-1);
    if (!c || c.wide) return;
    c.wide = true;
    out[c.at] = out[c.at].replace(":::", "::::");
  };
  for (const line of raw.split("\n")) {
    const f = line.match(FENCE);
    if (fence) {
      out.push(line);
      if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
      continue;
    }
    if (f) {
      fence = f[2];
      out.push(`${f[1]}${f[2]}${fenceInfo(f[3])}`);
      continue;
    }
    const heading = line.match(/^(#{1,6}) (.*)$/);
    if (heading) {
      index += 1;
      currentHash = hashes[index]?.live ?? "";
      out.push(`${"#".repeat(Math.min(6, heading[1].length + shift))} ${heading[2]}${OPEN}H${id}#${hashes[index]?.key ?? ""}${CLOSE}`);
      continue;
    }
    const open = line.match(/^(\s*):::(info|success|warning|error|annot)\s*$/);
    if (open) {
      if (containers.length) throw new Error(`囲みが入れ子になっています: ${id}（${line.trim()}）`);
      containers.push({ at: out.length, wide: false });
      out.push(`${open[1]}:::${open[2] === "annot" ? "message" : CALLOUT[open[2]]}`);
      if (open[2] === "annot") out.push(`${open[1]}${OPEN}A${CLOSE}`);
      continue;
    }
    if (/^\s*:::\s*$/.test(line) && containers.length) {
      out.push(containers.pop().wide ? line.replace(":::", "::::") : line);
      continue;
    }
    const marker = line.match(/^\s*\{(\{.*\})\}\s*$/);
    if (marker) {
      const data = JSON.parse(marker[1]);
      if (data.demo) {
        const demo = demoBlock(data, { id, demos, pageUrl, hash: currentHash });
        if (demo.includes(":::details")) widen();
        out.push(demo);
      }
      // {{"component": …}} は、公式サイトの部品（APIへのリンクの一覧など）を差し込む印。この本では章の終わりにAPIを載せる
      continue;
    }
    if (/^\s*<details>/.test(line)) widen();
    out.push(line);
  }
  let text = mapOutsideFences(out.join("\n"), convertHtml);
  // 注釈の最初の行の頭に、注釈であることを書く
  text = text.replace(new RegExp(`${OPEN}A${CLOSE}\\n`, "g"), ANNOTATION);
  // リンク先を印にする。本の中にあるページは章のリンクに、無いページと画像は公式サイトのURLにする（resolveLinks）
  text = mapOutsideFences(text, (s) =>
    protectInlineCode(s, (t) => t.replace(/\]\(([/#][^)\s]*)\)/g, (_, target) => `](${OPEN}L${id}|${target}${CLOSE})`)),
  );
  return allowExternalRefs(text).replace(/\n{3,}/g, "\n\n").trim();
}

// 章の本文に残した印を解く。chapters は [{ book, slug, body }]。見出しのidを章ごとに数え、リンクを章のURLか公式サイトのURLにする
export function resolveLinks(chapters, { user }) {
  const { byUrl } = loadReference();
  const anchors = {}; // "<ページのid>#<公式サイトの見出しのid>" → { slug, zid }
  const first = {}; // "<ページのid>" → そのページの最初の見出し
  const stripped = chapters.map((chapter) => {
    const used = new Set();
    let fence = null;
    const lines = chapter.body.split("\n").map((line) => {
      const f = line.match(FENCE);
      if (fence) {
        if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
        return line;
      }
      if (f) {
        fence = f[2];
        return line;
      }
      const heading = line.match(/^(#{1,6}) (.*)$/);
      if (!heading) return line;
      const mark = heading[2].match(new RegExp(`${OPEN}H([^#]*)#([^${CLOSE}]*)${CLOSE}$`));
      const title = mark ? heading[2].slice(0, mark.index) : heading[2];
      // Zennがidを付けるのは h1〜h4
      if (heading[1].length <= 4) {
        const zid = zennId(title, used);
        if (mark) {
          anchors[`${mark[1]}#${mark[2]}`] ??= { book: chapter.book, slug: chapter.slug, zid };
          first[mark[1]] ??= { book: chapter.book, slug: chapter.slug, zid };
        }
      }
      return `${heading[1]} ${title}`;
    });
    return { ...chapter, body: lines.join("\n") };
  });
  const missed = [];
  const resolved = stripped.map((chapter) => {
    const body = chapter.body.replace(new RegExp(`${OPEN}L([^|]*)\\|([^${CLOSE}]*)${CLOSE}`, "g"), (_, from, target) => {
      const [pathname, hash = ""] = target.split("#");
      const id = pathname ? byUrl[pathname.endsWith("/") ? pathname : `${pathname}/`] : from;
      const outside = `${SITE}${pathname || loadReference().urls[from]}${hash ? `#${hash}` : ""}`;
      if (!id || !first[id]) return outside;
      // APIのページの「CSS classes」の見出しは、公式サイトでは #classes
      let to = hash ? anchors[`${id}#${hash}`] ?? (id.startsWith("api/") && hash === "classes" ? anchors[`${id}#css-classes`] : undefined) : first[id];
      if (!to) {
        missed.push(`${from} → ${target}`);
        to = first[id];
      }
      if (to.book === chapter.book && to.slug === chapter.slug) return `#${to.zid}`;
      // Zennのブックは章どうしを相対パスで結べない。ユーザー名が分からないときは公式サイトに向ける
      return user ? `https://zenn.dev/${user}/books/${to.book}/viewer/${to.slug}#${to.zid}` : outside;
    });
    if (body.includes(OPEN) || body.includes(CLOSE)) throw new Error(`変換の印が残っています: ${chapter.slug}`);
    // 原文の /blob/-/ は、mui.comが表示するときにバージョンへ書き換える場所。この本ではv9.6.0へ書き換える
    // 原文のリンクのうち、v9.6.0で拡張子が変わったファイル（.js → .ts）も直す
    const pinned = body.replace(/(github\.com\/mui\/material-ui\/(?:blob|tree))\/-\//g, "$1/v9.6.0/")
      .replaceAll("mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.js", "mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.ts");
    return { ...chapter, body: pinned };
  });
  return { chapters: resolved, missed };
}

const kebab = (name) => name.replace(/(?<!^)(?=[A-Z])/g, "-").toLowerCase();
const stem = (id) => path.posix.basename(id).replace(/(?<=(x|ch|sh|s))es$|s$/, "");

// APIのページを、どの章に載せるかを決める。原文の各ページは、関係するコンポーネントを front matter の components に持つ。
// 名前がページと合う章（buttons と Button、lists と ListItem）を先に選び、合うものが無ければ、本の順で最初に挙げた章に載せる
export function assignApi(chapters, overrides = {}) {
  const { pages } = loadReference();
  const candidates = {};
  chapters.forEach((chapter, order) => {
    for (const id of chapter.pages ?? []) {
      for (const component of pages[id]?.components ?? []) {
        const api = `api/${kebab(component)}`;
        if (!pages[api]) continue;
        const s = stem(id);
        const k = kebab(component);
        const score = s === k ? 3 : k.startsWith(`${s}-`) ? 2 : s.startsWith(`${k}-`) ? 1 : 0;
        (candidates[api] ??= []).push({ slug: chapter.slug, score, order });
      }
    }
  });
  const assigned = Object.fromEntries(chapters.map((c) => [c.slug, []]));
  for (const api of Object.keys(pages).filter((id) => id.startsWith("api/")).sort()) {
    const forced = overrides[api.slice(4)];
    const list = (candidates[api] ?? []).sort((a, b) => b.score - a.score || a.order - b.order);
    const slug = forced ?? list[0]?.slug;
    if (!slug || !assigned[slug]) throw new Error(`APIのページを載せる章が決まりません: ${api}`);
    assigned[slug].push(api);
  }
  return assigned;
}

const EMBED_NOTE =
  "デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。";

// 訳の章の中身を、ページごとに返す（[{ page, text }]）。章に分けるのは build-zenn.mjs。APIのページは章の終わりに置く
export function renderReferenceUnits(chapter, apis) {
  return [
    ...chapter.pages.map((id) => ({ page: id, text: renderPage(id) })),
    ...apis.map((id, i) => ({ page: id, text: `${i === 0 ? "# APIリファレンス\n\n" : ""}${renderPage(id, { shift: 1 })}` })),
  ];
}

// 訳の章の先頭に置く囲み。どのページの訳かと、注釈の見分け方を書く。ids はその章に入っているページ
export function referenceNote(ids, { part, parts, embed }) {
  const { pages, urls } = loadReference();
  const divided = parts > 1 ? `長いので${parts}章に分けています（これは${part}章め）。` : "";
  return [
    ":::message",
    `この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。${divided}原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「${ANNOTATION}」で始まる囲みは、この本で足した説明です。`,
    ...ids.map((id) => `- [${pages[id].title.replace(/[\p{Extended_Pictographic}️]/gu, "").trim()}](${SITE}${urls[id]})`),
    ...(embed ? ["", EMBED_NOTE] : []),
    ":::",
  ].join("\n");
}

// 見出しの後ろの印を除いた文字（分けた章の題に使う）
export const withoutMarks = (text) => text.replace(new RegExp(`${OPEN}[^${CLOSE}]*${CLOSE}`, "g"), "");

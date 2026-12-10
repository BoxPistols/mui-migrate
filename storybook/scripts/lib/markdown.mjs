// MUIのドキュメントの記法（訳と英語の原文で同じ）を読み、Docsのページの部品（段落の文字列、デモ、囲み）に分ける。
// 本文はMDXに直接書かず、Markdownの文字列としてJSONに入れる。MDXが { や < を式やJSXとして読み、変換を誤るのを避けるため。
// 文字列はStorybookのMarkdownブロック（markdown-to-jsx）が描く。その前に、ここで次のことを済ませる。
// - リンク先: 本の中にあるページはこのStorybookのページへ、それ以外は公式サイト（https://mui.com）へ
// - 生のHTML: 決めたタグ（p、img、detailsなど）だけを残し、ほかの < は文字として出す（表の中の <CircularProgress /> など）
// - 表: 型の列にある「'a'| 'b'」の | を、列の区切りと見分けられるように \| にする
import path from "node:path";

const FENCE = /^(\s*)(`{3,}|~{3,})(.*)$/;
const SITE = "https://mui.com";

// 本文に残すHTMLのタグ。これ以外の < は &lt; にする
const HTML_TAGS = new Set(
  "a abbr b blockquote br caption code dd del details div dl dt em figcaption figure h1 h2 h3 h4 h5 h6 hr i iframe img kbd li ol p picture pre s samp section small source span strong sub summary sup table tbody td tfoot th thead tr u ul video".split(
    " ",
  ),
);

// MUIの公式サイトが見出しに付けるid（docsのtextToHashと同じ決まり）。同じ名前の2つめからは -2、-3が付く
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

// コードの囲みの外だけにfnを当てる
function mapOutsideFences(text, fn) {
  const out = [];
  let buf = [];
  let fence = null;
  const flush = () => {
    if (buf.length) out.push(fn(buf.join("\n")));
    buf = [];
  };
  for (const line of text.split("\n")) {
    const f = line.match(FENCE);
    if (fence) {
      out.push(line);
      if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
      continue;
    }
    if (f) {
      flush();
      fence = f[2];
      out.push(line);
      continue;
    }
    buf.push(line);
  }
  flush();
  return out.join("\n");
}

// インラインコードの中を変えないように、外側だけにfnを当てる
function mapOutsideInlineCode(text, fn) {
  const parts = text.split(/(`+[^`\n][\s\S]*?`+)/);
  return parts.map((part, i) => (i % 2 === 1 ? part : fn(part))).join("");
}

function escapeTags(text) {
  return text.replace(/<(\/?)([A-Za-z][\w.-]*)/g, (whole, slash, name) => {
    if (/^(https?|mailto)$/i.test(name) && !slash) return whole;
    return HTML_TAGS.has(name) ? whole : `&lt;${slash}${name}`;
  });
}

// 表の行の中で、前に空白の無い | は型の区切り（'a'| 'b'）なので、列の区切りと見分けられるようにする
function escapeTablePipes(text) {
  return text
    .split("\n")
    .map((line) => (/^\s*\|/.test(line) ? line.replace(/(?<=[^\s\\|])\|(?= )/g, "\\|") : line))
    .join("\n");
}

// リンク先を、このStorybookのページか公式サイトのURLにする
export function makeLinkResolver({ pageByUrl, docsPath }) {
  return (target) => {
    if (!target.startsWith("/")) return target;
    const [pathname, hash = ""] = target.split("#");
    const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
    const pageId = pageByUrl[withSlash];
    if (pageId && docsPath(pageId)) return `${docsPath(pageId)}${hash ? `#${hash}` : ""}`;
    return `${SITE}${target}`;
  };
}

function rewriteLinks(text, resolve) {
  return text
    .replace(/\]\(([/][^)\s]*)((?:\s+"[^"]*")?)\)/g, (_, target, title) => `](${resolve(target)}${title})`)
    .replace(/\b(href|src)="(\/[^"]*)"/g, (_, attr, target) => `${attr}="${resolve(target)}"`);
}

export function prepareMarkdown(text, resolve) {
  const body = mapOutsideFences(text, (chunk) =>
    escapeTablePipes(mapOutsideInlineCode(chunk, (s) => escapeTags(rewriteLinks(s, resolve)))),
  );
  return body.replace(/\n{3,}/g, "\n\n").trim();
}

// 英語のAPIのページ（llms.mui.com）は見出しがリンクの形（## [Props](#props)）で、「View:table」の行がある。
// 訳と同じ形に直し、見出しのidを順に返す
export function normalizeApiEnglish(text) {
  const anchors = [];
  const body = text
    .split("\n")
    .filter((line) => !/^View:\w+\s*$/.test(line))
    .map((line) => {
      const m = line.match(/^(#{1,6}) \[(.*)\]\(#([^)]+)\)\s*$/);
      if (m) {
        anchors.push(m[3]);
        return `${m[1]} ${m[2]}`;
      }
      if (/^#{1,6} /.test(line)) anchors.push(null);
      return line;
    })
    .join("\n");
  return { body, anchors };
}

export function stripFrontMatter(text) {
  return text.replace(/^---\n[\s\S]*?\n---\n/, "");
}

// ページの文字を部品に分ける。
// 戻り値のsegmentsは { t: "md", text } / { t: "demo", key, options } / { t: "callout", kind, children } の並び。
export function splitPage(raw, { pageId }) {
  const root = [];
  let target = root;
  let buf = [];
  let fence = null;
  const demos = [];
  const flush = () => {
    const text = buf.join("\n");
    if (text.trim()) target.push({ t: "md", text });
    buf = [];
  };
  for (const line of raw.split("\n")) {
    const f = line.match(FENCE);
    if (fence) {
      buf.push(line);
      if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
      continue;
    }
    if (f) {
      fence = f[2];
      buf.push(line);
      continue;
    }
    const open = line.match(/^\s*:::(info|success|warning|error|annot)\s*$/);
    if (open) {
      if (target !== root) throw new Error(`囲みが入れ子になっています: ${pageId}（${line.trim()}）`);
      flush();
      const callout = { t: "callout", kind: open[1], children: [] };
      root.push(callout);
      target = callout.children;
      continue;
    }
    if (/^\s*:::\s*$/.test(line) && target !== root) {
      flush();
      target = root;
      continue;
    }
    // 公式サイトでコードをタブで切り替える印。中のコードの囲みはそのまま並べる
    if (/^\s*<\/?codeblock\b[^>]*>\s*$/.test(line)) continue;
    const marker = line.match(/^\s*\{(\{.*\})\}\s*$/);
    if (marker) {
      const data = JSON.parse(marker[1]);
      if (data.demo) {
        flush();
        const name = data.demo.replace(/\.(js|jsx|tsx?)$/, "");
        const key = path.posix.normalize(`${path.posix.dirname(pageId)}/${name}`);
        const { demo, ...options } = data;
        target.push({ t: "demo", key, options });
        demos.push(key);
      }
      // {{"component": …}} は公式サイトの中だけの部品（APIへのリンクの一覧など）を差し込む印。描けないので外す
      continue;
    }
    buf.push(line);
  }
  if (fence) throw new Error(`コードの囲みが閉じていません: ${pageId}`);
  flush();
  return { segments: root, demos };
}

// 部品の中のMarkdownの文字を整える
export function prepareSegments(segments, resolve) {
  return segments.map((s) => {
    if (s.t === "md") return { t: "md", text: prepareMarkdown(s.text, resolve) };
    if (s.t === "callout") return { ...s, children: prepareSegments(s.children, resolve) };
    return s;
  });
}

// 整えた後の見出しの行（# を除いた文字）と、公式サイトと同じid（anchors、見出しの順）の組を返す。
// Docsではmarkdown-to-jsxのslugifyがこの組で見出しにidを付け、ページの中のリンク（#classesなど）が効く
export function collectHeadings(segments, anchors) {
  const texts = [];
  const walk = (list) => {
    for (const s of list) {
      if (s.t === "md") texts.push(s.text);
      if (s.t === "callout") walk(s.children);
    }
  };
  walk(segments);
  const pairs = [];
  let index = -1;
  for (const text of texts) {
    let fence = null;
    for (const line of text.split("\n")) {
      const f = line.match(FENCE);
      if (fence) {
        if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
        continue;
      }
      if (f) {
        fence = f[2];
        continue;
      }
      const heading = line.match(/^(#{1,6}) (.*)$/);
      if (!heading) continue;
      index += 1;
      if (anchors[index]) pairs.push([heading[2].trim(), anchors[index]]);
    }
  }
  return pairs;
}

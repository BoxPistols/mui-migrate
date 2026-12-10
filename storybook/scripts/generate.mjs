#!/usr/bin/env node
// 材料（zenn/referenceの訳と公式のデモ、.cacheの英語の原文）から、StorybookのストーリーとDocsをsrc/generatedに作る。
// 何度実行しても同じ結果になるように、生成先を消してから、決まった順番で書く。
//
//   node scripts/generate.mjs              全ページ
//   node scripts/generate.mjs --only components/buttons/buttons,api/button
//                                          指定したページだけ（仕組みを試すとき）
import fs from "node:fs";
import path from "node:path";
import { sanitize } from "storybook/internal/csf";
import { loadDemos } from "../../zenn/embed/scripts/extract.mjs";
import { collectHeadings, makeLinkResolver, muiHash, normalizeApiEnglish, prepareSegments, splitPage, stripFrontMatter } from "./lib/markdown.mjs";
import { loadNav } from "./lib/nav.mjs";
import { CACHE_API, CACHE_DOCS, GENERATED, JA, MUI_VERSION, PKG, UPSTREAM_JSON } from "./lib/paths.mjs";

const HEADER = "生成したファイル。scripts/generate.mjsが作る。直接直さない";
const SITE = "https://mui.com";
// 外したデモの理由。日本語と英語の両方を書く（Docsは言語に合わせて出し分ける）
const REASONS = {
  unavailable: {
    ja: "公式サイトの中だけにある部品（@mui/internal-core-docsまたはdocs/）を読み込むため",
    en: "It imports modules that exist only inside the official documentation site (@mui/internal-core-docs or docs/).",
  },
  missing: { ja: "公式のデモのコード（demos.json）に無いため", en: "The demo source is not in demos.json." },
};

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
const byKey = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function args() {
  const i = process.argv.indexOf("--only");
  return { only: i > 0 ? new Set(process.argv[i + 1].split(",").filter(Boolean)) : null };
}

// 公式のナビの順に、ページのサイドバーの場所を決める。ナビに無いページ（テンプレートのREADME）は、
// 同じフォルダの親のページの直後に、親と同じ階層で置く
function placePages(pages, urls) {
  const nav = loadNav({ urls, pages });
  const placed = new Map(nav.map((n) => [n.pageId, n.titlePath]));
  const order = nav.map((n) => n.pageId);
  const extra = new Set();
  for (const page of pages) {
    if (placed.has(page.id)) continue;
    let dir = path.posix.dirname(page.id);
    let parent;
    while (dir !== "." && !parent) {
      parent = order.find((id) => path.posix.dirname(id) === dir);
      dir = path.posix.dirname(dir);
    }
    const parentPath = parent ? placed.get(parent).slice(0, -1) : ["Other"];
    // 親の直後に、ナビに無いページどうしはidの順に並べる
    let at = parent ? order.indexOf(parent) + 1 : order.length;
    while (at < order.length && extra.has(order[at]) && order[at] < page.id) at++;
    order.splice(at, 0, page.id);
    extra.add(page.id);
    placed.set(page.id, [...parentPath, page.title]);
  }
  const titles = new Map(order.map((id) => [id, placed.get(id).join("/")]));
  const seen = new Map();
  for (const [id, title] of titles) {
    if (seen.has(title)) throw new Error(`サイドバーの場所が重なっています: ${title}（${seen.get(title)} と ${id}）`);
    seen.set(title, id);
  }
  return { order, titles };
}

function exportName(key, used) {
  let name = path.posix.basename(key).replace(/[^A-Za-z0-9_$]/g, "_");
  if (!/^[A-Za-z_$]/.test(name) || ["default", "meta"].includes(name)) name = `Demo${name}`;
  let out = name;
  for (let i = 2; used.has(out); i++) out = `${name}${i}`;
  used.add(out);
  return out;
}

function readPage(page, lang) {
  if (lang === "ja") {
    const raw = stripFrontMatter(fs.readFileSync(path.join(JA, `${page.id}.md`), "utf8"));
    return { raw };
  }
  if (page.section === "api") {
    const raw = fs.readFileSync(path.join(CACHE_API, `${page.id.slice("api/".length)}.md`), "utf8");
    const { body, anchors } = normalizeApiEnglish(raw);
    return { raw: body, anchors };
  }
  const file = path.join(CACHE_DOCS, `${page.id}.md`);
  if (!fs.existsSync(file)) throw new Error(`英語の原文がありません: ${file}（npm run fetch-upstreamを先に実行する）`);
  return { raw: stripFrontMatter(fs.readFileSync(file, "utf8")) };
}

// 見出しのid。本文のページは公式サイトと同じ決まりで見出しの文字から作り、APIのページは英語の原文に書かれたidを使う
function anchorsFor(page, english) {
  if (page.section === "api") return english.anchors;
  const used = new Set();
  return page.fp.headings.map((h) => muiHash(h.text, used));
}

function mapDemos(segments, fn) {
  return segments.map((s) => {
    if (s.t === "demo") return fn(s);
    if (s.t === "callout") return { ...s, children: mapDemos(s.children, fn) };
    return s;
  });
}

function storyFile({ title, pageId, stories }) {
  const lines = [`// ${HEADER}`, `// 公式のページ: ${pageId}`, "import type { Meta, StoryObj } from '@storybook/react-vite';"];
  stories.forEach((s, i) => {
    lines.push(`import Demo${i} from '../demos/${s.key}';`);
    lines.push(`import source${i} from '../demos/${s.key}.${s.lang}?raw';`);
  });
  lines.push(
    "",
    `const meta = { title: ${JSON.stringify(title)}, parameters: { muiPage: ${JSON.stringify(pageId)} } } satisfies Meta;`,
    "export default meta;",
    "type Story = StoryObj<typeof meta>;",
    "",
  );
  stories.forEach((s, i) => {
    // 公式サイトがiframeで見せるデモ（"iframe": true。画面の端に固定するAppBarなど）は、高さを決めた枠の中に描く（preview.tsxのdecorator）。
    // Storybookのiframeの描き方（docs.story.inline: false）は、ツールバーの値を既定から変えるとプレビューの読み込みを繰り返すので使わない
    const frame = s.iframe ? `, muiFrame: ${s.iframe}` : "";
    lines.push(
      `export const ${s.exportName}: Story = {`,
      `  name: ${JSON.stringify(s.name)},`,
      `  render: () => <Demo${i} />,`,
      `  parameters: { muiDemo: ${JSON.stringify(s.key)}, docs: { source: { code: source${i}, language: '${s.lang}' } }${frame} },`,
      "};",
      "",
    );
  });
  return lines.join("\n");
}

function mdxFile({ title, base, hasStories }) {
  return [
    `{/* ${HEADER} */}`,
    "",
    "import { Meta } from '@storybook/addon-docs/blocks';",
    "import { RefPage } from '../../docs/RefPage';",
    `import content from '../content/${base}.json';`,
    ...(hasStories ? [`import * as Stories from './${base}.stories';`] : []),
    "",
    hasStories ? "<Meta of={Stories} />" : `<Meta title=${JSON.stringify(title)} />`,
    "",
    hasStories ? "<RefPage content={content} stories={Stories} />" : "<RefPage content={content} />",
    "",
  ].join("\n");
}

function main() {
  const { only } = args();
  const pages = readJson(path.join(UPSTREAM_JSON, "pages.json"));
  const urls = readJson(path.join(UPSTREAM_JSON, "urls.json"));
  const { demos, support, usable } = loadDemos();
  const usableKeys = new Set(usable.map(([key]) => key));
  const runtimeExcluded = readJson(path.join(PKG, "scripts", "excluded-demos.json"));
  const pageById = Object.fromEntries(pages.map((p) => [p.id, p]));
  const { order, titles } = placePages(pages, urls);
  const selected = order.filter((id) => !only || only.has(id));
  if (only) for (const id of only) if (!pageById[id]) throw new Error(`ページがありません: ${id}`);

  const docsPath = (pageId) => (titles.has(pageId) && (!only || only.has(pageId)) ? `?path=/docs/${sanitize(titles.get(pageId))}--docs` : null);
  const pageByUrl = Object.fromEntries(Object.entries(urls).map(([id, url]) => [url, id]));
  const resolve = makeLinkResolver({ pageByUrl, docsPath });

  fs.rmSync(GENERATED, { recursive: true, force: true });

  const excluded = new Map(); // key -> { reason, pages }
  const exclude = (key, reason, pageId) => {
    const entry = excluded.get(key) ?? { reason, pages: new Set() };
    entry.pages.add(pageId);
    excluded.set(key, entry);
  };
  const writtenDemos = new Set();
  const referenced = new Set();
  let storyCount = 0;

  selected.forEach((pageId, index) => {
    const page = pageById[pageId];
    const title = titles.get(pageId);
    const base = `${String(index + 1).padStart(4, "0")}-${pageId.replace(/\//g, "--")}`;
    const english = readPage(page, "en");
    const japanese = readPage(page, "ja");
    const anchors = anchorsFor(page, english);
    const langs = { ja: splitPage(japanese.raw, { pageId }), en: splitPage(english.raw, { pageId }) };

    // ページのデモを、出てきた順にストーリーにする（訳と原文のどちらかにあれば入れる）
    const keys = [...new Set([...langs.ja.demos, ...langs.en.demos])];
    const used = new Set();
    const stories = [];
    const storyOf = new Map();
    const optionsOf = new Map();
    for (const lang of ["en", "ja"]) {
      mapDemos(langs[lang].segments, (s) => {
        if (!optionsOf.has(s.key)) optionsOf.set(s.key, s.options);
        return s;
      });
    }
    for (const key of keys) {
      referenced.add(key);
      if (!demos[key]) {
        exclude(key, REASONS.missing, pageId);
        continue;
      }
      if (!usableKeys.has(key)) {
        exclude(key, REASONS.unavailable, pageId);
        continue;
      }
      if (runtimeExcluded[key]) {
        exclude(key, runtimeExcluded[key], pageId);
        continue;
      }
      const options = optionsOf.get(key) ?? {};
      const story = {
        key,
        lang: demos[key].lang,
        name: path.posix.basename(key),
        exportName: exportName(key, used),
        iframe: options.iframe ? Number(options.height ?? 400) : 0,
      };
      stories.push(story);
      storyOf.set(key, story.exportName);
      writtenDemos.add(key);
    }
    storyCount += stories.length;

    const content = { id: pageId, title, url: `${SITE}${urls[pageId]}`, version: MUI_VERSION };
    for (const lang of ["ja", "en"]) {
      const segments = mapDemos(prepareSegments(langs[lang].segments, resolve), (s) => ({
        t: "demo",
        key: s.key,
        story: storyOf.get(s.key) ?? null,
        reason: storyOf.has(s.key) ? null : excluded.get(s.key)?.reason ?? null,
        codeOpen: s.options.defaultCodeOpen === true,
      }));
      content[lang] = { segments, headings: collectHeadings(segments, anchors) };
    }
    write(path.join(GENERATED, "content", `${base}.json`), `${JSON.stringify(content, null, 1)}\n`);
    if (stories.length) write(path.join(GENERATED, "pages", `${base}.stories.tsx`), storyFile({ title, pageId, stories }));
    write(path.join(GENERATED, "pages", `${base}.mdx`), mdxFile({ title, base, hasStories: stories.length > 0 }));
  });

  // デモのファイル。補助のファイル（データやデモの中の部品）は、デモが相対パスで読むので全部置く。
  // JSXを書いた .jsがある。ビルドがJSXとして読むように .jsxで置く（zenn/embedと同じ）
  for (const key of [...writtenDemos].sort(byKey)) write(path.join(GENERATED, "demos", `${key}.${demos[key].lang}`), demos[key].code);
  for (const [file, text] of Object.entries(support).sort(([a], [b]) => byKey(a, b))) {
    write(path.join(GENERATED, "demos", file.replace(/\.js$/, ".jsx")), text);
  }

  // 外したデモと、どのページからも使われていないデモの一覧
  const excludedList = [...excluded.entries()]
    .sort(([a], [b]) => byKey(a, b))
    .map(([key, e]) => ({ key, reason: e.reason, pages: [...e.pages].sort(byKey) }));
  const notReferenced = only ? [] : Object.keys(demos).filter((k) => !referenced.has(path.posix.normalize(k))).sort(byKey);
  const report = {
    muiVersion: MUI_VERSION,
    pages: selected.length,
    docs: selected.length,
    stories: storyCount,
    demosInSource: Object.keys(demos).length,
    demosRendered: writtenDemos.size,
    excluded: excludedList,
    notReferenced,
  };
  write(path.join(GENERATED, "report.json"), `${JSON.stringify(report, null, 2)}\n`);

  console.log(`ページ ${selected.length}件（Docs ${selected.length}件）、ストーリー ${storyCount}件、デモのファイル ${writtenDemos.size}件`);
  if (excludedList.length) {
    console.log(`外したデモ ${excludedList.length}件:`);
    for (const e of excludedList) console.log(`  ${e.key}: ${e.reason.ja}（${e.pages.join(", ")}）`);
  }
  if (notReferenced.length) console.log(`どのページの印にも無いデモ ${notReferenced.length}件: ${notReferenced.join(", ")}`);
  console.log(`一覧: ${path.join(GENERATED, "report.json")}`);
}

main();

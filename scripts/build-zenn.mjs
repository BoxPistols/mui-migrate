#!/usr/bin/env node
// rules/*.md（解説）と zenn/chapters/*.md（この本のために書いた章）から、Zenn のブックを作る。
//   node scripts/build-zenn.mjs                     zenn/books/<slug>/ に書き出す
//   node scripts/build-zenn.mjs --out <フォルダ>     Zenn に連携したリポジトリへ直接書き出す（<フォルダ>/books/<slug>/）
//   node scripts/build-zenn.mjs --user <Zennのユーザー名>  章どうしのリンクを Zenn の URL にする
//   node scripts/build-zenn.mjs --check             書き出さず、今あるファイルと同じかだけを確かめる（違えば終了コード 1）
// 解説を直すときは rules/ を直し、ここを実行し直す。書き出したファイルは直接直さない
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadRules } from "../rules/rules.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const BOOK = {
  // Zenn の決まり: 半角英数字とハイフン・アンダースコアで 12〜50 文字
  slug: "mui-complete-manual",
  title: "MUI完全マニュアル",
  summary:
    "MUI（Material UI）v9を、インストールから、テーマ、レイアウト、フォームや一覧などの部品、Next.js、アクセシビリティ、バージョンの上げ方まで通して説明します。見た目を書く3つの場所（sx・styled・テーマ）の使い分けは、書き方ごとに1章ずつ扱います。各章はMUI公式のドキュメントを根拠にし、章の最後に公式のページを並べています。",
  topics: ["mui", "react", "typescript", "css", "frontend"],
};

// 章の並び。from: "chapter" は zenn/chapters/ の章、"rule" は解説を1つそのまま、
// "sections" は解説の中の見出しを選んで1章にする（入口のページは、選び方・道具の使い方・言葉の意味に分ける）
export const CHAPTERS = [
  { slug: "intro", from: "chapter" },
  { slug: "getting-started", from: "chapter" },
  { slug: "components-overview", from: "chapter" },
  { slug: "theme-basics", from: "chapter" },
  { slug: "theme-components", from: "chapter" },
  { slug: "dark-mode-css-variables", from: "chapter" },
  { slug: "theme-typescript", from: "chapter" },
  { slug: "layout", from: "chapter" },
  { slug: "responsive", from: "chapter" },
  { slug: "choosing", from: "sections", rule: "start", title: "sx・styled・テーマの使い分け", sections: ["mui-migrateは何をするか", "使い分けの表"], refs: true },
  { slug: "one-off-sx", from: "rule" },
  { slug: "loop-sx-to-styled", from: "rule" },
  { slug: "dynamic-sx-in-loop", from: "rule" },
  { slug: "theme-variants", from: "rule" },
  { slug: "typography-variant", from: "rule" },
  { slug: "raw-color-token", from: "rule" },
  { slug: "raw-length-spacing", from: "rule" },
  { slug: "palette-mode-apply-styles", from: "rule" },
  { slug: "composition", from: "chapter" },
  { slug: "forms", from: "chapter" },
  { slug: "overlays", from: "chapter" },
  { slug: "lists-tables", from: "chapter" },
  { slug: "nextjs", from: "chapter" },
  { slug: "bundle-and-performance", from: "chapter" },
  { slug: "accessibility", from: "chapter" },
  { slug: "localization-and-testing", from: "chapter" },
  { slug: "upgrade", from: "chapter" },
  { slug: "tool", from: "sections", rule: "start", title: "mui-migrateで直す", sections: ["道具を入れる", "実行する", "出力の読み方", "見た目が変わっていないか確かめる", "AIへの頼み方"] },
  { slug: "qa", from: "rule" },
  { slug: "glossary", from: "sections", rule: "start", title: "言葉の意味", sections: ["言葉の意味"], bare: true },
];

// 解説どうしのリンク（[…](loop-sx-to-styled.md)）が指す章。入口のページへのリンクは、選び方の表がある章に向ける
const chapterOfRule = (id) => (id === "start" ? "choosing" : id);

function linker(user, titles) {
  return (markdown) =>
    markdown.replace(/\[([^\]]+)\]\(([a-z0-9-]+)\.md\)/g, (_, label, id) => {
      const slug = chapterOfRule(id);
      if (!titles[slug]) throw new Error(`リンク先の章がありません: ${id}.md`);
      // Zenn のブックは、章どうしを相対パスでは結べない。ユーザー名が分かるときだけ URL にし、分からないときは章の名前で示す
      return user ? `[${label}](https://zenn.dev/${user}/books/${BOOK.slug}/viewer/${slug})` : `「${titles[slug]}」の章`;
    });
}

const frontMatter = (title) => `---\ntitle: ${JSON.stringify(title)}\n---\n`;

const refsBlock = (refs) => (refs.length ? `\n## MUI公式のページ\n\n${refs.map((r) => `- [${r.label}](${r.url})`).join("\n")}\n` : "");

function readChapter(slug) {
  const text = fs.readFileSync(path.join(ROOT, "zenn", "chapters", `${slug}.md`), "utf8");
  const m = text.match(/^---\ntitle: (.+)\n---\n/);
  if (!m) throw new Error(`zenn/chapters/${slug}.md の先頭に title がありません`);
  return { title: m[1].replace(/^"(.*)"$/, "$1"), body: text.slice(m[0].length) };
}

export function build({ user = "" } = {}) {
  const rules = loadRules();
  const drafts = CHAPTERS.map((c) => {
    if (c.from === "chapter") return { ...c, ...readChapter(c.slug) };
    const rule = rules[c.rule ?? c.slug];
    if (!rule) throw new Error(`解説がありません: ${c.rule ?? c.slug}`);
    const picked = c.from === "rule" ? rule.sections : c.sections.map((heading) => {
      const s = rule.sections.find((x) => x.heading === heading);
      if (!s) throw new Error(`${rule.id}.md に見出し「${heading}」がありません`);
      return s;
    });
    // 見出しが1つだけの章は、章の題と重なるので見出しを出さない
    const body = picked.map((s) => (c.bare ? `${s.markdown}\n` : `## ${s.heading}\n\n${s.markdown}\n`)).join("\n");
    const lead = c.from === "rule" ? `${rule.summary}\n\n` : "";
    const refs = c.from === "rule" || c.refs ? refsBlock(rule.refs) : "";
    return { ...c, title: c.title ?? rule.title, body: lead + body + refs };
  });
  const titles = Object.fromEntries(drafts.map((d) => [d.slug, d.title]));
  const link = linker(user, titles);
  const files = {};
  for (const d of drafts) files[`${d.slug}.md`] = frontMatter(d.title) + "\n" + link(d.body).replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  files["config.yaml"] = [
    `title: ${JSON.stringify(BOOK.title)}`,
    `summary: ${JSON.stringify(BOOK.summary)}`,
    `topics: [${BOOK.topics.map((t) => JSON.stringify(t)).join(", ")}]`,
    // 公開は Zenn の画面か、ここを true にして行う。価格 0 は無料
    "published: false",
    "price: 0",
    "chapters:",
    ...CHAPTERS.map((c) => `  - ${c.slug}`),
    "",
  ].join("\n");
  return files;
}

function main() {
  const args = process.argv.slice(2);
  const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : "");
  const outRoot = value("--out") ? path.resolve(value("--out")) : path.join(ROOT, "zenn");
  const dir = path.join(outRoot, "books", BOOK.slug);
  const files = build({ user: value("--user") });
  if (args.includes("--check")) {
    const stale = Object.entries(files).filter(([name, text]) => !fs.existsSync(path.join(dir, name)) || fs.readFileSync(path.join(dir, name), "utf8") !== text).map(([name]) => name);
    if (stale.length) {
      console.error(`ブックが解説と合っていません（${stale.join("、")}）。node scripts/build-zenn.mjs を実行してください`);
      process.exit(1);
    }
    console.log("ブックは解説と合っています");
    return;
  }
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), text);
  console.log(`${Object.keys(files).length - 1} 章を書き出しました: ${dir}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

// Zenn のブックが解説（rules/）と合っていること、Zenn が受け付ける形であることを確かめる。実行: node --test scripts/test/zenn.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, BOOKS, keepPublished, publishTargets, REFERENCE, relocateLinks, SUMMARIZED } from "../build-zenn.mjs";
import { auditDir } from "../lib/audit.mjs";
import { checkPage, loadPages } from "../mui-reference.mjs";
import { IMAGES, IMAGE_MAX_BYTES, imagesIn } from "../zenn-images.mjs";
import { CHAPTER_MAX_BYTES } from "../zenn-reference.mjs";
import { CHAPTER_MAX_CHARS } from "../zenn-split.mjs";
import { expandTheme, loadThemeKeys, missingKeys, themeChapterSlugs } from "../zenn-theme.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const CHAPTERS = BOOKS.flatMap((book) => book.chapters);
// 組み立ては数秒かかるので、同じ引数の結果は使い回す
const built = {};
const buildOnce = (user = "") => (built[user] ??= build({ user }));
// 本をまたいで、章のファイルを1つの一覧にする（同じ名前の章は、最初の本のもの）
const flat = (books) => Object.assign({}, ...Object.values(books).reverse());
const TITLE_MAX = 70;
const titleOf = (text) => JSON.parse(text.match(/^---\ntitle: (".+")\n/)[1]);

test("書き出し済みのブックは、解説から作り直したものと同じ", () => {
  for (const [slug, files] of Object.entries(buildOnce())) {
    const dir = path.join(ROOT, "zenn", "books", slug);
    for (const [name, text] of Object.entries(files)) {
      assert.equal(fs.readFileSync(path.join(dir, name), "utf8"), text, `${slug}/${name} が古い。node scripts/build-zenn.mjs を実行する`);
    }
    // 章の一覧に無いファイルが残っていない（章を外したときの消し忘れ）
    assert.deepEqual(fs.readdirSync(dir).sort(), [...Object.keys(files), "cover.png"].sort());
    // Zenn の表紙は1MBまで
    assert.ok(fs.statSync(path.join(dir, "cover.png")).size <= 1024 * 1024);
    // 表紙は冊ごとに違う。もとの画像と同じで、もとのHTMLにその冊の題がある
    const number = BOOKS.findIndex((book) => book.slug === slug) + 1;
    assert.ok(fs.readFileSync(path.join(dir, "cover.png")).equals(fs.readFileSync(path.join(ROOT, "zenn", "cover", `cover-${number}.png`))), `${slug} の表紙が古い`);
    assert.ok(fs.readFileSync(path.join(ROOT, "zenn", "cover", "cover.html"), "utf8").includes(`"${BOOKS[number - 1].label}"`), `表紙のHTMLに${number}冊めの題がありません`);
  }
  assert.deepEqual(fs.readdirSync(path.join(ROOT, "zenn", "books")).sort(), BOOKS.map((b) => b.slug).sort());
});

test("Zenn の決まりに合っている", () => {
  const books = buildOnce();
  assert.equal(new Set(BOOKS.map((b) => b.slug)).size, BOOKS.length);
  for (const book of BOOKS) {
    assert.match(book.slug, /^[a-z0-9_-]{12,50}$/);
    assert.ok(book.topics.length <= 5);
    assert.ok(book.title.length <= TITLE_MAX, `${book.slug} の題は70字まで`);
    const files = books[book.slug];
    const names = Object.keys(files).filter((name) => name.endsWith(".md"));
    // Zenn のブックは100章まで
    assert.ok(names.length <= 100, `${book.slug} の章が多すぎる（${names.length}）`);
    for (const name of names) {
      const text = files[name];
      assert.match(name, /^[a-z0-9_-]{1,50}\.md$/);
      assert.match(text, /^---\ntitle: ".+"\n---\n/, `${book.slug}/${name} に title がある`);
      assert.ok(titleOf(text).length <= TITLE_MAX, `${book.slug}/${name} の題は70字まで`);
      // 章どうしの相対リンクは Zenn では開けない
      assert.doesNotMatch(text, /\]\([a-z0-9-]+\.md\)/, `${book.slug}/${name} に解説どうしのリンクが残っていない`);
    }
    // 設定の章の一覧と、ファイルが合っている
    const listed = files["config.yaml"].split("\n").filter((line) => line.startsWith("  - ")).map((line) => `${line.slice(4)}.md`);
    assert.deepEqual([...listed].sort(), [...names].sort());
  }
});

test("解説は、qa と start の見出しを除いて、すべてどこかの章に入る", () => {
  const ruleIds = fs.readdirSync(path.join(ROOT, "rules")).filter((f) => f.endsWith(".md") && f !== "README.md").map((f) => f.replace(/\.md$/, ""));
  const used = new Set(CHAPTERS.map((c) => c.rule ?? c.slug));
  for (const id of ruleIds) assert.ok(used.has(id), `${id}.md がブックに入っていない`);
});

test("どの章も、Zennの上限（本文50,000字、1ファイル200KB）に収まる", () => {
  // ユーザー名を渡すと、本の中のリンクがZennのURLになって長くなる。長いほうで確かめる
  for (const [slug, files] of Object.entries(buildOnce("example-user-name"))) {
    for (const [name, text] of Object.entries(files)) {
      assert.ok(text.length <= CHAPTER_MAX_CHARS, `${slug}/${name} が ${text.length} 字あります`);
      assert.ok(Buffer.byteLength(text) <= CHAPTER_MAX_BYTES, `${slug}/${name} が ${Buffer.byteLength(text)} バイトあります`);
    }
  }
});

test("同じ章は、多くても3つまでにしか分かれない", () => {
  // 分けた章の題には「（2/3）」が付く。同じ部品の章が4つ以上に分かれると、目次から探しにくい（2026-12-11、利用者の指示）
  for (const [slug, files] of Object.entries(buildOnce("example-user-name"))) {
    for (const [name, text] of Object.entries(files)) {
      const parts = text.match(/^title: ".*（\d+\/(\d+)）/m);
      if (parts) assert.ok(Number(parts[1]) <= 3, `${slug}/${name} は${parts[1]}つに分かれています`);
    }
  }
});

test("章が参照するデモの画像は、すべて zenn/reference/images にあり、Zennの上限（3MB）に収まる", () => {
  const used = new Set(Object.values(buildOnce()).flatMap((files) => Object.values(files).flatMap((text) => imagesIn(text))));
  assert.ok(used.size > 600, `参照している画像は${used.size}枚`);
  for (const name of used) {
    const file = path.join(IMAGES, name);
    assert.ok(fs.existsSync(file), `zenn/reference/images/${name} がありません。zenn/embed で node scripts/shoot.mjs を実行してください`);
    assert.ok(fs.statSync(file).size <= IMAGE_MAX_BYTES, `zenn/reference/images/${name} が3MBを超えています`);
  }
});

test("zenn/chaptersの章は、すべてブックに入る", () => {
  const written = fs.readdirSync(path.join(ROOT, "zenn", "chapters")).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")).sort();
  const listed = [...new Set(CHAPTERS.flatMap((c) => (c.from === "chapter" ? [c.slug] : c.from === "merge" ? c.parts : [])))].sort();
  assert.deepEqual(written, listed);
});

test("既定のテーマのキーは、どれもテーマの章に見出しがある", () => {
  assert.deepEqual(missingKeys(), []);
});

test("zenn/theme/chaptersの章は、すべてブックに入る", () => {
  assert.deepEqual(CHAPTERS.filter((c) => c.from === "theme").map((c) => c.slug).sort(), themeChapterSlugs());
});

test("訳の章は、早見表にまとめたものを除き、どれもちょうど1冊に入る", () => {
  const used = CHAPTERS.filter((c) => c.from === "reference").map((c) => c.slug);
  assert.deepEqual([...used].sort(), REFERENCE.map((c) => c.slug).filter((s) => !SUMMARIZED.includes(s)).sort());
});

test("どの本にも、最初に「この本について」と「ライセンスと原文の出どころ」がある", () => {
  for (const [slug, files] of Object.entries(buildOnce())) {
    assert.deepEqual(files["config.yaml"].split("\n").filter((line) => line.startsWith("  - ")).slice(0, 2), ["  - intro", "  - license"], slug);
    assert.match(files["intro.md"], /（この本） \|/, `${slug} の「この本について」に、4冊の一覧がある`);
    assert.doesNotMatch(files["intro.md"], /\{\{/);
  }
});

test("ユーザー名を渡すと、章どうしのリンクが Zenn の URL になる", () => {
  const books = buildOnce("example-user");
  assert.match(books["mui-complete-manual-4"]["choosing.md"], /\]\(https:\/\/zenn\.dev\/example-user\/books\/mui-complete-manual-4\/viewer\/one-off-sx\)/);
  // 訳の中のリンクは、ほかの本の章にも向く
  assert.match(Object.values(books["mui-complete-manual-2"]).join("\n"), /\]\(https:\/\/zenn\.dev\/example-user\/books\/mui-complete-manual\/viewer\/ref-/);
});

test("章どうしのリンクは、分けた後の章のうち、見出しのある章を指す", () => {
  const url = (slug, heading) => `https://zenn.dev/example/books/b/viewer/${slug}#${encodeURIComponent(heading)}`;
  const part = (slug, body) => ({ book: "b", of: "tour", slug, body });
  const parts = [part("tour", "# 前半\n\n```md\n# 囲みの中\n```\n"), part("tour-2", "# 後半\n")];
  const from = (body) => ({ book: "b", of: "start", slug: "start", body });
  const [moved] = relocateLinks([from(`[a](${url("tour", "後半")}) [b](${url("tour", "前半")})`), ...parts], "example");
  assert.equal(moved.body, `[a](${url("tour-2", "後半")}) [b](${url("tour", "前半")})`);
  // どの章にも無い見出しと、コードの囲みの中の見出しは、リンク先にならない
  assert.throws(() => relocateLinks([from(`[a](${url("tour", "囲みの中")})`), ...parts], "example"), /リンク先の見出しがありません/);
  // 本の全体を書き出しても止まらない（すべてのリンクの先に見出しがある）
  buildOnce("example-user");
});

test("公開の指定は冊ごとにでき、書き出し先で公開済みの冊は公開のまま残る", () => {
  const last = BOOKS.at(-1).slug;
  assert.deepEqual(publishTargets(String(BOOKS.length)), [last]);
  assert.deepEqual(publishTargets(`1, ${last}`), [BOOKS[0].slug, last]);
  assert.deepEqual(publishTargets(""), BOOKS.map((book) => book.slug));
  assert.throws(() => publishTargets("9"), /本がありません/);
  const books = build({ publish: [last] });
  for (const book of BOOKS) assert.match(books[book.slug]["config.yaml"], new RegExp(`^published: ${book.slug === last ? "true" : "false"}$`, "m"), book.slug);
  const draft = buildOnce()[BOOKS[0].slug]["config.yaml"];
  assert.match(keepPublished(draft, draft.replace("published: false", "published: true")), /^published: true$/m);
  assert.match(keepPublished(draft, draft), /^published: false$/m);
  assert.match(keepPublished(draft, ""), /^published: false$/m);
});

test("公式ドキュメントの訳は、原文の構成と合っている", () => {
  const failed = loadPages().map((page) => [page.id, checkPage(page)]).filter(([, errors]) => errors.length);
  assert.deepEqual(failed.map(([id, errors]) => `${id}: ${errors[0]}`), []);
});

test("公式ドキュメントの本文のページは、どれもちょうど1つの章に入る", () => {
  const used = REFERENCE.flatMap((c) => c.pages);
  const all = loadPages().map((p) => p.id).filter((id) => !id.startsWith("api/"));
  assert.deepEqual([...used].sort(), [...all].sort());
});

test("訳の章に、MUIのドキュメントの記法と変換の印が残っていない", () => {
  const files = flat(buildOnce("example-user"));
  const references = Object.entries(files).filter(([name]) => name.startsWith("ref-"));
  const apiTitles = loadPages().filter((p) => p.id.startsWith("api/")).map((p) => p.title);
  const whole = references.map(([, text]) => text).join("\n");
  for (const c of REFERENCE) if (!SUMMARIZED.includes(c.slug)) assert.ok(files[`${c.slug}.md`], `${c.slug}.md がある`);
  for (const [name, text] of references) {
    const c = { slug: name.replace(/\.md$/, "") };
    // コードのブロックの外だけを見る
    const prose = text.replace(/^(`{3,})[^\n]*\n[\s\S]*?\n\1$/gm, "");
    assert.doesNotMatch(prose, /[\uE000\uE001]/, `${c.slug}.md に変換の印が残っていない`);
    assert.doesNotMatch(prose, /^\s*\{\{"/m, `${c.slug}.md にデモの印が残っていない`);
    assert.doesNotMatch(prose, /^\s*:::(info|success|warning|error|annot)\s*$/m, `${c.slug}.md にMUIの囲みが残っていない`);
    // デモの画像（/images/mui-complete-manual/…）は、Zennのリポジトリの中の場所なので除く
    assert.doesNotMatch(prose, /\]\(\/(?!images\/mui-complete-manual\/)[a-z]/, `${c.slug}.md に公式サイトの相対リンクが残っていない`);
  }
  // APIのページは、どれもどこかの章の「APIリファレンス」に載る
  for (const title of apiTitles) assert.ok(whole.includes(`\n## ${title}\n`), `${title} がどの章にも無い`);
});

test("テーマの章に手で書いた表の既定値は、キーの一覧（keys.json）と同じ", () => {
  const { keys } = loadThemeKeys();
  const show = (value) => (value === undefined ? "" : typeof value === "string" ? value : JSON.stringify(value));
  let rows = 0;
  for (const slug of themeChapterSlugs()) {
    for (const line of fs.readFileSync(path.join(ROOT, "zenn", "theme", "chapters", `${slug}.md`), "utf8").split("\n")) {
      // 「| `キー` | `ライトの値` | `ダークの値` |」の形の行
      const m = line.match(/^\| `([A-Za-z0-9_.]+)` \| `([^`]*)` \| `([^`]*)` \|/);
      const key = m && keys[m[1]];
      if (!key) continue;
      rows += 1;
      assert.equal(m[2].replace(/\\\|/g, "|"), show(key.value), `${slug}.md の ${m[1]} のライトの値`);
      assert.equal(m[3].replace(/\\\|/g, "|"), show(key.dark === undefined ? key.value : key.dark), `${slug}.md の ${m[1]} のダークの値`);
    }
  }
  assert.ok(rows > 0);
});

test("この本のデモは、v9で削除されたSystem propsの書き方（color=\"text.secondary\"など）を使っていない", () => {
  const dir = path.join(ROOT, "zenn", "embed", "src", "book");
  for (const name of fs.readdirSync(dir, { recursive: true })) {
    if (!name.endsWith(".tsx")) continue;
    // 型は通るが色が当たらず、まわりの色を継ぐ。ダークのページの中の明るい箱で文字が見えなくなる
    assert.doesNotMatch(fs.readFileSync(path.join(dir, name), "utf8"), /\scolor="[A-Za-z]+\.[A-Za-z.]+"/, `zenn/embed/src/book/${name}`);
  }
});

// 直す前の書き方をわざと見せるデモ。道具が指摘する書き方を、ここに挙げた数だけ残してよい
const BEFORE_EXAMPLES = {
  "rule-loop-sx-to-styled/TaskRows.tsx": 1,
  "rule-palette-mode-apply-styles/DarkPanel.tsx": 1,
  "rule-raw-length-spacing/SpacingMultiples.tsx": 1,
  "reset-apply/PropsWin.tsx": 1,
  "sx-tutorial/NotesBefore.tsx": 4,
};

test("デモが読み込む部品のファイル（既定のexportの無いもの）は、どれも章にコードとして出ている", () => {
  const dir = path.join(ROOT, "zenn", "embed", "src", "book");
  const parts = fs
    .readdirSync(dir, { recursive: true })
    .filter((name) => /\.tsx?$/.test(name) && !/^export default /m.test(fs.readFileSync(path.join(dir, name), "utf8")))
    .map((name) => name.split(path.sep).join("/"))
    .sort();
  const chapters = path.join(ROOT, "zenn", "theme", "chapters");
  const shown = fs
    .readdirSync(chapters)
    .filter((name) => name.endsWith(".md"))
    .flatMap((name) => [...fs.readFileSync(path.join(chapters, name), "utf8").matchAll(/^\{\{code (\S+)/gm)].map((m) => m[1]))
    .sort();
  // 章のコードは、型の検査にかけたファイルをそのまま出す。章に出ていない部品があれば、章と見本のコードが分かれている
  assert.deepEqual(parts, shown);
  const theme = fs.readFileSync(path.join(dir, "reset-tutorial", "theme.ts"), "utf8").trimEnd();
  assert.equal(expandTheme("{{code reset-tutorial/theme.ts src/theme.ts}}"), `\`\`\`ts:src/theme.ts\n${theme}\n\`\`\``);
});

test("この本のデモは、道具の検査でループの中のsxと直書きの値が出ない（直す前を見せるデモを除く）", () => {
  const dir = path.join(ROOT, "zenn", "embed", "src", "book");
  const found = {};
  for (const site of auditDir(dir).sites) {
    if (site.priority === "LOW") continue;
    const name = path.relative(dir, site.file).split(path.sep).join("/");
    found[name] = (found[name] ?? 0) + 1;
  }
  // この本は「見た目はstyledとテーマに書く」と勧めているので、見本のコードも同じ決まりで書く
  assert.deepEqual(found, BEFORE_EXAMPLES, "場所は`node cli/mui-migrate.mjs audit zenn/embed/src/book`で確かめる");
});

test("書き出した章に、バージョンの決まっていないGitHubのリンク（/blob/-/）が残っていない", () => {
  for (const { slug } of BOOKS) {
    const dir = path.join(ROOT, "zenn", "books", slug);
    for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".md"))) {
      assert.doesNotMatch(fs.readFileSync(path.join(dir, f), "utf8"), /github\.com\/mui\/material-ui\/(?:blob|tree)\/-\//, `${slug}/${f}`);
    }
  }
});

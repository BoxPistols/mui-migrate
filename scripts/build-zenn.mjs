#!/usr/bin/env node
// rules/*.md（解説）、zenn/chapters/*.md（この本のために書いた章）、zenn/reference/ja/（MUI公式ドキュメントの訳）から、Zenn のブックを作る。
//   node scripts/build-zenn.mjs                     zenn/books/<slug>/ に書き出す（本は4冊。BOOKS）
//   node scripts/build-zenn.mjs --out <フォルダ>     Zenn に連携したリポジトリへ直接書き出す（<フォルダ>/books/<slug>/）
//   node scripts/build-zenn.mjs --user <Zennのユーザー名>  章どうしのリンクを Zenn の URL にする
//   node scripts/build-zenn.mjs --publish               本を公開の状態（published: true）で書き出す。付けなければ下書き
//   node scripts/build-zenn.mjs --publish 4             4冊めだけを公開の状態にする（番号かslugをカンマで区切って並べる）。書き出し先で公開済みの冊は、付けなくても公開のまま
//   node scripts/build-zenn.mjs --check             書き出さず、今あるファイルと同じかだけを確かめる（違えば終了コード 1）
// 解説を直すときは rules/ を、訳を直すときは zenn/reference/ja/ を直し、ここを実行し直す。書き出したファイルは直接直さない
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadRules } from "../rules/rules.mjs";
import { assignApi, referenceNote, renderReferenceUnits, resolveLinks, withoutMarks, zennId } from "./zenn-reference.mjs";
import { IMAGES, imagesIn } from "./zenn-images.mjs";
import { CHAPTER_MAX_CHARS, leadingHeading, packBalanced } from "./zenn-split.mjs";
import { expandTheme, readThemeChapter, resolveKeyLinks, themeIndex } from "./zenn-theme.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// MUI公式ドキュメントの訳の章。pages は zenn/reference/ja/ の下のページ（原文の docs/data/material の下と同じ名前）。
// APIのページは、原文のページが挙げているコンポーネントをもとに、章の終わりに載せる（assignApi）
const ref = (slug, title, pages) => ({ slug: `ref-${slug}`, from: "reference", title, pages });
const one = (dir, names) => names.map((n) => `${dir}/${n}/${n}`);

export const REFERENCE = [
  ref("start", "入門：概要・インストール・使い方", one("getting-started", ["overview", "installation", "usage"])),
  ref("learn", "入門：学習の資料・MCP・サンプル・テンプレート", [
    ...one("getting-started", ["learn", "mcp", "example-projects"]),
    "getting-started/templates/templates",
    ...["blog", "checkout", "crud-dashboard", "dashboard", "marketing-page", "sign-in", "sign-in-side", "sign-up"].map((n) => `getting-started/templates/${n}/README`),
  ]),
  ref("design-resources", "入門：デザインの資料とFigma", ["getting-started/design-resources/design-resources", ...one("design-resources", ["material-ui-for-figma", "material-ui-sync"])]),
  ref("support", "入門：サポート・バージョン・対応環境・アクセシビリティ", one("getting-started", ["support", "versions", "supported-platforms", "supported-components", "accessibility"])),
  ref("faq", "入門：よくある質問（FAQ）", one("getting-started", ["faq"])),

  ref("components", "部品：一覧とLab", ["all-components/all-components", "components/about-the-lab/about-the-lab"]),
  ref("autocomplete", "部品：Autocomplete", one("components", ["autocomplete"])),
  ref("buttons", "部品：Button・Button Group・Floating Action Button・Toggle Button", one("components", ["buttons", "button-group", "floating-action-button", "toggle-button"])),
  ref("selection", "部品：Checkbox・Radio Group・Switch", one("components", ["checkboxes", "radio-buttons", "switches"])),
  ref("select", "部品：Select・Number Field", one("components", ["selects", "number-field"])),
  ref("slider", "部品：Slider・Rating", one("components", ["slider", "rating"])),
  ref("text-field", "部品：Text Field・Textarea Autosize", one("components", ["text-fields", "textarea-autosize"])),
  ref("data-display", "部品：Avatar・Badge・Chip・Divider", one("components", ["avatars", "badges", "chips", "dividers"])),
  ref("icons", "部品：IconsとMaterial Icons", one("components", ["icons", "material-icons"])),
  ref("lists", "部品：List・Transfer List", one("components", ["lists", "transfer-list"])),
  ref("table", "部品：Table", one("components", ["table"])),
  ref("typography", "部品：Typography・Tooltip", one("components", ["typography", "tooltips"])),
  ref("alert", "部品：Alert・Snackbar", one("components", ["alert", "snackbars"])),
  ref("progress", "部品：Progress・Skeleton", one("components", ["progress", "skeleton"])),
  ref("dialogs", "部品：Dialog・Backdrop・Modal", one("components", ["dialogs", "backdrop", "modal"])),
  ref("accordion", "部品：Accordion・App Bar", one("components", ["accordion", "app-bar"])),
  ref("cards", "部品：Card・Paper", one("components", ["cards", "paper"])),
  ref("navigation", "部品：Bottom Navigation・Breadcrumbs・Link・Pagination", one("components", ["bottom-navigation", "breadcrumbs", "links", "pagination"])),
  ref("drawer", "部品：Drawer", one("components", ["drawers"])),
  ref("menus", "部品：Menu・Menubar", one("components", ["menus", "menubar"])),
  ref("tabs", "部品：Tabs", one("components", ["tabs"])),
  ref("steppers", "部品：Stepper・Speed Dial", one("components", ["steppers", "speed-dial"])),
  ref("layout", "部品：Box・Container・Grid・Stack", one("components", ["box", "container", "grid", "stack"])),
  ref("image-list", "部品：Image List・Masonry・Timeline", one("components", ["image-list", "masonry", "timeline"])),
  ref("utils", "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions", one("components", ["click-away-listener", "no-ssr", "popover", "popper", "portal", "transitions"])),
  ref("css-baseline", "部品：CSS Baseline・InitColorSchemeScript・useMediaQuery", one("components", ["css-baseline", "init-color-scheme-script", "use-media-query"])),

  ref("customize", "カスタマイズ：カスタマイズの方法とコンポーネントの構造の上書き", one("customization", ["how-to-customize", "overriding-component-structure"])),
  ref("dark-mode", "カスタマイズ：ダークモード", one("customization", ["dark-mode"])),
  ref("palette", "カスタマイズ：カラーとパレット", one("customization", ["color", "palette"])),
  ref("theming", "カスタマイズ：テーマと既定のテーマ", one("customization", ["theming", "default-theme"])),
  ref("theme-components", "カスタマイズ：テーマでのコンポーネントの設定と、テーマに対応したコンポーネントの作り方", one("customization", ["theme-components", "creating-themed-components"])),
  ref("theme-typography", "カスタマイズ：タイポグラフィ", one("customization", ["typography"])),
  ref("theme-scales", "カスタマイズ：余白・ブレークポイント・コンテナクエリ・形・z-index・密度・トランジション", one("customization", ["spacing", "breakpoints", "container-queries", "shape", "z-index", "density", "transitions"])),
  ref("css-variables", "カスタマイズ：CSSテーマ変数", ["overview", "usage", "configuration", "native-color"].map((n) => `customization/css-theme-variables/${n}`)),
  ref("css-advanced", "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示", one("customization", ["css-layers", "shadow-dom", "right-to-left", "focus-visible"])),

  ref("api-composition", "ガイド：APIの設計方針とコンポジション", one("guides", ["api", "composition"])),
  ref("typescript", "ガイド：TypeScriptと、拡張できるテーマの作り方", one("guides", ["typescript", "building-extensible-themes"])),
  ref("performance", "ガイド：バンドルサイズ・サーバーレンダリング・CSP", one("guides", ["minimizing-bundle-size", "server-rendering", "content-security-policy"])),
  ref("responsive-l10n", "ガイド：レスポンシブUI・多言語対応・テスト", one("guides", ["responsive-ui", "localization", "testing"])),

  ref("nextjs", "連携：Next.js", one("integrations", ["nextjs"])),
  ref("routing", "連携：ルーティング・styled-components・テーマのスコープ", one("integrations", ["routing", "styled-components", "theme-scoping"])),
  ref("tailwind", "連携：Tailwind CSS v4", ["integrations/tailwindcss/tailwindcss-v4"]),
  ref("interoperability", "連携：ほかのスタイルの書き方との併用", one("integrations", ["interoperability"])),

  ref("experimental", "実験的なAPI：クラス名のジェネレーターと密度の強化", one("experimental-api", ["classname-generator", "enhance-density"])),
  ref("pigment-css", "実験的なAPI：Pigment CSS", one("experimental-api", ["pigment-css"])),

  ref("upgrade-v9", "移行：v9へのアップグレード", ["migration/upgrade-to-v9/upgrade-to-v9"]),
  ref("deprecated-apis", "移行：非推奨のAPIからの移行", one("migration", ["migrating-from-deprecated-apis"])),
  ref("upgrade-v7", "移行：v7へのアップグレード", ["upgrade-to-v7", "migrating-from-deprecated-apis", "upgrade-to-native-color"].map((n) => `migration/upgrade-to-v7/${n}`)),
  ref("upgrade-v6", "移行：v6へのアップグレードとGrid v2", ["migration/upgrade-to-v6/upgrade-to-v6", "migration/upgrade-to-grid-v2/upgrade-to-grid-v2"]),
  ref("migrate-pigment", "移行：Pigment CSSへの移行", ["migration/upgrade-to-v6/migrating-to-pigment-css"]),
  ref("migration-v4", "移行：v4からv5へ", ["migration-v4", "troubleshooting"].map((n) => `migration/migration-v4/${n}`)),
  ref("v5-style-changes", "移行：v5の破壊的変更（スタイルとテーマ）", ["migration/migration-v4/v5-style-changes"]),
  ref("v5-component-changes", "移行：v5の破壊的変更（コンポーネント）", ["migration/migration-v4/v5-component-changes"]),
  ref("migrating-from-jss", "移行：JSSからの移行", ["migration/migration-v4/migrating-from-jss"]),
  ref("migration-old", "移行：v3以前からの移行と、日付の部品の移行", one("migration", ["migration-v3", "migration-v0x", "pickers-migration"])),

  ref("discover", "そのほか：ロードマップ・ビジョン・変更履歴・事例・関連プロジェクト・スポンサー", one("discover-more", ["roadmap", "vision", "changelog", "showcase", "related-projects", "backers"])),
];

// 名前だけではどの章のAPIか決まらないもの（複数の章が挙げていて、名前がどのページとも合わない）
const API_HOME = {
  collapse: "ref-utils", fade: "ref-utils", grow: "ref-utils", slide: "ref-utils", zoom: "ref-utils",
  "form-control": "ref-text-field", "form-helper-text": "ref-text-field", "input-label": "ref-text-field", "outlined-input": "ref-text-field",
  "table-pagination-actions": "ref-table",
  "form-label": "ref-selection", "form-group": "ref-selection", "form-control-label": "ref-selection",
  "icon-button": "ref-buttons", "menu-list": "ref-menus", "menu-item": "ref-menus",
  "list-item-icon": "ref-lists", "list-item-text": "ref-lists", "list-subheader": "ref-lists",
};

// テーマで見た目を直す手順の章（zenn/theme/chapters/）。MUIリセット、Tailwind CSSに慣れた人向けの実践、Material Design 3との関係の順
const GUIDES = [
  "reset-overview",
  "reset-flat",
  "reset-compact",
  "reset-inputs",
  "reset-motion-text",
  "reset-color",
  "reset-apply",
  "reset-tutorial",
  "practice-tailwind-mapping",
  "practice-tokens",
  "practice-primitives",
  "practice-variants",
  "md3-status",
  "md3-differences",
];

// 章の書き方。from: "chapter" は zenn/chapters/ の章、"merge" は zenn/chapters/ の章をいくつか1章にまとめたもの、
// "reference" は公式ドキュメントの訳、"theme" はテーマのキーの章（zenn/theme/chapters/）、"rule" は解説を1つそのまま、
// "sections" は解説の中の見出しを選んで1章にする（入口のページは、選び方・道具の使い方・言葉の意味に分ける）
const refs = (...names) =>
  names.map((name) => {
    const chapter = REFERENCE.find((c) => c.slug === `ref-${name}`);
    if (!chapter) throw new Error(`訳の章がありません: ref-${name}`);
    return chapter;
  });
// テーマのキーの章（zenn/theme/chapters/key-<名前>.md）の並び。色、文字、寸法と動き、関数、sx の順
const THEME = [
  "palette-primary", "palette-secondary", "palette-error", "palette-warning", "palette-info", "palette-success",
  "palette-text", "palette-background", "palette-action", "palette-common-grey", "palette-options",
  "palette-tokens-1", "palette-tokens-2", "color-schemes", "css-variables",
  "typography-base", "typography-headings", "typography-body", "typography-labels",
  "spacing", "shape", "shadows", "breakpoints", "z-index", "transitions", "mixins-direction", "functions",
  "sx-overview", "sx-spacing", "sx-color-border", "sx-sizing-display", "sx-typography",
];
// v6より前からの移行の訳は、本には全文を載せず、早見表の章（zenn/chapters/migration-history.md）にまとめる。
// 読者の多くはv7以降から上げるので、古い移行の訳が1冊めの約3割を占めていた。原文は早見表の各節からリンクする
export const SUMMARIZED = ["upgrade-v6", "migrate-pigment", "migration-v4", "v5-style-changes", "v5-component-changes", "migrating-from-jss", "migration-old"].map((n) => `ref-${n}`);
// どの本にも、最初に「この本について」と「ライセンスと原文の出どころ」を置く
const HEAD = [
  { slug: "intro", from: "chapter" },
  { slug: "license", from: "chapter" },
];
const SERIES = "MUI完全日本語マニュアル";
const TOPICS = ["mui", "react", "typescript", "css", "frontend"];
const UNOFFICIAL = "MUI公式の翻訳ではなく、有志による非公式の翻訳です。";

// 本は4冊に分ける。Zenn の本は1冊が100章まで、章の本文が50,000字までで、訳とデモの見本は1冊に収まらない。
// slug は Zenn の決まりで、半角英数字とハイフン・アンダースコアの 12〜50 文字
export const BOOKS = [
  {
    slug: "mui-complete-manual",
    label: "（1）入門・カスタマイズ・移行",
    contents: "早わかりの5章と、公式ドキュメントの入門、カスタマイズ、ガイド、連携、実験的なAPI、移行の訳",
    summary: `MUI（Material UI）v9.6の公式ドキュメントを日本語に訳し、注釈を足したリファレンスの1冊めです。全体をつかむための早わかりの5章と、入門、カスタマイズ、ガイド、ほかのライブラリとの連携、実験的なAPI、バージョンの移行の訳を収めています。v6より前からの移行は早見表にまとめ、原文へリンクしています。デモは画面の見本とコードで載せています。${UNOFFICIAL}`,
    chapters: [
      ...HEAD,
      { slug: "tour-start", from: "merge", title: "早わかり：インストールと部品の全体像", parts: ["getting-started", "components-overview"] },
      { slug: "tour-theme", from: "merge", title: "早わかり：テーマ", parts: ["theme-basics", "theme-components", "dark-mode-css-variables", "theme-typescript"] },
      { slug: "tour-layout", from: "merge", title: "早わかり：レイアウトとレスポンシブ", parts: ["layout", "responsive"] },
      { slug: "tour-screens", from: "merge", title: "早わかり：画面を作る", parts: ["composition", "forms", "overlays", "lists-tables"] },
      { slug: "tour-app", from: "merge", title: "早わかり：アプリに組み込んで運用する", parts: ["nextjs", "bundle-and-performance", "accessibility", "localization-and-testing", "upgrade"] },
      ...refs("start", "learn", "design-resources", "support", "faq"),
      ...refs("customize", "dark-mode", "palette", "theming", "theme-components", "theme-typography", "theme-scales", "css-variables", "css-advanced"),
      ...refs("api-composition", "typescript", "performance", "responsive-l10n"),
      ...refs("nextjs", "routing", "tailwind", "interoperability"),
      ...refs("experimental", "pigment-css"),
      ...refs("upgrade-v9", "deprecated-apis", "upgrade-v7"),
      { slug: "migration-history", from: "chapter" },
      ...refs("discover"),
    ],
  },
  {
    slug: "mui-complete-manual-2",
    label: "（2）部品：入力とデータの表示",
    contents: "公式ドキュメントの部品のうち、入力（AutocompleteからText Fieldまで）とデータの表示（AvatarからTypographyまで）の訳とAPIリファレンス",
    summary: `MUI（Material UI）v9.6の公式ドキュメントを日本語に訳し、注釈を足したリファレンスの2冊めです。部品のうち、入力（Autocomplete、Button、Checkbox、Select、Slider、Text Fieldなど）とデータの表示（Avatar、Chip、List、Table、Typographyなど）のページと、そのAPIリファレンスを収めています。デモは画面の見本とコードで載せています。${UNOFFICIAL}`,
    chapters: [...HEAD, ...refs("components", "autocomplete", "buttons", "selection", "select", "slider", "text-field", "data-display", "icons", "lists", "table", "typography")],
  },
  {
    slug: "mui-complete-manual-3",
    label: "（3）部品：フィードバック・ナビゲーション・レイアウト",
    contents: "公式ドキュメントの部品のうち、フィードバック、サーフェス、ナビゲーション、レイアウト、ユーティリティの訳とAPIリファレンス",
    summary: `MUI（Material UI）v9.6の公式ドキュメントを日本語に訳し、注釈を足したリファレンスの3冊めです。部品のうち、フィードバック（Alert、Dialog、Progressなど）、サーフェス（Accordion、Card、Paperなど）、ナビゲーション（Drawer、Menu、Tabs、Stepperなど）、レイアウト（Box、Grid、Stackなど）、ユーティリティのページと、そのAPIリファレンスを収めています。デモは画面の見本とコードで載せています。${UNOFFICIAL}`,
    chapters: [...HEAD, ...refs("alert", "progress", "dialogs", "accordion", "cards", "navigation", "drawer", "menus", "tabs", "steppers", "layout", "image-list", "utils", "css-baseline")],
  },
  {
    slug: "mui-complete-manual-4",
    label: "（4）テーマ：MUIリセット・全キー・見た目を書く場所",
    contents: "既定の見た目をテーマで直す「MUIリセット」と、手を動かして確かめる2つのチュートリアル、独自の色や部品を足す「実践」、Material Design 3との関係、既定のテーマのキーを1つずつ説明する章、見た目を書く3つの場所（sx・styled・テーマ）の使い分けの章",
    summary: `MUI（Material UI）v9.6のリファレンスの4冊めです。既定の見た目（濃い影、大文字のボタン、大きな部品、動くラベル）をテーマだけでフラットでコンパクトに直す「MUIリセット」の手順、独自の色・部品・バリアントを足す「実践」、Material Design 3との関係を、変える前と後を並べたデモで説明します。新しいプロジェクトで通して手を動かすチュートリアルも2つあります。あわせて、既定のテーマのキーを1つずつ取り上げた章と、見た目を書く3つの場所（sx・styled・テーマ）の使い分けの章を収めています。この本の文章は訳ではなく、MUIのソースと公式ドキュメント（v9.6.0）で確かめて書いたものです。MUI公式の本ではありません。`,
    chapters: [
      ...HEAD,
      ...GUIDES.map((slug) => ({ slug, from: "theme" })),
      ...THEME.map((name) => ({ slug: `key-${name}`, from: "theme" })),
      // 全キーの一覧。説明のある章へのリンクは、章を分けたあとで付ける
      { slug: "key-index", from: "theme-index" },
      { slug: "choosing", from: "sections", rule: "start", title: "sx・styled・テーマの使い分け", sections: ["mui-migrateは何をするか", "使い分けの表"], refs: true },
      { slug: "one-off-sx", from: "rule" },
      { slug: "loop-sx-to-styled", from: "rule" },
      { slug: "dynamic-sx-in-loop", from: "rule" },
      { slug: "theme-variants", from: "rule" },
      { slug: "theme-override", from: "rule" },
      { slug: "typography-variant", from: "rule" },
      { slug: "raw-color-token", from: "rule" },
      { slug: "raw-length-spacing", from: "rule" },
      { slug: "palette-mode-apply-styles", from: "rule" },
      { slug: "icons", from: "rule" },
      // 手で直すチュートリアル。道具の章の前に置き、道具が何を代わりにやるのかが分かるようにする
      { slug: "sx-tutorial", from: "theme" },
      {
        slug: "tool",
        from: "sections",
        rule: "start",
        title: "mui-migrateで直す",
        sections: ["道具を入れる", "実行する", "出力の読み方", "見た目が変わっていないか確かめる", "AIへの頼み方"],
      },
      { slug: "qa", from: "rule" },
      { slug: "glossary", from: "sections", rule: "start", title: "言葉の意味", sections: ["言葉の意味"], bare: true },
    ],
  },
].map((book) => ({ ...book, title: `${SERIES}${book.label}`, topics: TOPICS }));

const ALL = BOOKS.flatMap((book) => book.chapters);

// 解説と、この本のために書いた章どうしのリンク（[…](loop-sx-to-styled.md)）が指す先。
// 入口のページへのリンクは、選び方の表がある章に向ける。1章にまとめた章は、まとめた先の章の中の見出しに向ける
const MERGED = Object.fromEntries(ALL.filter((c) => c.from === "merge").flatMap((c) => c.parts.map((part) => [part, c.slug])));
const chapterOfRule = (id) => (id === "start" ? "choosing" : MERGED[id] ?? id);
// 章がある本。同じ章（「この本について」など）が何冊にもあるときは、いま組み立てている本を選ぶ
const bookOf = (slug, current) => (BOOKS.find((b) => b.slug === current && b.chapters.some((c) => c.slug === slug)) ?? BOOKS.find((b) => b.chapters.some((c) => c.slug === slug)))?.slug;

function linker(user, titles, partTitles, current) {
  return (markdown) =>
    markdown.replace(/\[([^\]]+)\]\(([a-z0-9-]+)\.md\)/g, (_, label, id) => {
      const slug = chapterOfRule(id);
      if (!titles[slug]) throw new Error(`リンク先の章がありません: ${id}.md`);
      const part = MERGED[id] ? partTitles[id] : "";
      const home = bookOf(slug, current);
      // Zenn のブックは、章どうしを相対パスでは結べない。ユーザー名が分かるときだけ URL にし、分からないときは章の名前で示す
      if (user) return `[${label}](https://zenn.dev/${user}/books/${home}/viewer/${slug}${part ? `#${zennId(part, new Set())}` : ""})`;
      const where = home === current ? "" : `「${BOOKS.find((b) => b.slug === home).title}」の`;
      return part ? `${where}「${titles[slug]}」の章の「${part}」` : `${where}「${titles[slug]}」の章`;
    });
}

// 章の中の見出しに、Zennが付けるid（h1〜h4）
function headingIds(body) {
  const used = new Set();
  let fence = "";
  for (const line of body.split("\n")) {
    const mark = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (mark && mark[1][0] === fence[0] && mark[1].length >= fence.length && !mark[2].trim()) fence = "";
    } else if (mark) fence = mark[1];
    else {
      const heading = line.match(/^#{1,4} (.*)$/);
      if (heading) zennId(heading[1], used);
    }
  }
  return used;
}

// linker は章を分ける前の slug でURLを作る。見出しが2つめからの章（-2、-3）に入ったときは、その章のURLに直す。
// どの章にも無い見出しを指しているときは、書き出しを止める（Zennでは、章の先頭が開くだけで誤りに気づけない）
export function relocateLinks(chapters, user) {
  if (!user) return chapters;
  const ids = new Map(chapters.map((c) => [`${c.book}/${c.slug}`, headingIds(c.body)]));
  const family = (book, slug) => {
    const of = chapters.find((c) => c.book === book && c.slug === slug)?.of;
    return chapters.filter((c) => c.book === book && c.of === of);
  };
  const link = new RegExp(`(https://zenn\\.dev/${user}/books/([a-z0-9-]+)/viewer/)([a-z0-9-]+)#((?:[^\\s()"]|\\([^\\s()"]*\\))+)`, "g");
  return chapters.map((chapter) => ({
    ...chapter,
    body: chapter.body.replace(link, (all, base, book, slug, id) => {
      if (ids.get(`${book}/${slug}`)?.has(id)) return all;
      const home = family(book, slug).find((c) => ids.get(`${c.book}/${c.slug}`).has(id));
      if (!home) throw new Error(`リンク先の見出しがありません: ${chapter.book}/${chapter.slug} → ${book}/${slug}#${decodeURIComponent(id)}`);
      return `${base}${home.slug}#${id}`;
    }),
  }));
}

const frontMatter = (title) => `---\ntitle: ${JSON.stringify(title)}\n---\n`;

const refsBlock = (refs) => (refs.length ? `\n## MUI公式のページ\n\n${refs.map((r) => `- [${r.label}](${r.url})`).join("\n")}\n` : "");

function readChapter(slug) {
  const text = fs.readFileSync(path.join(ROOT, "zenn", "chapters", `${slug}.md`), "utf8");
  const m = text.match(/^---\ntitle: (.+)\n---\n/);
  if (!m) throw new Error(`zenn/chapters/${slug}.md の先頭に title がありません`);
  // {{demo <名前>}} の行は、デモの見本とコードになる（書き方は zenn/theme/README.md）
  return { title: m[1].replace(/^"(.*)"$/, "$1"), body: expandTheme(text.slice(m[0].length), slug) };
}

// 解説（rules/*.md）は検査の画面でも使うので、デモの印を書けない。どの見出しの終わりにどのデモを入れるかを、
// zenn/chapters/rule-demos.json に { "<解説のid>": { "<見出し>": ["<デモの名前>", …] } } の形で持つ
const RULE_DEMOS_FILE = path.join(ROOT, "zenn", "chapters", "rule-demos.json");
export const RULE_DEMOS = fs.existsSync(RULE_DEMOS_FILE) ? JSON.parse(fs.readFileSync(RULE_DEMOS_FILE, "utf8")) : {};
const ruleDemos = (id, heading) => (RULE_DEMOS[id]?.[heading] ?? []).map((name) => `\n${expandTheme(`{{demo ${name}}}`, id)}\n`).join("");

// 「この本について」の中の {{volumes}} の行を、4冊の一覧にする。読んでいる本には印を付ける
function volumes(current, user) {
  return [
    "| 本 | 中身 |",
    "|---|---|",
    ...BOOKS.map((b) => `| ${user && b.slug !== current ? `[${b.label}](https://zenn.dev/${user}/books/${b.slug})` : b.label}${b.slug === current ? "（この本）" : ""} | ${b.contents} |`),
  ].join("\n");
}

// Zenn の章の題は70字まで
const TITLE_MAX = 70;
// 分ける前の長さの目安。リンクをZennのURLに置き換えると長くなるので、上限より小さくしておく。
// それでも超えた章は、その章だけ目安を下げて分け直す（build の繰り返し）
const SOFT_LIMIT = CHAPTER_MAX_CHARS - 4000;
const HARD_LIMIT = CHAPTER_MAX_CHARS - 1000;
// 訳の章の先頭の囲みのぶん
const NOTE_ROOM = 2500;

// 1つの章を、上限に収まる章に分ける。分けた章の slug は、2つめから -2、-3 を付ける
function divide(draft, limit) {
  const reference = draft.from === "reference";
  const { parts } = packBalanced(draft.units, limit - (reference ? NOTE_ROOM : 0));
  return parts.map((units, i) => {
    const text = units.map((u) => u.text.trim()).join("\n\n");
    const lead = withoutMarks(leadingHeading(text));
    const numbered = parts.length > 1 ? `${draft.title}（${i + 1}/${parts.length}）` : draft.title;
    // 2つめからは、最初の見出しを題に足す（目次で中身が分かるように）。70字を超えるときは足さない
    const title = i > 0 && lead && `${numbered}${lead}`.length <= TITLE_MAX ? `${numbered}${lead}` : numbered;
    const note = reference ? `${referenceNote([...new Set(units.map((u) => u.page))], { part: i + 1, parts: parts.length, embed: imagesIn(text).length > 0 })}\n\n` : "";
    return { book: draft.book, of: draft.slug, from: draft.from, slug: i === 0 ? draft.slug : `${draft.slug}-${i + 1}`, title, body: note + text };
  });
}

// `--publish`の後ろの指定（冊の番号かslug、カンマ区切り）を、本のslugの並びにする。指定が無ければ全部
export function publishTargets(spec = "") {
  if (!spec) return BOOKS.map((book) => book.slug);
  return spec.split(",").map((raw) => {
    const name = raw.trim();
    const book = /^\d+$/.test(name) ? BOOKS[Number(name) - 1] : BOOKS.find((b) => b.slug === name);
    if (!book) throw new Error(`--publish: 本がありません: ${name}（1〜${BOOKS.length}の番号か、本のslugを書きます）`);
    return book.slug;
  });
}

// 書き出し先で公開済みの冊は、公開のままにする。1冊ずつ公開していくときに、前に公開した冊を下書きへ戻さないため
export function keepPublished(config, existing = "") {
  return /^published: true$/m.test(existing) ? config.replace(/^published: false$/m, "published: true") : config;
}

// 返すのは { <本のslug>: { "<章>.md": 本文, "config.yaml": 設定 } }。publishは、公開の状態にする本のslugの並び（trueなら全部）
export function build({ user = "", publish = false } = {}) {
  const published = (slug) => publish === true || (Array.isArray(publish) && publish.includes(slug));
  const rules = loadRules();
  // 見出しの書き誤りで、デモが黙って抜けないようにする
  for (const [id, byHeading] of Object.entries(RULE_DEMOS)) {
    if (!rules[id]) throw new Error(`zenn/chapters/rule-demos.json: 解説がありません: ${id}`);
    for (const heading of Object.keys(byHeading)) {
      if (!rules[id].sections.some((s) => s.heading === heading)) throw new Error(`zenn/chapters/rule-demos.json: ${id}.md に見出し「${heading}」がありません`);
    }
  }
  const apis = assignApi(REFERENCE, API_HOME);
  const partTitles = {};
  const read = (c, book) => {
    if (c.from === "chapter") {
      const chapter = readChapter(c.slug);
      return { ...c, ...chapter, body: chapter.body.replace(/^\{\{volumes\}\}$/m, () => volumes(book.slug, user)) };
    }
    if (c.from === "merge") {
      const parts = c.parts.map((slug) => readChapter(slug));
      c.parts.forEach((slug, i) => (partTitles[slug] = parts[i].title));
      return { ...c, body: parts.map((p) => `# ${p.title}\n\n${p.body.trim()}\n`).join("\n") };
    }
    if (c.from === "reference") return { ...c, units: renderReferenceUnits(c, apis[c.slug]) };
    if (c.from === "theme") return { ...c, ...readThemeChapter(c.slug) };
    if (c.from === "theme-index") return { ...c, ...themeIndex() };
    const rule = rules[c.rule ?? c.slug];
    if (!rule) throw new Error(`解説がありません: ${c.rule ?? c.slug}`);
    const picked = c.from === "rule" ? rule.sections : c.sections.map((heading) => {
      const s = rule.sections.find((x) => x.heading === heading);
      if (!s) throw new Error(`${rule.id}.md に見出し「${heading}」がありません`);
      return s;
    });
    // 見出しが1つだけの章は、章の題と重なるので見出しを出さない
    const body = picked.map((s) => (c.bare ? `${s.markdown}\n` : `## ${s.heading}\n\n${s.markdown}\n`) + ruleDemos(rule.id, s.heading)).join("\n");
    const lead = c.from === "rule" ? `${rule.summary}\n\n` : "";
    const refs = c.from === "rule" || c.refs ? refsBlock(rule.refs) : "";
    return { ...c, title: c.title ?? rule.title, body: lead + body + refs };
  };
  const read1 = BOOKS.flatMap((book) => book.chapters.map((c) => ({ ...read(c, book), book: book.slug })));
  const titles = Object.fromEntries(read1.map((d) => [d.slug, d.title]));
  const drafts = read1.map((d) => (d.units ? d : { ...d, units: [{ text: linker(user, titles, partTitles, d.book)(d.body) }] }));

  // 分ける → リンクを解く → 長さを確かめる。訳の章の中のリンクは、章が出そろってから解く（見出しのidを章ごとに数えるため）
  const limits = {};
  let chapters;
  for (let round = 0; ; round++) {
    const divided = drafts.flatMap((d) => divide(d, limits[`${d.book}/${d.slug}`] ?? SOFT_LIMIT));
    chapters = relocateLinks(resolveKeyLinks(resolveLinks(divided, { user }).chapters, { user, idOf: zennId }), user).map((c) => ({ ...c, text: `${frontMatter(c.title)}\n${c.body.replace(/\n{3,}/g, "\n\n").trimEnd()}\n` }));
    const over = chapters.filter((c) => c.text.length > HARD_LIMIT);
    if (!over.length) break;
    if (round >= 8) throw new Error(`章が上限に収まりません: ${over.map((c) => `${c.book}/${c.slug}（${c.text.length}字）`).join("、")}`);
    for (const c of over) {
      const key = `${c.book}/${c.of}`;
      // リンクを解くと長くなる章（全キーの索引など）は、長くなった割合で目安を下げる。超えた字数をそのまま引くと、下げすぎて細かく分かれる
      const limit = limits[key] ?? SOFT_LIMIT;
      limits[key] = Math.min(limit - 500, Math.floor((limit * HARD_LIMIT * 0.97) / c.text.length));
    }
  }

  const books = {};
  for (const book of BOOKS) {
    const own = chapters.filter((c) => c.book === book.slug);
    const files = Object.fromEntries(own.map((c) => [`${c.slug}.md`, c.text]));
    if (Object.keys(files).length !== own.length) throw new Error(`章の slug が重なっています: ${book.slug}`);
    files["config.yaml"] = [
      `title: ${JSON.stringify(book.title)}`,
      `summary: ${JSON.stringify(book.summary)}`,
      `topics: [${book.topics.map((t) => JSON.stringify(t)).join(", ")}]`,
      // 公開するときは`--publish`を付けて書き出す（付けなければ下書き）。価格の0は無料
      `published: ${published(book.slug) ? "true" : "false"}`,
      "price: 0",
      "chapters:",
      ...own.map((c) => `  - ${c.slug}`),
      "",
    ].join("\n");
    books[book.slug] = files;
  }
  return books;
}

function main() {
  const args = process.argv.slice(2);
  const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : "");
  const outRoot = value("--out") ? path.resolve(value("--out")) : path.join(ROOT, "zenn");
  const next = args[args.indexOf("--publish") + 1];
  const publish = args.includes("--publish") ? publishTargets(next && !next.startsWith("--") ? next : "") : false;
  const books = build({ user: value("--user"), publish });
  for (const [slug, files] of Object.entries(books)) {
    const config = path.join(outRoot, "books", slug, "config.yaml");
    if (fs.existsSync(config)) files["config.yaml"] = keepPublished(files["config.yaml"], fs.readFileSync(config, "utf8"));
  }
  if (args.includes("--check")) {
    const stale = Object.entries(books).flatMap(([slug, files]) => {
      const dir = path.join(outRoot, "books", slug);
      return Object.entries(files).filter(([name, text]) => !fs.existsSync(path.join(dir, name)) || fs.readFileSync(path.join(dir, name), "utf8") !== text).map(([name]) => `${slug}/${name}`);
    });
    if (stale.length) {
      console.error(`ブックが解説と合っていません（${stale.join("、")}）。node scripts/build-zenn.mjs を実行してください`);
      process.exit(1);
    }
    console.log("ブックは解説と合っています");
    return;
  }
  for (const [slug, files] of Object.entries(books)) {
    const dir = path.join(outRoot, "books", slug);
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), text);
    // 表紙は zenn/cover/cover.html を ?v=<冊の番号> で描いた画像（1000×1400）を写す
    const number = BOOKS.findIndex((book) => book.slug === slug) + 1;
    fs.copyFileSync(path.join(ROOT, "zenn", "cover", `cover-${number}.png`), path.join(dir, "cover.png"));
    // 章を外したりまとめたりしたときに、前の章のファイルが残らないようにする
    for (const name of fs.readdirSync(dir)) if (name.endsWith(".md") && !files[name]) fs.rmSync(path.join(dir, name));
    console.log(`${Object.keys(files).length - 1} 章を書き出しました: ${dir}`);
  }
  // Zenn に連携したリポジトリへ書き出すときは、章が参照している画像を /images へ写す（Zenn は、リポジトリの直下の /images の画像だけを出す）。
  // このリポジトリの中（zenn/books）へ書き出すときは写さない。画像のもとは zenn/reference/images にある
  if (value("--out")) {
    const used = new Set(Object.values(books).flatMap((files) => Object.values(files).flatMap((text) => imagesIn(text))));
    const dir = path.join(outRoot, "images", "mui-complete-manual");
    for (const name of used) {
      fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
      fs.copyFileSync(path.join(IMAGES, name), path.join(dir, name));
    }
    // 使わなくなった画像を残さない
    const walk = (folder) => (fs.existsSync(folder) ? fs.readdirSync(folder, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(folder, e.name)) : [path.join(folder, e.name)])) : []);
    for (const file of walk(dir)) if (!used.has(path.relative(dir, file).split(path.sep).join("/"))) fs.rmSync(file);
    console.log(`画像 ${used.size} 枚を写しました: ${dir}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

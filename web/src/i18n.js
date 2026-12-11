// 変換ページの表示言語。日本語はHTMLに書いたものをそのまま使い、英語のときだけ下の表で置き換える。
// 言語の選択はトップのページ（visual-test）と同じキーに保存し、どちらのページで選んでも揃うようにする。
(function () {
  "use strict";
  const LANG_KEY = "mui-migrate:lang";

  // 保存した選択 → URLの ?lang= → ブラウザの言語の順に決める。日本語以外のブラウザは英語にする
  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "ja" || q === "en") return q;
    try {
      const v = localStorage.getItem(LANG_KEY);
      if (v === "ja" || v === "en") return v;
    } catch (e) {}
    return (navigator.language || "").toLowerCase().startsWith("ja") ? "ja" : "en";
  }

  const STATIC_EN = {
    "mui-migrate: sxからstyledへの変換": "mui-migrate: convert sx to styled",
    "mui-migrateのトップへ": "Go to the mui-migrate home page",
    "ページ": "Pages",
    "MUIリセット": "MUI reset",
    "変換の過程": "Conversion steps",
    "解説とQ&A": "Guide & Q&A",
    "速さの測定": "Benchmarks",
    "変換ツール": "Converter",
    "使い方と、各設定・色付けの意味": "How to use it, and what each setting and highlight means",
    "ヘルプ": "Help",
    "配色": "Color scheme",
    "ライト": "Light",
    "ダーク": "Dark",
    "表示言語": "Language",
    "変換の設定": "Conversion settings",
    "paletteなどをtheme.vars経由で参照します。CSS変数のテーマ（cssVariables: true）を使っているときに選びます":
      "References palette and other values through theme.vars. Choose it when your theme uses CSS variables (cssVariables: true)",
    "変わる値も移す": "Move dynamic values",
    "ループの変数などで変わる値も、styledに移します。条件で切り替わる値はpropsとvariantsに、文字列の値はCSS変数にします":
      "Also moves values that depend on loop variables and other local variables into styled. Values switched by a condition become props and variants; string values become CSS variables",
    "styledの定義を置く場所。ファイル内の定数を参照しているときは、常に末尾に置きます":
      "Where the styled definitions go. When they reference constants in the file, they always go at the end",
    "定義": "Definitions",
    "定義の置き場所": "Where definitions go",
    "ファイルの末尾": "End of file",
    "importの直後": "After imports",
    "貼り付けたときに、最初からチェックを入れておく箇所": "Which places are checked when you paste code",
    "最初に選ぶ": "Preselect",
    "最初に選ぶ箇所": "Places to preselect",
    "変換できるものすべて": "Everything convertible",
    "繰り返し描画だけ": "Repeated renders only",
    "繰り返し描画とキー5個以上": "Repeated renders and 5+ keys",
    "表示するパネル": "Panels to show",
    "変換前のパネルを表示する・隠す": "Show or hide the Before panel",
    "変換後のパネルを表示する・隠す": "Show or hide the After panel",
    "変換する箇所の一覧を表示する・隠す": "Show or hide the list of places to convert",
    "パネルの幅と表示を最初の状態に戻す": "Reset panel widths and visibility",
    "変換前": "Before",
    "変換後": "After",
    "一覧": "List",
    "幅を戻す": "Reset widths",
    "見本のコード（タスク一覧）を読み込む": "Load the sample code (a task list)",
    "見本": "Sample",
    "入力を空にする": "Clear the input",
    "空にする": "Clear",
    "変換前のコード": "Code before conversion",
    "sxを含む.tsxのコードを貼り付けると、自動で変換します": "Paste .tsx code that uses sx and it is converted automatically",
    "変換前と変換後の幅": "Width of Before and After",
    "変換後と一覧の幅": "Width of After and the list",
    "表示": "View",
    "変換後のコードだけを表示する": "Show only the converted code",
    "変換前との差分を1列で表示する": "Show the diff against the original in one column",
    "変換前と変換後を左右に並べて表示する": "Show Before and After side by side",
    "コード": "Code",
    "差分": "Diff",
    "左右": "Side by side",
    "表示している変換後のコード全体をクリップボードに入れる": "Copy the whole converted code to the clipboard",
    "コピー": "Copy",
    "変換後のコード": "Code after conversion",
    "解析の準備をしています…": "Preparing the analyzer…",
    "名前をAIで提案": "Suggest names with AI",
    "AIで差分を確認": "Review the diff with AI",
    "AIの機能は、Claudeの画面でこのページを開いたときに使えます。": "AI features work when this page is opened inside Claude. ",
    "詳しく": "Details",
    "閉じる": "Close",
    "変換ツールの使い方": "How to use the converter",
  };
  const ATTRS = ["data-tip", "aria-label", "placeholder", "title"];
  // 置き換える前の日本語。言語を戻すときに使う
  const originals = new Map();

  function remember(key, value) {
    if (!originals.has(key)) originals.set(key, value);
    return originals.get(key);
  }

  // ヘルプのダイアログは言語ごとに本文を持つので、ここでは触らない
  function applyStatic(lang) {
    const skip = (n) => n.closest && n.closest("[data-lang]");
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const node of texts) {
      if (!node.parentElement || skip(node.parentElement) || node.parentElement.closest("script, style, #sites, #notes, #output, #input-hl, #input-gutter, #summary, #diffstat, #review, #ai-status, #tooltip")) continue;
      const ja = remember(node, node.nodeValue);
      const key = ja.trim();
      if (!key || !STATIC_EN[key]) continue;
      node.nodeValue = lang === "en" ? ja.replace(key, STATIC_EN[key]) : ja;
    }
    for (const attr of ATTRS) {
      document.querySelectorAll(`[${attr}]`).forEach((elm) => {
        if (skip(elm)) return;
        const store = remember(elm, {});
        if (!(attr in store)) store[attr] = elm.getAttribute(attr);
        const ja = store[attr];
        if (STATIC_EN[ja]) elm.setAttribute(attr, lang === "en" ? STATIC_EN[ja] : ja);
      });
    }
    document.querySelectorAll("[data-lang]").forEach((elm) => { elm.hidden = elm.dataset.lang !== lang; });
    const title = remember("title", document.title);
    document.title = lang === "en" ? STATIC_EN[title] || title : title;
    document.querySelectorAll("[data-lang-choice]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.langChoice === lang)));
  }

  const listeners = [];
  const api = {
    lang: detectLang(),
    /** 日本語と英語の文言から、今の言語のものを返す */
    tr: (ja, en) => (api.lang === "en" ? en : ja),
    setLang(lang) {
      api.lang = lang;
      document.documentElement.lang = lang;
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      applyStatic(lang);
      listeners.forEach((fn) => fn(lang));
    },
    onChange: (fn) => listeners.push(fn),
    init() {
      document.documentElement.lang = api.lang;
      applyStatic(api.lang);
      document.querySelectorAll("[data-lang-choice]").forEach((b) => b.addEventListener("click", () => api.setLang(b.dataset.langChoice)));
    },
  };
  window.MM_I18N = api;
})();

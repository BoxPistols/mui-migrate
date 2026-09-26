(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const STORE_KEY = "sx2styled:v1";
  const SAMPLE = window.__SAMPLE__;

  const state = {
    E: null,
    source: "",
    useVars: true,
    placement: "bottom",
    initial: "all",
    view: "result",
    analysis: null,
    overrides: new Map(), // key -> { checked, name }
    ai: new Map(), // key -> { status, proposal, error, use, controller }
    result: null,
    sample: null,
    composing: false,
  };

  // ---- 保存 -------------------------------------------------------------
  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (v) Object.assign(state, { source: v.source ?? "", useVars: v.useVars ?? true, placement: v.placement ?? "bottom", initial: v.initial ?? "all" });
    } catch (e) {}
    if (!state.source) state.source = SAMPLE;
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ source: state.source, useVars: state.useVars, placement: state.placement, initial: state.initial }));
    } catch (e) {}
  }

  // ---- 差分 -------------------------------------------------------------
  function lineDiff(a, b) {
    let s = 0;
    while (s < a.length && s < b.length && a[s] === b[s]) s++;
    let ea = a.length, eb = b.length;
    while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
    const A = a.slice(s, ea), B = b.slice(s, eb);
    const ops = a.slice(0, s).map((t) => ({ type: "same", text: t }));
    if (A.length * B.length > 4e6) {
      A.forEach((t) => ops.push({ type: "del", text: t }));
      B.forEach((t) => ops.push({ type: "add", text: t }));
    } else {
      const n = A.length, m = B.length;
      const dp = new Uint32Array((n + 1) * (m + 1));
      for (let i = n - 1; i >= 0; i--)
        for (let j = m - 1; j >= 0; j--)
          dp[i * (m + 1) + j] = A[i] === B[j] ? dp[(i + 1) * (m + 1) + j + 1] + 1 : Math.max(dp[(i + 1) * (m + 1) + j], dp[i * (m + 1) + j + 1]);
      let i = 0, j = 0;
      while (i < n && j < m) {
        if (A[i] === B[j]) { ops.push({ type: "same", text: A[i] }); i++; j++; }
        else if (dp[(i + 1) * (m + 1) + j] >= dp[i * (m + 1) + j + 1]) ops.push({ type: "del", text: A[i++] });
        else ops.push({ type: "add", text: B[j++] });
      }
      while (i < n) ops.push({ type: "del", text: A[i++] });
      while (j < m) ops.push({ type: "add", text: B[j++] });
    }
    a.slice(ea).forEach((t) => ops.push({ type: "same", text: t }));
    return ops;
  }

  // ---- 解析と変換 -------------------------------------------------------
  const keyOf = (site) => `${site.tag}@${site.line}`;

  function defaultChecked(site) {
    if (site.status === "skip") return false;
    if (state.initial === "loop") return site.loopDepth > 0;
    if (state.initial === "heavy") return site.loopDepth > 0 || site.keyCount >= 5;
    return true;
  }

  function currentName(site) {
    const o = state.overrides.get(keyOf(site));
    return (o && o.validName) || site.defaultName;
  }

  function isChecked(site) {
    const o = state.overrides.get(keyOf(site));
    return o && typeof o.checked === "boolean" ? o.checked : defaultChecked(site);
  }

  function analyze() {
    if (!state.E) return;
    try {
      state.analysis = state.E.analyze(state.source, { useVars: state.useVars });
    } catch (e) {
      state.analysis = { sites: [], error: e.message, usedNames: [] };
    }
    renderList();
    applyAll();
  }

  function applyAll() {
    if (!state.E || !state.analysis) return;
    const sites = state.analysis.sites;
    const aiEdits = [];
    for (const s of sites) {
      const a = state.ai.get(keyOf(s));
      if (s.status === "skip" && a && a.proposal && a.use && s.openingRange) {
        aiEdits.push({ site: s, name: a.proposal.name, definition: a.proposal.definition, opening: a.proposal.opening });
      }
    }
    // AI が開始タグを置き換える範囲に重なる箇所は、機械的な変換から外す
    const blocked = (s) => aiEdits.some((e) => e.site !== s && s.id > e.site.openingRange.start && s.id < e.site.openingRange.end);
    const selections = sites.filter((s) => s.status !== "skip" && isChecked(s) && !blocked(s)).map((s) => ({ site: s, name: currentName(s) }));
    try {
      state.result = state.E.apply(state.source, selections, { placement: state.placement }, aiEdits);
    } catch (e) {
      state.result = { code: state.source, changed: false, error: e.message };
    }
    state.result.count = selections.length + aiEdits.length;
    renderOutput();
    renderSummary();
    save();
  }

  // ---- 描画: 一覧 -------------------------------------------------------
  const STATUS = {
    ok: { label: "変換できる", cls: "st-ok" },
    warn: { label: "注意あり", cls: "st-warn" },
    skip: { label: "手作業か AI", cls: "st-skip" },
  };

  function renderSummary() {
    const sites = state.analysis ? state.analysis.sites : [];
    const c = { ok: 0, warn: 0, skip: 0 };
    sites.forEach((s) => c[s.status]++);
    $("#summary").textContent = sites.length
      ? `sx ${sites.length} か所（変換できる ${c.ok}・注意あり ${c.warn}・手作業か AI ${c.skip}）。${state.result ? state.result.count : 0} か所を変換中`
      : "sx は見つかりませんでした";
    const notes = [];
    if (state.analysis && state.analysis.parseErrors) notes.push({ cls: "note-err", text: `入力に構文エラーが ${state.analysis.parseErrors} 件あります。変換結果が崩れることがあります` });
    if (state.result && state.result.syntaxErrors) notes.push({ cls: "note-err", text: `変換後のコードに構文エラーが ${state.result.syntaxErrors} 件あります。差分を確認してください` });
    if (state.result && state.result.notice) notes.push({ cls: "note-info", text: state.result.notice });
    if (state.result && state.result.error) notes.push({ cls: "note-err", text: `変換できませんでした: ${state.result.error}` });
    const box = $("#notes");
    box.replaceChildren(...notes.map((n) => { const p = document.createElement("p"); p.className = `note ${n.cls}`; p.textContent = n.text; return p; }));
  }

  function el(tag, attrs = {}, ...children) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    for (const c of children.flat()) if (c != null) e.append(c);
    return e;
  }

  function renderList() {
    const list = $("#sites");
    const sites = state.analysis ? state.analysis.sites : [];
    if (!sites.length) {
      list.replaceChildren(el("p", { class: "empty", text: state.analysis && state.analysis.error ? `解析できませんでした: ${state.analysis.error}` : "左に sx を含む .tsx のコードを貼り付けると、ここに変換する箇所が並びます。" }));
      return;
    }
    list.replaceChildren(...sites.map(renderSite));
  }

  function renderSite(site) {
    const k = keyOf(site);
    const st = STATUS[site.status];
    const ai = state.ai.get(k);
    const checkbox = el("input", {
      type: "checkbox",
      id: `cb-${site.id}`,
      checked: site.status !== "skip" && isChecked(site),
      disabled: site.status === "skip",
      onchange: (e) => {
        const o = state.overrides.get(k) || {};
        o.checked = e.target.checked;
        state.overrides.set(k, o);
        applyAll();
      },
    });
    const head = el("div", { class: "site-head" },
      checkbox,
      el("label", { for: `cb-${site.id}`, class: "site-title" },
        el("code", { text: `<${site.tag}>` }),
        site.loopDepth > 0 ? el("span", { class: "tag-loop", text: "繰り返し描画" }) : null,
      ),
      el("button", { class: "link site-line", type: "button", title: "変換前のコードでこの行を選択します", onclick: () => focusLine(site.line), text: `${site.line}行目` }),
      el("span", { class: `status ${st.cls}`, text: st.label }),
    );

    const body = el("div", { class: "site-body" });
    if (site.status !== "skip") {
      const o = state.overrides.get(k) || {};
      const err = el("p", { class: "field-error", role: "alert" });
      const input = el("input", {
        class: "name-input", type: "text", value: o.name ?? currentName(site), spellcheck: "false",
        "aria-label": `${site.line}行目の styled の名前`,
      });
      const commit = () => {
        const v = input.value.trim();
        const taken = new Set(state.analysis.usedNames);
        for (const s of state.analysis.sites) if (s !== site) taken.add(currentName(s));
        const oo = state.overrides.get(k) || {};
        oo.name = v;
        if (state.E.isValidName(v, taken) || v === site.defaultName) { oo.validName = v; err.textContent = ""; }
        else { oo.validName = null; err.textContent = "大文字で始まる英数字で、ファイル内の他の名前と重ならないものにしてください。今は元の名前で変換しています"; }
        state.overrides.set(k, oo);
        applyAll();
      };
      input.addEventListener("compositionstart", () => (state.composing = true));
      input.addEventListener("compositionend", () => { state.composing = false; });
      input.addEventListener("change", commit);
      body.append(el("div", { class: "name-row" }, el("span", { class: "name-label", text: "名前" }), input), err);
      body.append(el("p", { class: "target", text: `styled(${site.target}) にします` }));
    }
    const msgs = [...(site.reasons || []), ...(site.warnings || [])];
    if (msgs.length) body.append(el("ul", { class: "msgs" }, msgs.map((m) => el("li", { text: m }))));

    if (site.status === "skip" && !site.htmlElement) body.append(renderAi(site, ai));
    return el("article", { class: `site ${site.status}` }, head, body);
  }

  // ---- AI --------------------------------------------------------------
  function renderAi(site, ai) {
    const k = keyOf(site);
    const wrap = el("div", { class: "ai-box" });
    if (!state.sample) {
      wrap.append(el("p", { class: "muted", text: "AI の変換案は、Claude の画面でこのページを開いたときに使えます。" }));
      return wrap;
    }
    if (!ai || ai.status === "idle" || ai.status === "error") {
      wrap.append(el("button", { class: "btn btn-ai", type: "button", onclick: () => aiConvert(site), text: "AI で変換案を作る" }));
      if (ai && ai.error) wrap.append(el("p", { class: "field-error", text: ai.error }));
      return wrap;
    }
    if (ai.status === "running") {
      wrap.append(el("p", { class: "muted", text: "変換案を作っています（数十秒かかることがあります）" }),
        el("button", { class: "btn", type: "button", onclick: () => ai.controller && ai.controller.abort(), text: "止める" }));
      return wrap;
    }
    const p = ai.proposal;
    const use = el("input", { type: "checkbox", id: `ai-${site.id}`, checked: ai.use, onchange: (e) => { ai.use = e.target.checked; applyAll(); } });
    wrap.append(
      el("div", { class: "ai-head" }, use, el("label", { for: `ai-${site.id}`, text: `AI の案を使う（${p.name}）` })),
      el("pre", { class: "ai-code" }, el("code", { text: `${p.definition}\n\n${p.opening}` })),
      p.notes ? el("p", { class: "ai-notes", text: p.notes }) : null,
      el("button", { class: "link", type: "button", onclick: () => aiConvert(site), text: "作り直す" }),
    );
    return wrap;
  }

  const RULES = [
    "数値の余白（m, p, mt, px, gap など）は theme.spacing(n)。mx/my/px/py は左右・上下の2つに分ける",
    "bgcolor は backgroundColor。'primary.main' などの文字列パスは {PAL}.primary.main、'divider' は {PAL}.divider",
    "width などの 0〜1 の数値は割合（1 は '100%'）。borderRadius: n は theme.shape.borderRadius * n。border: 1 は '1px solid'",
    "{ xs, md } などのレスポンシブ指定は、基本値 + [theme.breakpoints.up('md')] にする",
    "props で変わる見た目は、styled の型引数で props を受け、variants で分岐する。DOM に渡さない props は shouldForwardProp で止める",
    "直書きの色（#fff など）は、明らかに対応するテーマの値があるときだけ置き換え、なければそのまま残して notes に書く",
  ];

  async function aiConvert(site) {
    const k = keyOf(site);
    const ai = { status: "running", controller: new AbortController(), use: true };
    state.ai.set(k, ai);
    renderList();
    const taken = new Set(state.analysis.usedNames);
    state.analysis.sites.forEach((s) => s.status !== "skip" && taken.add(currentName(s)));
    const selfClosing = /\/>\s*$/.test(state.source.slice(site.openingRange.start, site.openingRange.end));
    const pal = state.useVars ? "theme.vars.palette" : "theme.palette";
    const prompt = [
      "MUI の sx を styled に書き換える作業です。下の要素について、styled の定義と、置き換え後の開始タグを作ってください。",
      "",
      "守ること:",
      ...RULES.map((r) => "- " + r.replace(/\{PAL\}/g, pal)),
      "- 見た目を変えない。ロジック、他の props、子要素は変えない",
      `- 名前は役割が分かる英語の PascalCase。次の名前は使えない: ${[...taken].filter((n) => /^[A-Z]/.test(n)).slice(0, 60).join(", ")}`,
      `- opening は元の開始タグ全体（< から >）の置き換え。sx を取り除き、必要な props を足す。${selfClosing ? "元は自己終了タグなので /> で終える" : "元は子要素を持つので > で終える（閉じタグは不要）"}`,
      "- definition は `const 名前 = styled(...)...;` の1文だけ。import は書かない",
      "",
      `自動で変換できなかった理由: ${site.reasons.join(" / ")}`,
      `コンポーネント: ${site.component || "不明"}`,
      "",
      "元の開始タグ:",
      state.source.slice(site.openingRange.start, site.openingRange.end),
      "",
      "要素のまわり:",
      site.snippet,
      "",
      '次の JSON だけを返してください: {"name": "...", "definition": "...", "opening": "...", "notes": "日本語で1〜2文。何を変えたか、確認が必要な点"}',
    ].join("\n");
    try {
      const out = await state.sample.json(prompt, { signal: ai.controller.signal, modelTier: "default" });
      const name = String(out.name || "").trim();
      const definition = String(out.definition || "").trim();
      const opening = String(out.opening || "").trim();
      const problems = [];
      if (!state.E.isValidName(name, taken)) problems.push("名前が使えない形でした");
      if (!definition.startsWith(`const ${name} = styled(`)) problems.push("定義の形が違いました");
      if (state.E.checkSyntax(definition).length) problems.push("定義に構文エラーがありました");
      if (!opening.startsWith(`<${name}`)) problems.push("開始タグの名前が違いました");
      if (selfClosing !== /\/>$/.test(opening)) problems.push("開始タグの閉じ方が元と違いました");
      const probe = selfClosing ? `const __x = (${opening});` : `const __x = (${opening}</${name}>);`;
      if (state.E.checkSyntax(probe).length) problems.push("開始タグに構文エラーがありました");
      if (problems.length) throw { code: "invalid", message: `${problems.join("、")}。作り直してください` };
      Object.assign(ai, { status: "done", proposal: { name, definition, opening, notes: String(out.notes || "") } });
    } catch (e) {
      const code = e && e.code;
      const msg = code === "cancelled" ? "止めました"
        : code === "not_granted" ? "AI の利用が許可されませんでした"
        : code === "rate_limited" ? "混み合っています。少し待ってから作り直してください"
        : (e && e.message) || "変換案を作れませんでした";
      if (code === "not_granted") { state.sample = null; }
      Object.assign(ai, { status: "error", error: msg });
    }
    renderList();
    applyAll();
  }

  async function aiNames() {
    const btn = $("#ai-names");
    const targets = state.analysis.sites.filter((s) => s.status !== "skip");
    if (!targets.length) return;
    btn.disabled = true;
    btn.textContent = "名前を考えています…";
    $("#ai-status").textContent = "";
    const reserved = new Set(state.analysis.usedNames);
    const items = targets.map((s) => ({
      id: keyOf(s),
      component: s.component,
      element: s.tag,
      repeated: s.loopDepth > 0,
      current: currentName(s),
      code: s.snippet.split("\n").slice(0, 8).join("\n"),
    }));
    const prompt = [
      "MUI の styled コンポーネントの名前を付けてください。",
      "- 要素の役割が分かる英語の PascalCase（例: TaskRow, ProgressBadge, PanelHeader）",
      "- 要素名だけ（StyledBox）や、コンポーネント名 + 要素名の機械的な名前は避ける",
      "- すべて互いに異なる名前にする",
      `- 次の名前は既に使われているので使わない: ${[...reserved].filter((n) => /^[A-Z]/.test(n)).slice(0, 80).join(", ")}`,
      "",
      JSON.stringify(items),
      "",
      '次の JSON だけを返してください: {"names": [{"id": "...", "name": "..."}]}',
    ].join("\n");
    try {
      const out = await state.sample.json(prompt, { modelTier: "quick" });
      let applied = 0, rejected = 0;
      const used = new Set(reserved);
      for (const { id, name } of out.names || []) {
        const site = targets.find((s) => keyOf(s) === id);
        if (!site) continue;
        if (!state.E.isValidName(String(name), used)) { rejected++; continue; }
        used.add(name);
        const o = state.overrides.get(id) || {};
        o.name = name; o.validName = name;
        state.overrides.set(id, o);
        applied++;
      }
      $("#ai-status").textContent = `${applied} か所の名前を変えました${rejected ? `（${rejected} か所は使えない名前だったため元のまま）` : ""}`;
    } catch (e) {
      $("#ai-status").textContent = e && e.code === "not_granted" ? "AI の利用が許可されませんでした" : "名前を提案できませんでした";
      if (e && e.code === "not_granted") { state.sample = null; updateAiVisibility(); }
    }
    btn.disabled = false;
    btn.textContent = "名前を AI で提案";
    renderList();
    applyAll();
  }

  let reviewController = null;
  async function aiReview() {
    const out = $("#review");
    const btn = $("#ai-review");
    if (reviewController) { reviewController.abort(); return; }
    const ops = lineDiff(state.source.split("\n"), state.result.code.split("\n"));
    const diff = ops.filter((o) => o.type !== "same").map((o) => (o.type === "add" ? "+ " : "- ") + o.text).join("\n").slice(0, 14000);
    if (!diff) { out.hidden = false; out.textContent = "変更がありません"; return; }
    reviewController = new AbortController();
    btn.textContent = "確認を止める";
    out.hidden = false;
    out.textContent = "差分を確認しています…";
    const prompt = [
      "MUI の sx を styled に変換した差分です。見た目が変わってしまう変換ミスだけを探してください。",
      "特に: spacing の数値が px のまま、palette の文字列パスが文字列のまま、割合の幅、borderRadius の倍数、レスポンシブ指定、入れ子セレクタの中の値、DOM に不要な props が渡る、ダーク用の分岐。",
      "問題があれば、該当する行と直し方を日本語で短く箇条書きにしてください。無ければ「見た目が変わる変換は見つかりませんでした」とだけ書いてください。",
      "",
      diff,
    ].join("\n");
    try {
      await state.sample(prompt, { signal: reviewController.signal, onText: ({ text }) => (out.textContent = text) });
    } catch (e) {
      out.textContent = e && e.code === "cancelled" ? (e.text || "止めました") : "確認できませんでした";
    }
    reviewController = null;
    btn.textContent = "AI で差分を確認";
  }

  function updateAiVisibility() {
    const on = !!state.sample;
    $("#ai-tools").hidden = !on;
    $("#ai-off").hidden = on;
    renderList();
  }

  // ---- 描画: コード ---------------------------------------------------
  function renderOutput() {
    const pre = $("#output");
    const r = state.result;
    if (!r) return;
    const a = state.source.split("\n");
    const b = r.code.split("\n");
    const ops = lineDiff(a, b);
    const frag = document.createDocumentFragment();
    let nA = 0, nB = 0;
    if (state.view === "diff") {
      for (const o of ops) {
        if (o.type !== "del") nB++;
        if (o.type !== "add") nA++;
        const row = el("div", { class: `ln ${o.type}` },
          el("span", { class: "gut", text: o.type === "add" ? "" : String(nA) }),
          el("span", { class: "gut", text: o.type === "del" ? "" : String(nB) }),
          el("span", { class: "sign", text: o.type === "add" ? "+" : o.type === "del" ? "−" : "" }),
          el("span", { class: "tx", text: o.text || " " }));
        frag.append(row);
      }
    } else {
      for (const o of ops) {
        if (o.type === "del") continue;
        nB++;
        frag.append(el("div", { class: `ln ${o.type === "add" ? "add" : "same"}` },
          el("span", { class: "gut", text: String(nB) }),
          el("span", { class: "tx", text: o.text || " " })));
      }
    }
    pre.replaceChildren(frag);
    pre.dataset.view = state.view;
    const added = ops.filter((o) => o.type === "add").length;
    const removed = ops.filter((o) => o.type === "del").length;
    $("#diffstat").textContent = r.changed ? `追加 ${added} 行・削除 ${removed} 行` : "変更なし";
  }

  // ---- 入力 -----------------------------------------------------------
  function syncGutter() {
    const ta = $("#input");
    const n = ta.value.split("\n").length;
    const g = $("#input-gutter");
    if (g.childElementCount !== n) {
      const frag = document.createDocumentFragment();
      for (let i = 1; i <= n; i++) frag.append(el("span", { text: String(i) }));
      g.replaceChildren(frag);
    }
    g.scrollTop = ta.scrollTop;
  }

  function focusLine(line) {
    const ta = $("#input");
    const lines = ta.value.split("\n");
    let start = 0;
    for (let i = 0; i < line - 1; i++) start += lines[i].length + 1;
    ta.focus();
    ta.setSelectionRange(start, start + (lines[line - 1] || "").length);
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 20;
    ta.scrollTop = Math.max(0, (line - 4) * lh);
    syncGutter();
  }

  let timer = null;
  function onInput() {
    syncGutter();
    if (state.composing) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.source = $("#input").value;
      state.overrides.clear();
      state.ai.clear();
      analyze();
    }, 250);
  }

  async function copyOutput() {
    const text = state.result ? state.result.code : "";
    const btn = $("#copy");
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = el("textarea", { style: "position:fixed;opacity:0" });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e2) {}
      ta.remove();
    }
    btn.textContent = "コピーしました";
    setTimeout(() => (btn.textContent = "変換結果をコピー"), 1600);
  }

  // ---- 起動 -----------------------------------------------------------
  function bind() {
    const ta = $("#input");
    ta.value = state.source;
    ta.addEventListener("input", onInput);
    ta.addEventListener("scroll", () => ($("#input-gutter").scrollTop = ta.scrollTop));
    ta.addEventListener("compositionstart", () => (state.composing = true));
    ta.addEventListener("compositionend", () => { state.composing = false; onInput(); });
    $("#use-vars").checked = state.useVars;
    $("#use-vars").addEventListener("change", (e) => { state.useVars = e.target.checked; analyze(); });
    $("#placement").value = state.placement;
    $("#placement").addEventListener("change", (e) => { state.placement = e.target.value; applyAll(); });
    $("#initial").value = state.initial;
    $("#initial").addEventListener("change", (e) => {
      state.initial = e.target.value;
      state.overrides.forEach((o) => delete o.checked);
      renderList();
      applyAll();
    });
    document.querySelectorAll("[data-view]").forEach((b) =>
      b.addEventListener("click", () => {
        state.view = b.dataset.view;
        document.querySelectorAll("[data-view]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderOutput();
      }));
    $("#copy").addEventListener("click", copyOutput);
    $("#load-sample").addEventListener("click", () => { ta.value = SAMPLE; onInput(); });
    $("#clear").addEventListener("click", () => { ta.value = ""; onInput(); ta.focus(); });
    $("#ai-names").addEventListener("click", aiNames);
    $("#ai-review").addEventListener("click", aiReview);
    syncGutter();
  }

  function start() {
    load();
    bind();
    const ready = () => {
      if (!window.ts) {
        $("#summary").textContent = "解析に使う TypeScript を読み込めませんでした。ページを開き直してください";
        return;
      }
      state.E = window.SxEngine(window.ts);
      document.body.classList.remove("loading");
      analyze();
    };
    if (window.ts) ready();
    else window.addEventListener("load", ready, { once: true });

    if (window.claude && typeof window.claude.use === "function") {
      window.claude.use("sample").then((s) => { state.sample = s; updateAiVisibility(); }).catch(() => {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

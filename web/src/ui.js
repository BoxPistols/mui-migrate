(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const STORE_KEY = "sx2styled:v1";
  const I18N = window.MM_I18N;
  const tr = I18N.tr;
  // 見本のコードは、画面に出る文字も英語で書いてあり、どちらの表示でも同じものを使う
  const sampleCode = () => window.__SAMPLE__;
  // 変換の処理の文言は日本語で返るので、英語の表示のときだけ置き換える
  const msg = (text) => (I18N.lang === "en" ? translateEngineMessage(text) : text);

  const state = {
    E: null,
    source: "",
    useVars: true,
    dynamicProps: false,
    placement: "bottom",
    initial: "all",
    view: "result",
    analysis: null,
    overrides: new Map(), // key -> { checked, name }
    ai: new Map(), // key -> { status, proposal, error, use, controller }
    result: null,
    sample: null,
    composing: false,
    focusKey: null, // 一覧で押した箇所。コードの色付けとスクロールに使う
    converted: new Map(), // key -> 変換後の名前（今の結果でstyledに置き換わっている箇所）
  };
  const THEME_KEY = "sx2styled:theme";
  const LINE_HEIGHT = 20;

  // ---- 保存 -------------------------------------------------------------
  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (v) Object.assign(state, { source: v.source ?? "", useVars: v.useVars ?? true, dynamicProps: v.dynamicProps === true, placement: v.placement ?? "bottom", initial: v.initial ?? "all" });
    } catch (e) {}
    if (!state.source) state.source = sampleCode();
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ source: state.source, useVars: state.useVars, dynamicProps: state.dynamicProps, placement: state.placement, initial: state.initial }));
    } catch (e) {}
  }

  const lineDiff = (a, b) => state.E.lineDiff(a, b);

  // ---- 解析と変換 -------------------------------------------------------
  // 解析した箇所ごとの識別子。sxの位置はファイルの中で重ならない。入力を変えると選択は消えるので、古い位置は残らない
  const keyOf = (site) => String(site.id);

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
      state.analysis = state.E.analyze(state.source, { useVars: state.useVars, dynamicProps: state.dynamicProps });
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
    state.converted = new Map([...selections.map((x) => [keyOf(x.site), x.name]), ...aiEdits.map((x) => [keyOf(x.site), x.name])]);
    renderOutput();
    renderSummary();
    updateJumps();
    save();
  }

  // ---- 描画: 一覧 -------------------------------------------------------
  const STATUS = {
    ok: { label: () => tr("変換できる", "Convertible"), cls: "st-ok" },
    warn: { label: () => tr("注意あり", "Check"), cls: "st-warn" },
    skip: { label: () => tr("手作業か AI", "Manual or AI"), cls: "st-skip" },
  };

  function renderSummary() {
    const sites = state.analysis ? state.analysis.sites : [];
    const c = { ok: 0, warn: 0, skip: 0 };
    sites.forEach((s) => c[s.status]++);
    $("#summary").textContent = sites.length
      ? tr(`sx ${sites.length} か所（変換できる ${c.ok}・注意あり ${c.warn}・手作業か AI ${c.skip}）。${state.result ? state.result.count : 0} か所を変換中`,
        `${sites.length} sx props (${c.ok} convertible, ${c.warn} to check, ${c.skip} manual or AI). Converting ${state.result ? state.result.count : 0}`)
      : tr("sx は見つかりませんでした", "No sx props found");
    const notes = [];
    if (state.analysis && state.analysis.parseErrors) notes.push({ cls: "note-err", text: tr(`入力に構文エラーが ${state.analysis.parseErrors} 件あります。変換結果が崩れることがあります`, `The input has ${state.analysis.parseErrors} syntax errors. The result may be broken`) });
    if (state.result && state.result.syntaxErrors) notes.push({ cls: "note-err", text: tr(`変換後のコードに構文エラーが ${state.result.syntaxErrors} 件あります。差分を確認してください`, `The converted code has ${state.result.syntaxErrors} syntax errors. Check the diff`) });
    if (state.result && state.result.notice) notes.push({ cls: "note-info", text: msg(state.result.notice) });
    if (state.result && state.result.error) notes.push({ cls: "note-err", text: tr(`変換できませんでした: ${state.result.error}`, `Could not convert: ${msg(state.result.error)}`) });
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
      list.replaceChildren(el("p", { class: "empty", text: state.analysis && state.analysis.error ? tr(`解析できませんでした: ${state.analysis.error}`, `Could not analyze: ${state.analysis.error}`) : tr("左に sx を含む .tsx のコードを貼り付けると、ここに変換する箇所が並びます。", "Paste .tsx code that uses sx on the left, and the places to convert are listed here.") }));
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
        site.loopDepth > 0 ? el("span", { class: "tag-loop", text: tr("繰り返し描画", "Repeated render") }) : null,
      ),
      el("button", { class: "link site-line", type: "button", title: tr("変換前と変換後のコードで、この箇所と関連する行を色付けして表示します", "Highlight this place and related lines in Before and After"), onclick: () => selectSite(site), text: tr(`${site.line}行目`, `Line ${site.line}`) }),
      el("span", { class: "site-jumps" },
        el("button", { class: "link", type: "button", "data-def-key": k, hidden: !state.converted.has(k), onclick: () => selectSite(site, "def"), "data-tip": tr("変換後のコードで、このstyledの定義まで送ります", "Scroll After to this styled definition"), text: tr("定義へ", "Definition") })),
      el("span", { class: `status ${st.cls}`, text: st.label() }),
    );

    const body = el("div", { class: "site-body" });
    if (site.status !== "skip") {
      const o = state.overrides.get(k) || {};
      const err = el("p", { class: "field-error", role: "alert" });
      const input = el("input", {
        class: "name-input", type: "text", value: o.name ?? currentName(site), spellcheck: "false",
        "aria-label": tr(`${site.line}行目の styled の名前`, `Name of the styled component on line ${site.line}`),
      });
      const commit = () => {
        const v = input.value.trim();
        const taken = new Set(state.analysis.usedNames);
        for (const s of state.analysis.sites) if (s !== site) taken.add(currentName(s));
        const oo = state.overrides.get(k) || {};
        oo.name = v;
        if (state.E.isValidName(v, taken) || v === site.defaultName) { oo.validName = v; err.textContent = ""; }
        else { oo.validName = null; err.textContent = tr("大文字で始まる英数字で、ファイル内の他の名前と重ならないものにしてください。今は元の名前で変換しています", "Use letters and digits starting with a capital letter, not used elsewhere in the file. The original name is used for now"); }
        state.overrides.set(k, oo);
        applyAll();
      };
      input.addEventListener("compositionstart", () => (state.composing = true));
      input.addEventListener("compositionend", () => { state.composing = false; });
      input.addEventListener("change", commit);
      body.append(el("div", { class: "name-row" }, el("span", { class: "name-label", text: tr("名前", "Name") }), input), err);
      body.append(el("p", { class: "target", text: tr(`styled(${site.target}) にします`, `Becomes styled(${site.target})`) }));
    }
    const msgs = [...(site.reasons || []), ...(site.warnings || [])];
    if (msgs.length) body.append(el("ul", { class: "msgs" }, msgs.map((m) => el("li", { text: msg(m) }))));

    if (site.status === "skip" && !site.htmlElement) body.append(renderAi(site, ai));
    return el("article", {
      class: `site ${site.status}`,
      "aria-current": state.focusKey === k ? "true" : false,
      // 入力欄やチェックボックスの操作は、その部品の働きだけにする
      onclick: (e) => { if (!e.target.closest("input, select, textarea, button, label, a, pre")) selectSite(site); },
    }, head, body);
  }

  // ---- AI --------------------------------------------------------------
  function renderAi(site, ai) {
    const k = keyOf(site);
    const wrap = el("div", { class: "ai-box" });
    if (!state.sample && !(ai && ai.status === "done")) {
      // 上限に達して使えなくなったときは、その理由を残す
      wrap.append(el("p", { class: "muted", text: (ai && ai.error) || tr("いまはAIの変換案を使えません。", "AI proposals are not available right now.") }));
      return wrap;
    }
    if (!ai || ai.status === "idle" || ai.status === "error") {
      wrap.append(el("button", { class: "btn btn-ai", type: "button", onclick: () => aiConvert(site), text: tr("AI で変換案を作る", "Propose a conversion with AI") }));
      if (ai && ai.error) wrap.append(el("p", { class: "field-error", text: ai.error }));
      return wrap;
    }
    if (ai.status === "running") {
      wrap.append(el("p", { class: "muted", text: tr("変換案を作っています（数十秒かかることがあります）", "Writing a proposal (this can take tens of seconds)") }),
        el("button", { class: "btn", type: "button", onclick: () => ai.controller && ai.controller.abort(), text: tr("止める", "Stop") }));
      return wrap;
    }
    const p = ai.proposal;
    const use = el("input", { type: "checkbox", id: `ai-${site.id}`, checked: ai.use, onchange: (e) => { ai.use = e.target.checked; applyAll(); } });
    wrap.append(
      el("div", { class: "ai-head" }, use, el("label", { for: `ai-${site.id}`, text: tr(`AI の案を使う（${p.name}）`, `Use the AI proposal (${p.name})`) })),
      el("pre", { class: "ai-code" }, el("code", { text: `${p.definition}\n\n${p.opening}` })),
      p.notes ? el("p", { class: "ai-notes", text: p.notes }) : null,
      state.sample ? el("button", { class: "link", type: "button", onclick: () => aiConvert(site), text: tr("作り直す", "Try again") }) : null,
    );
    return wrap;
  }

  async function aiConvert(site) {
    const k = keyOf(site);
    const ai = { status: "running", controller: new AbortController(), use: true };
    state.ai.set(k, ai);
    renderList();
    const taken = new Set(state.analysis.usedNames);
    state.analysis.sites.forEach((s) => s.status !== "skip" && taken.add(currentName(s)));
    const selfClosing = /\/>\s*$/.test(state.source.slice(site.openingRange.start, site.openingRange.end));
    const input = {
      lang: I18N.lang,
      useVars: !!state.useVars,
      selfClosing,
      taken: [...taken],
      reasons: site.reasons || [],
      component: site.component || "",
      opening: state.source.slice(site.openingRange.start, site.openingRange.end),
      snippet: site.snippet,
    };
    if (aiInputTooLarge("convert", input)) {
      Object.assign(ai, { status: "error", error: tr("要素が長すぎるため、AI に送れません", "This element is too long to send to AI") });
      renderList();
      return;
    }
    try {
      const out = await state.sample.json("convert", input, { signal: ai.controller.signal });
      const name = String(out.name || "").trim();
      const definition = String(out.definition || "").trim();
      const opening = String(out.opening || "").trim();
      const problems = [];
      if (!state.E.isValidName(name, taken)) problems.push(tr("名前が使えない形でした", "the name is not valid"));
      if (!definition.startsWith(`const ${name} = styled(`)) problems.push(tr("定義の形が違いました", "the definition has the wrong shape"));
      if (state.E.checkSyntax(definition).length) problems.push(tr("定義に構文エラーがありました", "the definition has a syntax error"));
      if (!opening.startsWith(`<${name}`)) problems.push(tr("開始タグの名前が違いました", "the opening tag has the wrong name"));
      if (selfClosing !== /\/>$/.test(opening)) problems.push(tr("開始タグの閉じ方が元と違いました", "the opening tag closes differently from the original"));
      const probe = selfClosing ? `const __x = (${opening});` : `const __x = (${opening}</${name}>);`;
      if (state.E.checkSyntax(probe).length) problems.push(tr("開始タグに構文エラーがありました", "the opening tag has a syntax error"));
      if (problems.length) throw { code: "invalid", message: tr(`${problems.join("、")}。作り直してください`, `The proposal was rejected: ${problems.join(", ")}. Try again`) };
      Object.assign(ai, { status: "done", proposal: { name, definition, opening, notes: String(out.notes || "") } });
    } catch (e) {
      const code = e && e.code;
      const msg = code === "cancelled" ? tr("止めました", "Stopped")
        : code === "not_granted" ? tr("AI の利用が許可されませんでした", "AI use was not allowed")
        : code === "rate_limited" ? tr("混み合っています。少し待ってから作り直してください", "AI is busy. Wait a moment and try again")
        : code === "daily_limit" ? DAILY_LIMIT_TEXT()
        : code === "refusal" ? tr("この内容では変換案を作れませんでした", "A proposal could not be written for this code")
        : (e && e.message) || tr("変換案を作れませんでした", "Could not write a proposal");
      if (code === "not_granted" || code === "daily_limit") { state.sample = null; updateAiVisibility(); }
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
    btn.textContent = tr("名前を考えています…", "Suggesting names…");
    $("#ai-status").textContent = "";
    const source = state.source;
    const reserved = new Set(state.analysis.usedNames);
    const items = targets.map((s) => ({
      id: keyOf(s),
      component: s.component,
      element: s.tag,
      repeated: s.loopDepth > 0,
      current: currentName(s),
      code: s.snippet.split("\n").slice(0, 8).join("\n"),
    }));
    try {
      let applied = 0, rejected = 0;
      const used = new Set(reserved);
      // 窓口が1回に受け取る数に合わせて分けて送る。先に決めた名前は、後の組で使わないよう渡す
      for (let at = 0; at < items.length; at += AI_LIMITS.items) {
        const out = await state.sample.json("names", { reserved: [...used], items: items.slice(at, at + AI_LIMITS.items) });
        // 待っている間に入力が変わったら、位置が別の箇所を指すので使わない
        if (state.source !== source || $("#input").value !== source) throw { code: "stale" };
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
      }
      $("#ai-status").textContent = tr(`${applied} か所の名前を変えました${rejected ? `（${rejected} か所は使えない名前だったため元のまま）` : ""}`,
        `Renamed ${applied}${rejected ? ` (${rejected} kept their original names because the suggestions were not valid)` : ""}`);
    } catch (e) {
      $("#ai-status").textContent = e && e.code === "not_granted" ? tr("AI の利用が許可されませんでした", "AI use was not allowed")
        : e && e.code === "daily_limit" ? DAILY_LIMIT_TEXT()
        : e && e.code === "stale" ? tr("入力が変わったため、名前の提案を使いませんでした", "The input changed, so the suggested names were not used")
        : tr("名前を提案できませんでした", "Could not suggest names");
      if (e && (e.code === "not_granted" || e.code === "daily_limit")) { state.sample = null; updateAiVisibility(); }
    }
    btn.disabled = false;
    btn.textContent = tr("名前を AI で提案", "Suggest names with AI");
    renderList();
    applyAll();
  }

  let reviewController = null;
  async function aiReview() {
    const out = $("#review");
    const btn = $("#ai-review");
    if (reviewController) { reviewController.abort(); return; }
    if (!state.result || !state.sample) return;
    const ops = lineDiff(state.source.split("\n"), state.result.code.split("\n"));
    const diff = ops.filter((o) => o.type !== "same").map((o) => (o.type === "add" ? "+ " : "- ") + o.text).join("\n").slice(0, 14000);
    if (!diff) { out.hidden = false; out.textContent = tr("変更がありません", "No changes"); return; }
    reviewController = new AbortController();
    btn.textContent = tr("確認を止める", "Stop review");
    out.hidden = false;
    out.textContent = tr("差分を確認しています…", "Reviewing the diff…");
    try {
      await state.sample.text("review", { lang: I18N.lang, diff }, { signal: reviewController.signal, onText: ({ text }) => (out.textContent = text) });
    } catch (e) {
      const code = e && e.code;
      const note = code === "cancelled" ? tr("止めました", "Stopped")
        : code === "daily_limit" ? DAILY_LIMIT_TEXT()
        : code === "max_tokens" ? tr("確認の途中で長さの上限に達しました。上の内容は途中までです", "The review hit its length limit. The text above is incomplete")
        : code === "refusal" ? tr("この差分は確認できませんでした", "This diff could not be reviewed")
        : tr("確認できませんでした", "Could not review");
      out.textContent = e && e.text ? `${e.text}\n\n${note}` : note;
      if (code === "not_granted" || code === "daily_limit") { state.sample = null; updateAiVisibility(); }
    }
    reviewController = null;
    btn.textContent = tr("AI で差分を確認", "Review the diff with AI");
  }

  // AIの呼び出し口。Claudeの画面ではwindow.claudeを、公開サイトではNetlifyの窓口を使う。指示文はどちらもai-prompts.mjsで作る
  function claudeBackend(sample) {
    return {
      json: (task, input, opts = {}) => sample.json(buildAiPrompt(task, input), { signal: opts.signal, modelTier: task === "names" ? "quick" : "default" }),
      text: (task, input, opts = {}) => sample(buildAiPrompt(task, input), opts),
    };
  }

  function serverBackend() {
    async function post(task, input, signal) {
      let res;
      try {
        res = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ task, input }), signal });
      } catch {
        throw { code: signal && signal.aborted ? "cancelled" : "network" };
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw { code: body.code || "upstream" };
      }
      return res;
    }
    return {
      json: async (task, input, opts = {}) => (await (await post(task, input, opts.signal)).json()).result,
      text: async (task, input, opts = {}) => {
        const res = await post(task, input, opts.signal);
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let raw = "";
        const body = () => raw.split(AI_STREAM_END)[0];
        try {
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            raw += decoder.decode(value, { stream: true });
            if (opts.onText) opts.onText({ text: body() });
          }
        } catch {
          throw { code: opts.signal && opts.signal.aborted ? "cancelled" : "network", text: body() };
        }
        // 終わりの印が無いのは、途中で切れたとき
        const end = raw.includes(AI_STREAM_END) ? raw.split(AI_STREAM_END)[1] : "error";
        if (end !== "done") throw { code: end, text: body() };
        return body();
      },
    };
  }

  const DAILY_LIMIT_TEXT = () => tr("今日使える回数の上限に達しました。明日また使えます", "Today's limit has been reached. Try again tomorrow");

  function updateAiVisibility() {
    const on = !!state.sample;
    $("#ai-tools").hidden = !on;
    $("#ai-off").hidden = on;
    renderList();
  }

  // ---- 描画: コード ---------------------------------------------------
  // 色分けした1行を、文字の断片のspanにする
  function codeLine(segs) {
    if (!segs || !segs.length) return [" "];
    return segs.map((g) => (g.cls ? el("span", { class: `tk-${g.cls}`, text: g.text }) : g.text));
  }

  const lineOfOffset = (text, offset) => {
    let n = 1;
    for (let i = text.indexOf("\n"); i !== -1 && i < offset; i = text.indexOf("\n", i + 1)) n++;
    return n;
  };
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const escapeRe = (t) => t.replace(/[$.*+?^{}()|[\]\\]/g, "\\$&");

  // 押した箇所について、色付けする行を変換前と変換後で求める。
  // 該当: sxを持つ開始タグと、変換後にそれを置き換えたタグ。関連: 閉じタグとstyledの定義
  function hitsOf(site) {
    const hits = { inHit: new Set(), inRel: new Set(), outHit: new Set(), outRel: new Set(), outDef: new Set() };
    if (!site || !state.result) return hits;
    const src = state.source;
    range(lineOfOffset(src, site.openingRange.start), lineOfOffset(src, site.openingRange.end)).forEach((n) => hits.inHit.add(n));
    (site.tagRanges || []).slice(1).forEach((r) => hits.inRel.add(lineOfOffset(src, r.start)));
    const out = state.result.code.split("\n");
    const name = state.converted.get(keyOf(site));
    if (name) {
      const def = new RegExp(`^\\s*(?:export\\s+)?const\\s+${escapeRe(name)}\\b\\s*=`);
      const open = new RegExp(`<${escapeRe(name)}(?![\\w$])`);
      const close = new RegExp(`</${escapeRe(name)}\\s*>`);
      const tagEnds = (t) => /(^|[^=])>/.test(t);
      for (let i = 0; i < out.length; i++) {
        if (def.test(out[i])) {
          // 定義は ; で終わる行まで
          let j = i;
          while (j < out.length - 1 && !/;\s*$/.test(out[j])) j++;
          range(i + 1, j + 1).forEach((n) => { hits.outRel.add(n); hits.outDef.add(n); });
        }
        const m = open.exec(out[i]);
        if (m) {
          // 開始タグが複数行にわたるときは > の行まで
          let j = i;
          let rest = out[i].slice(m.index + 1);
          while (!tagEnds(rest) && j < out.length - 1) rest = out[++j];
          range(i + 1, j + 1).forEach((n) => hits.outHit.add(n));
        }
        if (close.test(out[i])) hits.outRel.add(i + 1);
      }
    } else {
      // 変換していない箇所は、変わっていない行どうしを対応させて同じ行を示す
      const map = new Map();
      let nA = 0, nB = 0;
      for (const o of lineDiff(src.split("\n"), out)) {
        if (o.type !== "add") nA++;
        if (o.type !== "del") nB++;
        if (o.type === "same") map.set(nA, nB);
      }
      hits.inHit.forEach((n) => map.has(n) && hits.outHit.add(map.get(n)));
      hits.inRel.forEach((n) => map.has(n) && hits.outRel.add(map.get(n)));
    }
    return hits;
  }

  const focusedSite = () => (state.focusKey && state.analysis ? state.analysis.sites.find((s) => keyOf(s) === state.focusKey) : null);
  const hitClass = (hit, rel, n) => (hit.has(n) ? " hit" : rel.has(n) ? " hit-rel" : "");

  // 変換後のコードの中のstyledの名前は、押すと使っている箇所と定義の間を行き来できるボタンにする
  function outLine(segs) {
    if (!segs || !segs.length) return [" "];
    const focused = state.focusKey && state.converted.get(state.focusKey);
    const names = new Set(state.converted.values());
    return segs.map((g) => {
      if ((g.cls === "tag" || g.cls === "type") && names.has(g.text)) {
        return el("button", { type: "button", class: `sym tk-${g.cls}${g.text === focused ? " mark" : ""}`, "data-name": g.text, tabindex: "-1", text: g.text });
      }
      return g.cls ? el("span", { class: `tk-${g.cls}`, text: g.text }) : g.text;
    });
  }

  function renderOutput() {
    const pre = $("#output");
    const r = state.result;
    if (!r) return;
    const a = state.source.split("\n");
    const b = r.code.split("\n");
    const hlA = highlightTsx(state.source);
    const hlB = highlightTsx(r.code);
    const hits = hitsOf(focusedSite());
    const ops = lineDiff(a, b);
    const frag = document.createDocumentFragment();
    const inMark = (n) => hitClass(hits.inHit, hits.inRel, n);
    const outMark = (n) => hitClass(hits.outHit, hits.outRel, n);
    let nA = 0, nB = 0;
    if (state.view === "split") {
      // 変わった塊ごとに、削除した行と追加した行を上から順に組にして並べる
      let dels = [], adds = [];
      const half = (side, n, kind, segs) => {
        const cls = `half ${kind}${n ? (side === "a" ? inMark(n) : outMark(n)) : ""}`;
        return [el("span", { class: `gut ${cls}`, text: n ? String(n) : "" }),
          el("span", { class: `tx ${cls} side-${side}` }, n ? (side === "a" ? codeLine(segs) : outLine(segs)) : [" "])];
      };
      const flush = () => {
        for (let i = 0; i < Math.max(dels.length, adds.length); i++) {
          const d = dels[i], ad = adds[i];
          frag.append(el("div", { class: "ln", "data-n": ad ? String(ad) : "" },
            ...half("a", d, d ? "del" : "empty", d && hlA[d - 1]),
            ...half("b", ad, ad ? "add" : "empty", ad && hlB[ad - 1])));
        }
        dels = []; adds = [];
      };
      for (const o of ops) {
        if (o.type === "del") { dels.push(++nA); continue; }
        if (o.type === "add") { adds.push(++nB); continue; }
        flush();
        nA++; nB++;
        frag.append(el("div", { class: "ln", "data-n": String(nB) }, ...half("a", nA, "", hlA[nA - 1]), ...half("b", nB, "", hlB[nB - 1])));
      }
      flush();
    } else if (state.view === "diff") {
      for (const o of ops) {
        if (o.type !== "del") nB++;
        if (o.type !== "add") nA++;
        const mark = o.type === "del" ? inMark(nA) : outMark(nB);
        frag.append(el("div", { class: `ln ${o.type}${mark}`, "data-n": o.type === "del" ? "" : String(nB) },
          el("span", { class: "gut", text: o.type === "add" ? "" : String(nA) }),
          el("span", { class: "gut", text: o.type === "del" ? "" : String(nB) }),
          el("span", { class: "sign", text: o.type === "add" ? "+" : o.type === "del" ? "−" : "" }),
          el("span", { class: "tx" }, o.type === "del" ? codeLine(hlA[nA - 1]) : outLine(hlB[nB - 1]))));
      }
    } else {
      for (const o of ops) {
        if (o.type === "del") continue;
        nB++;
        frag.append(el("div", { class: `ln ${o.type === "add" ? "add" : "same"}${outMark(nB)}`, "data-n": String(nB) },
          el("span", { class: "gut", text: String(nB) }),
          el("span", { class: "tx" }, outLine(hlB[nB - 1]))));
      }
    }
    pre.replaceChildren(frag);
    pre.dataset.view = state.view;
    const added = ops.filter((o) => o.type === "add").length;
    const removed = ops.filter((o) => o.type === "del").length;
    $("#diffstat").textContent = r.changed ? tr(`追加${added}行・削除${removed}行`, `+${added} −${removed} lines`) : tr("変更なし", "No changes");
    renderInputLayer(hits);
  }

  // 変換前の入力欄の下に敷く、色分けと色付けの層
  function renderInputLayer(hits = hitsOf(focusedSite())) {
    const ta = $("#input");
    const inner = el("div", { class: "hl-inner" },
      highlightTsx(ta.value).map((segs, i) => el("span", { class: `hl-line${hitClass(hits.inHit, hits.inRel, i + 1)}` }, codeLine(segs))));
    $("#input-hl").replaceChildren(inner);
    $("#input-gutter").querySelectorAll("span").forEach((g, i) => g.classList.toggle("hit", hits.inHit.has(i + 1) || hits.inRel.has(i + 1)));
    syncScroll();
  }

  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  // 一覧で押した箇所を、変換前と変換後の両方で色付けし、その行まで送る
  // 一覧で押した箇所を、変換前と変換後の両方で色付けし、その行まで送る。targetが"def"なら変換後はstyledの定義まで送る
  function selectSite(site, target = "use") {
    state.focusKey = keyOf(site);
    renderList();
    updateJumps();
    renderOutput();
    const hits = hitsOf(site);
    const ta = $("#input");
    const first = Math.min(...hits.inHit);
    if (Number.isFinite(first)) ta.scrollTo({ top: Math.max(0, (first - 1) * LINE_HEIGHT - ta.clientHeight / 3), behavior: smooth() });
    const pre = $("#output");
    const want = target === "def" ? hits.outDef : hits.outHit;
    const firstOut = Math.min(...want);
    const row = Number.isFinite(firstOut) ? pre.querySelector(`.ln[data-n="${firstOut}"]`) : pre.querySelector(".ln.hit, .ln.hit-rel, .half.hit");
    if (row) {
      pre.scrollTo({ top: Math.max(0, row.offsetTop - pre.clientHeight / 3), behavior: smooth() });
      // 送った先の行を一瞬囲んで、目で探さなくても分かるようにする
      row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
    }
    // 縦に並ぶ幅では、コードの枠が画面の外にあるときだけページを送る
    const work = $("main.work");
    if (work.getBoundingClientRect().top < 0 || ta.getBoundingClientRect().top > innerHeight) work.scrollIntoView({ block: "start", behavior: smooth() });
  }

  // 一覧の「定義へ」は、今の結果でstyledに置き換わっている箇所だけに出す
  function updateJumps() {
    document.querySelectorAll("#sites [data-def-key]").forEach((b) => (b.hidden = !state.converted.has(b.dataset.defKey)));
  }

  function onOutputClick(e) {
    const btn = e.target.closest(".sym");
    if (!btn || !state.analysis) return;
    const key = [...state.converted].find(([, n]) => n === btn.dataset.name)?.[0];
    const site = key && state.analysis.sites.find((s) => keyOf(s) === key);
    if (!site) return;
    const row = btn.closest(".ln");
    const onDef = row && hitsOf(site).outDef.has(Number(row.dataset.n));
    selectSite(site, onDef ? "use" : "def");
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
    syncScroll();
  }

  function syncScroll() {
    const ta = $("#input");
    const layer = $("#input-hl");
    $("#input-gutter").scrollTop = ta.scrollTop;
    layer.scrollTop = ta.scrollTop;
    layer.scrollLeft = ta.scrollLeft;
  }

  let timer = null;
  function onInput() {
    syncGutter();
    // 文字を書き換えたら色付けの対象の行がずれるので外す。色分けは打つたびに描き直す
    state.focusKey = null;
    renderInputLayer({ inHit: new Set(), inRel: new Set() });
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
    btn.textContent = tr("コピーしました", "Copied");
    setTimeout(() => (btn.textContent = tr("コピー", "Copy")), 1600);
  }

  // ---- パネルの配置 ---------------------------------------------------
  const LAYOUT_KEY = "sx2styled:layout";
  const PANES = ["in", "out", "side"];
  const PANE_MIN = { in: 240, out: 240, side: 260 };
  const DEFAULT_LAYOUT = () => ({ show: { in: true, out: true, side: true }, w: { in: 1, out: 1, side: 0.7 } });
  let layout = DEFAULT_LAYOUT();

  const paneEl = (p) => document.querySelector(`[data-pane="${p}"]`);

  function applyLayout() {
    const vis = PANES.filter((p) => layout.show[p]);
    PANES.forEach((p) => (paneEl(p).hidden = !layout.show[p]));
    // 線は、隣り合って見えているパネルの間にだけ置く
    document.querySelector('[data-between="in-out"]').hidden = !(layout.show.in && (layout.show.out || layout.show.side));
    document.querySelector('[data-between="out-side"]').hidden = !(layout.show.out && layout.show.side);
    $("#work").style.setProperty("--cols", vis.map((p) => `minmax(${PANE_MIN[p]}px, ${layout.w[p]}fr)`).join(" 1px "));
    $("#work").classList.toggle("solo", layout.show.in !== layout.show.out);
    document.querySelectorAll("[data-panel]").forEach((b) => b.setAttribute("aria-pressed", String(layout.show[b.dataset.panel])));
    updateSplitterValues();
  }

  // 線の位置を、左右のパネルの幅の合計に対する左の割合（%）で読み上げソフトに伝える
  function updateSplitterValues() {
    document.querySelectorAll(".splitter").forEach((sp) => {
      if (sp.hidden) return;
      const [a, b] = neighbors(sp);
      const wa = paneEl(a).getBoundingClientRect().width;
      const total = wa + paneEl(b).getBoundingClientRect().width;
      if (!total) return;
      const percent = (px) => Math.round((px / total) * 100);
      sp.setAttribute("aria-valuemin", percent(PANE_MIN[a]));
      sp.setAttribute("aria-valuemax", percent(total - PANE_MIN[b]));
      sp.setAttribute("aria-valuenow", percent(wa));
    });
  }

  function saveLayout() {
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout)); } catch (e) {}
  }

  // 線の左右で見えているパネル
  function neighbors(splitter) {
    const [a, b] = splitter.dataset.between.split("-");
    const right = b === "out" && !layout.show.out ? "side" : b;
    return [a, right];
  }

  function resizeBy(splitter, dx) {
    const [a, b] = neighbors(splitter);
    const wa = paneEl(a).getBoundingClientRect().width;
    const wb = paneEl(b).getBoundingClientRect().width;
    const total = wa + wb;
    const na = Math.min(Math.max(wa + dx, PANE_MIN[a]), total - PANE_MIN[b]);
    const sum = layout.w[a] + layout.w[b];
    layout.w[a] = (na / total) * sum;
    layout.w[b] = sum - layout.w[a];
    applyLayout();
  }

  function bindLayout() {
    try {
      const v = JSON.parse(localStorage.getItem(LAYOUT_KEY) || "null");
      if (v && v.show && v.w) layout = { show: { ...layout.show, ...v.show }, w: { ...layout.w, ...v.w } };
    } catch (e) {}
    applyLayout();
    // 画面の幅が変わると、割合の下限と上限も変わる
    new ResizeObserver(updateSplitterValues).observe($("#work"));
    document.querySelectorAll("[data-panel]").forEach((b) => b.addEventListener("click", () => {
      const p = b.dataset.panel;
      // すべて隠すと何も見えなくなるので、最後の1つは隠さない
      if (layout.show[p] && PANES.filter((x) => layout.show[x]).length === 1) return;
      layout.show[p] = !layout.show[p];
      applyLayout();
      saveLayout();
    }));
    $("#reset-layout").addEventListener("click", () => { layout = DEFAULT_LAYOUT(); applyLayout(); saveLayout(); });
    document.querySelectorAll(".splitter").forEach((sp) => {
      sp.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        sp.setPointerCapture(e.pointerId);
        let x = e.clientX;
        sp.classList.add("dragging");
        document.body.classList.add("resizing");
        const move = (ev) => { resizeBy(sp, ev.clientX - x); x = ev.clientX; };
        const up = () => {
          sp.removeEventListener("pointermove", move);
          sp.classList.remove("dragging");
          document.body.classList.remove("resizing");
          saveLayout();
        };
        sp.addEventListener("pointermove", move);
        sp.addEventListener("pointerup", up, { once: true });
        sp.addEventListener("pointercancel", up, { once: true });
      });
      sp.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        resizeBy(sp, e.key === "ArrowLeft" ? -24 : 24);
        saveLayout();
      });
    });
  }

  // ---- ツールチップ ---------------------------------------------------
  // 説明はヘルプにもあるので、ツールチップはマウスとキーボードのフォーカスのときだけ出す（タッチでは出さない）
  function bindTooltip() {
    const tip = $("#tooltip");
    let owner = null;
    const show = (t) => {
      owner = t;
      tip.textContent = t.dataset.tip;
      tip.hidden = false;
      t.setAttribute("aria-describedby", "tooltip");
      const r = t.getBoundingClientRect();
      const w = tip.offsetWidth, h = tip.offsetHeight;
      const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
      const top = r.bottom + 8 + h > innerHeight ? r.top - h - 8 : r.bottom + 8;
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    };
    const hide = () => {
      if (owner) owner.removeAttribute("aria-describedby");
      owner = null;
      tip.hidden = true;
    };
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-tip]");
      if (e.pointerType !== "mouse" || t === owner) return;
      if (t) show(t); else hide();
    });
    document.addEventListener("focusin", (e) => {
      const t = e.target.closest("[data-tip]");
      if (t && e.target.matches(":focus-visible")) show(t); else hide();
    });
    document.addEventListener("focusout", hide);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
    addEventListener("scroll", hide, true);
  }

  // ---- ヘルプ ---------------------------------------------------------
  function bindHelp() {
    const dlg = $("#help");
    const open = (section) => {
      dlg.showModal();
      const target = section ? $(`#help-${section}${I18N.lang === "en" ? "-en" : ""}`) : null;
      if (target) target.scrollIntoView({ block: "start" });
    };
    $("#open-help").addEventListener("click", () => open());
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-open-help]");
      if (b) open(b.dataset.openHelp);
    });
    // 目次のボタンは、同じ言語の節まで送る（URLのhashは変えない）
    dlg.addEventListener("click", (e) => {
      const j = e.target.closest("[data-help-jump]");
      const target = j && $(`#help-${j.dataset.helpJump}${I18N.lang === "en" ? "-en" : ""}`);
      if (target) target.scrollIntoView({ block: "start" });
    });
    $("#close-help").addEventListener("click", () => dlg.close());
    // 枠の外（背景）を押したら閉じる
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  // ---- 起動 -----------------------------------------------------------
  function bind() {
    const ta = $("#input");
    ta.value = state.source;
    ta.addEventListener("input", onInput);
    ta.addEventListener("scroll", syncScroll);
    ta.addEventListener("compositionstart", () => (state.composing = true));
    ta.addEventListener("compositionend", () => { state.composing = false; onInput(); });
    const applyTheme = (theme) => {
      if (theme === "dark") delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = theme;
      document.querySelectorAll("[data-theme-choice]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.themeChoice === theme)));
    };
    applyTheme(document.documentElement.dataset.theme || "dark");
    document.querySelectorAll("[data-theme-choice]").forEach((b) => b.addEventListener("click", () => {
      applyTheme(b.dataset.themeChoice);
      try { localStorage.setItem(THEME_KEY, b.dataset.themeChoice); } catch (e) {}
    }));
    // 狭い画面で畳んだ設定を開く・閉じる。広い画面ではボタンが出ないので、この状態は効かない
    $("#toggle-settings").addEventListener("click", (e) => {
      const open = document.body.classList.toggle("settings-open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });
    $("#use-vars").checked = state.useVars;
    $("#use-vars").addEventListener("change", (e) => { state.useVars = e.target.checked; analyze(); });
    $("#dynamic-props").checked = state.dynamicProps;
    $("#dynamic-props").addEventListener("change", (e) => { state.dynamicProps = e.target.checked; analyze(); });
    $("#placement").value = state.placement;
    $("#placement").addEventListener("change", (e) => { state.placement = e.target.value; applyAll(); });
    $("#initial").value = state.initial;
    $("#initial").addEventListener("change", (e) => {
      state.initial = e.target.value;
      state.overrides.forEach((o) => delete o.checked);
      renderList();
      applyAll();
    });
    document.querySelectorAll(".seg [data-view]").forEach((b) =>
      b.addEventListener("click", () => {
        state.view = b.dataset.view;
        document.querySelectorAll(".seg [data-view]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderOutput();
      }));
    $("#copy").addEventListener("click", copyOutput);
    $("#output").addEventListener("click", onOutputClick);
    bindLayout();
    bindTooltip();
    bindHelp();
    $("#load-sample").addEventListener("click", () => { ta.value = sampleCode(); onInput(); });
    $("#clear").addEventListener("click", () => { ta.value = ""; onInput(); ta.focus(); });
    $("#ai-names").addEventListener("click", aiNames);
    $("#ai-review").addEventListener("click", aiReview);
    syncGutter();
    renderInputLayer({ inHit: new Set(), inRel: new Set() });
  }

  function start() {
    I18N.init();
    load();
    bind();
    // 言語を変えたら、組み立てた文言を作り直す
    I18N.onChange(() => {
      if (!state.E) return;
      renderSummary();
      renderList();
      renderOutput();
      if (!reviewController) $("#ai-review").textContent = tr("AI で差分を確認", "Review the diff with AI");
    });
    const ready = () => {
      if (!window.ts) {
        $("#summary").textContent = tr("解析に使う TypeScript を読み込めませんでした。ページを開き直してください", "Could not load TypeScript, which the analyzer needs. Reload the page");
        return;
      }
      state.E = window.SxEngine(window.ts);
      document.body.classList.remove("loading");
      analyze();
    };
    if (window.ts) ready();
    else window.addEventListener("load", ready, { once: true });

    if (window.claude && typeof window.claude.use === "function") {
      window.claude.use("sample").then((s) => { state.sample = claudeBackend(s); updateAiVisibility(); }).catch(() => {});
    } else if (/^https?:$/.test(location.protocol)) {
      // 公開サイトでは、Netlifyの窓口が使えるとき（APIキーがあり、今日の回数が残っている）だけ出す
      fetch("/api/ai", { headers: { accept: "application/json" } })
        .then((r) => (r.ok ? r.json() : null))
        .then((info) => { if (info && info.available && info.remaining > 0) { state.sample = serverBackend(); updateAiVisibility(); } })
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

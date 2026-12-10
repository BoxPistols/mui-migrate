// 見本（HTML と CSS）を、見た目を変えずに小さくする。Zenn の章は本文が50,000字までで、見本が大きいと章が増えるため。
// 小さくした結果は capture.mjs が元の見本と画素ごとに比べ、違いがあれば元の見本を使う
import postcss from "postcss";

// 動かない見本では画面に出ない指定（ポインターを乗せたとき、押したとき、印刷のときにだけ効くもの）
const NO_PAINT = /^(transition(-[a-z-]+)?|cursor|(-webkit-|-moz-)?user-select|-webkit-tap-highlight-color|will-change|touch-action|pointer-events|(-webkit-)?(print-)?color-adjust)$/;
const NO_OUTLINE = /^(0|0px|none)$/;

// セレクタから、かっこの中（:not(…) など）と属性の指定を除く。残った部分にあるクラスは、どれも要素に付いていないと当たらない
function required(selector) {
  let out = "";
  let depth = 0;
  for (const ch of selector.replace(/\[[^\]]*\]/g, "")) {
    if (ch === "(") depth += 1;
    else if (ch === ")") depth -= 1;
    else if (depth === 0) out += ch;
  }
  return out;
}
const classesIn = (text) => [...text.replace(/\[[^\]]*\]/g, "").matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map((m) => m[1]);

const declText = (decl) => `${decl.prop}:${/["']/.test(decl.value) ? decl.value : decl.value.replace(/,\s+/g, ",")}${decl.important ? "!important" : ""}`;
const selectorText = (selector) => selector.replace(/\s*,\s*/g, ",").replace(/\s+/g, " ").trim();
function serialize(node) {
  if (node.type === "decl") return declText(node);
  if (node.type === "rule") return `${selectorText(node.selector)}{${node.nodes.filter((n) => n.type !== "comment").map(serialize).join(";")}}`;
  if (node.type === "atrule") {
    const head = `@${node.name}${node.params ? ` ${node.params}` : ""}`;
    if (!node.nodes) return `${head};`;
    const inner = node.nodes.filter((n) => n.type !== "comment");
    return `${head}{${inner.map(serialize).join(inner.every((n) => n.type === "decl") ? ";" : "")}}`;
  }
  return "";
}

// 1つのクラスだけを指す規則どうしで、先頭から同じ指定が続く部分を、セレクタを並べた1つの規則にまとめる。
// 指定の順は変わらない（まとめた規則が先、残りが後）
function factor(simple) {
  const root = { children: new Map(), ends: [], count: 0 };
  for (const rule of simple) {
    let node = root;
    node.count += 1;
    for (const decl of rule.decls) {
      if (!node.children.has(decl)) node.children.set(decl, { children: new Map(), ends: [], count: 0 });
      node = node.children.get(decl);
      node.count += 1;
    }
    node.ends.push(rule.selector);
  }
  const selectorsUnder = (node) => [...node.ends, ...[...node.children.values()].flatMap(selectorsUnder)];
  const out = [];
  const emit = (node, pending) => {
    // ここで終わる規則があれば、ここまでの指定を、この先の規則とまとめて書き出す
    let carried = pending;
    if (node.ends.length && pending.length) {
      out.push(`${selectorsUnder(node).join(",")}{${pending.join(";")}}`);
      carried = [];
    }
    for (const [decl, child] of node.children) {
      // 枝分かれしないあいだは、指定を1本につなぐ
      const chain = [decl];
      let last = child;
      while (last.children.size === 1 && last.ends.length === 0) {
        const [[next, grand]] = last.children;
        chain.push(next);
        last = grand;
      }
      const selectors = selectorsUnder(last);
      const text = [...carried, ...chain].join(";");
      const shared = selectors.join(",");
      if (selectors.length > 1 && (selectors.length - 1) * text.length > shared.length + 2) {
        out.push(`${shared}{${text}}`);
        emit(last, []);
      } else emit(last, [...carried, ...chain]);
    }
  };
  emit(root, []);
  return out;
}

export function shrink(html, css) {
  const present = new Set([...html.matchAll(/<[a-zA-Z][^<>]*>/g)].flatMap((tag) => [...tag[0].matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/).filter(Boolean))));
  const root = postcss.parse(css);

  root.walkAtRules("media", (at) => {
    if (/\bprint\b|hover:\s*none/.test(at.params)) at.remove();
  });
  root.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
    const kept = rule.selectors.filter((selector) => {
      const must = required(selector);
      if (/:(hover|active|focus|focus-visible|focus-within)(?![\w-])/.test(must) || /::-(moz|ms)-/.test(selector)) return false;
      return classesIn(must).every((name) => present.has(name));
    });
    if (kept.length === 0) rule.remove();
    else if (kept.length !== rule.selectors.length) rule.selectors = kept;
  });
  root.walkDecls((decl) => {
    if (NO_PAINT.test(decl.prop) || (decl.prop === "outline" && NO_OUTLINE.test(decl.value.trim()))) decl.remove();
  });

  // どこからも読まれない変数を落とす（変数の値が別の変数を読むので、減らなくなるまで繰り返す）
  for (let changed = true; changed; ) {
    changed = false;
    const used = new Set([...html.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]));
    root.walkDecls((decl) => {
      for (const m of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) used.add(m[1]);
    });
    root.walkDecls((decl) => {
      if (decl.prop.startsWith("--") && !used.has(decl.prop)) {
        decl.remove();
        changed = true;
      }
    });
  }
  const prune = (container) => {
    for (const node of [...(container.nodes ?? [])]) {
      if (node.type === "comment") node.remove();
      else if (node.nodes) {
        prune(node);
        if (node.nodes.length === 0) node.remove();
      }
    }
  };
  prune(root);

  // Emotion のクラス名（css-1hwjjrv）を短い名前にし、CSS が指していないクラスを要素から外す
  const referenced = new Set();
  root.walkRules((rule) => {
    for (const name of classesIn(rule.selector)) referenced.add(name);
  });
  const short = new Map();
  let next = 0;
  for (const name of referenced) {
    if (!/^css-/.test(name)) continue;
    let candidate;
    do candidate = `x${(next++).toString(36)}`;
    while (present.has(candidate) || referenced.has(candidate));
    short.set(name, candidate);
  }
  root.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
    rule.selector = rule.selector.replace(/\.(css-[\w-]+)/g, (all, name) => (short.has(name) ? `.${short.get(name)}` : all));
  });
  const dropTestId = !css.includes("data-testid");
  const smallHtml = html.replace(/<[a-zA-Z][^<>]*>/g, (tag) => {
    let out = tag.replace(/\sclass="([^"]*)"/g, (_, value) => {
      const names = value.split(/\s+/).filter((name) => referenced.has(name)).map((name) => short.get(name) ?? name);
      return names.length ? ` class="${names.join(" ")}"` : "";
    });
    if (dropTestId) out = out.replace(/\sdata-testid="[^"]*"/g, "");
    return out.replace(/\sfocusable="false"/g, "");
  });

  // 1つのクラスだけを指す規則をまとめる。同じクラスの規則が2つあるときは、順が変わらないようにそのままにする
  const top = root.nodes;
  const seen = new Map();
  for (const node of top) if (node.type === "rule") seen.set(node.selector, (seen.get(node.selector) ?? 0) + 1);
  const isSimple = (node) => node.type === "rule" && /^\.[\w-]+$/.test(node.selector) && seen.get(node.selector) === 1 && node.nodes.every((n) => n.type === "decl");
  const first = top.findIndex(isSimple);
  let text;
  if (first < 0) text = top.map(serialize).join("");
  else {
    const simple = top.filter(isSimple).map((node) => ({ selector: node.selector, decls: node.nodes.map(declText) }));
    const rest = top.filter((node) => !isSimple(node));
    const before = rest.filter((node) => top.indexOf(node) < first);
    const after = rest.filter((node) => top.indexOf(node) > first);
    text = [...before.map(serialize), ...factor(simple), ...after.map(serialize)].join("");
  }
  return { html: smallHtml, css: text };
}

// ダークの配色の指定を落とし、見本をいつもライトで描く。
// テーマを入れ子にしたデモは、明るい箱の中の文字がページの文字色を継ぐので、ダークのページでは白い文字になって読めない。
// 公式のデモは書き換えないので、見本の側で、ダークのページでも明るい地の上にライトの配色で描く
export function lightOnly(html, css) {
  const root = postcss.parse(css);
  root.walkRules((rule) => {
    const kept = rule.selectors.filter((selector) => !/\[data-theme=["']?dark["']?\]/.test(selector));
    if (kept.length === 0) rule.remove();
    else if (kept.length !== rule.selectors.length) rule.selectors = kept;
  });
  root.walkAtRules((at) => {
    if (at.nodes && at.nodes.length === 0) at.remove();
  });
  return { html, css: `${root.toString()}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}` };
}

// sx → styled 変換エンジン。TypeScript の構文木を使い、決まった規則だけで変換する。
// ブラウザでは window.SxEngine、Node では module.exports。ts はグローバルの TypeScript を受け取る。
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory;
  else root.SxEngine = factory;
})(typeof self !== "undefined" ? self : this, function (ts) {
  const BPS = ["xs", "sm", "md", "lg", "xl"];
  const PALETTE_ROOTS = new Set(["primary", "secondary", "error", "warning", "info", "success", "text", "background", "action", "grey", "common"]);
  const ZINDEX = new Set(["mobileStepper", "fab", "speedDial", "appBar", "drawer", "modal", "snackbar", "tooltip"]);
  const FONT_WEIGHTS = { light: "fontWeightLight", regular: "fontWeightRegular", medium: "fontWeightMedium", bold: "fontWeightBold" };
  const SPACING = {
    m: ["margin"], mt: ["marginTop"], mr: ["marginRight"], mb: ["marginBottom"], ml: ["marginLeft"],
    mx: ["marginLeft", "marginRight"], my: ["marginTop", "marginBottom"],
    marginX: ["marginLeft", "marginRight"], marginY: ["marginTop", "marginBottom"],
    p: ["padding"], pt: ["paddingTop"], pr: ["paddingRight"], pb: ["paddingBottom"], pl: ["paddingLeft"],
    px: ["paddingLeft", "paddingRight"], py: ["paddingTop", "paddingBottom"],
    paddingX: ["paddingLeft", "paddingRight"], paddingY: ["paddingTop", "paddingBottom"],
  };
  const SPACING_FULL = new Set([
    "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd",
    "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd",
    "gap", "rowGap", "columnGap",
  ]);
  const SIZING = new Set(["width", "height", "minWidth", "maxWidth", "minHeight", "maxHeight"]);
  const PALETTE_KEYS = new Set(["color", "bgcolor", "backgroundColor", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor"]);
  const BORDER_KEYS = new Set(["border", "borderTop", "borderRight", "borderBottom", "borderLeft"]);
  const BOX_SYSTEM_PROPS = new Set([
    ...Object.keys(SPACING), ...SPACING_FULL, ...SIZING, ...PALETTE_KEYS, ...BORDER_KEYS,
    "display", "flex", "flexDirection", "flexWrap", "flexGrow", "flexShrink", "alignItems", "justifyContent", "alignSelf", "order",
    "position", "top", "right", "bottom", "left", "zIndex", "overflow", "textAlign", "fontSize", "fontWeight", "typography",
    "borderRadius", "boxShadow", "gridTemplateColumns", "gridColumn", "gridRow", "gridArea", "boxSizing", "visibility",
  ]);
  const GLOBALS = new Set(["Math", "Number", "String", "undefined", "Infinity", "NaN", "JSON"]);
  const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
  const RAW_LENGTH = /^-?\d+(\.\d+)?(px|rem|em)$/;
  const NAMED_COLOR = /^[a-z]+$/i;
  const COLOR_KEYWORDS = new Set(["inherit", "transparent", "currentColor", "initial", "unset", "none", "divider"]);
  // テーマの common.white / common.black と値がまったく同じ直書き。置き換えても見た目は変わらない
  const COMMON_COLORS = { "#fff": "common.white", "#ffffff": "common.white", white: "common.white", "#000": "common.black", "#000000": "common.black", black: "common.black" };

  const isIdent = (s) => /^[A-Za-z_$][\w$]*$/.test(s);
  const keyOut = (k) => (k.startsWith("[") || isIdent(k) ? k : `'${k.replace(/'/g, "\\'")}'`);
  const quote = (s) => `'${String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
  const fmtNum = (n) => String(Math.round(n * 10000) / 10000);

  function parse(source) {
    return ts.createSourceFile("input.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  }

  const lineOf = (sf, node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;

  function propKey(prop, sf, ctx) {
    const n = prop.name;
    if (ts.isComputedPropertyName(n)) return ctx ? `[${exprText(n.expression, ctx)}]` : n.getText(sf);
    if (ts.isStringLiteralLike(n) || ts.isNumericLiteral(n)) return n.text;
    return n.getText(sf);
  }

  // 要素名だけのセレクタとして使われる名前。sx の省略記法や CSS のプロパティと同じ名前（p、content、filter、mask など）は入れない
  const HTML_TAGS = new Set([
    "a", "span", "div", "img", "svg", "path", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td",
    "h1", "h2", "h3", "h4", "h5", "h6", "input", "textarea", "button", "label", "fieldset", "legend", "code", "pre",
    "strong", "em", "small", "hr", "iframe", "video", "canvas", "section", "article", "header", "footer", "nav", "main",
  ]);
  const isSelectorKey = (k) => /[&@:.\s>[~+*]/.test(k) || k.startsWith("[");

  // styled() に通すと型の引数が失われる MUI の部品
  // （Select は typeof Select への型の付け直しが通らないので、入れていない）
  const GENERIC_MUI = new Set(["Autocomplete", "Slider"]);

  // name を import している元の名前（'@mui/material/Autocomplete' など）。import でなければ null
  function importSource(sf, name) {
    for (const st of sf.statements) {
      if (!ts.isImportDeclaration(st) || !st.importClause || !ts.isStringLiteral(st.moduleSpecifier)) continue;
      const c = st.importClause;
      const named = c.namedBindings && ts.isNamedImports(c.namedBindings) ? c.namedBindings.elements : [];
      if ((c.name && c.name.text === name) || named.some((e) => e.name.text === name)) return st.moduleSpecifier.text;
    }
    return null;
  }

  function importNames(sf) {
    const names = new Set();
    for (const st of sf.statements) {
      if (!ts.isImportDeclaration(st) || !st.importClause) continue;
      const c = st.importClause;
      if (c.name) names.add(c.name.text);
      if (c.namedBindings) {
        if (ts.isNamespaceImport(c.namedBindings)) names.add(c.namedBindings.name.text);
        else c.namedBindings.elements.forEach((e) => names.add(e.name.text));
      }
    }
    return names;
  }

  function topLevelNames(sf) {
    const names = new Set();
    for (const st of sf.statements) {
      if (ts.isImportDeclaration(st) && st.importClause) {
        const c = st.importClause;
        if (c.name) names.add(c.name.text);
        if (c.namedBindings) {
          if (ts.isNamespaceImport(c.namedBindings)) names.add(c.namedBindings.name.text);
          else c.namedBindings.elements.forEach((e) => names.add(e.name.text));
        }
      } else if (ts.isVariableStatement(st)) {
        st.declarationList.declarations.forEach((d) => ts.isIdentifier(d.name) && names.add(d.name.text));
      } else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st) || ts.isEnumDeclaration(st)) && st.name) {
        names.add(st.name.text);
      }
    }
    return names;
  }

  // ファイルの直下で、nameという名前が指しているもの。importなら読み込み元と元の名前、ほかの宣言ならdeclared、宣言が無ければnull
  function topLevelBinding(sf, name) {
    const binds = (n) => (ts.isIdentifier(n) ? n.text === name : (n.elements || []).some((e) => ts.isBindingElement(e) && binds(e.name)));
    for (const st of sf.statements) {
      if (ts.isImportDeclaration(st) && st.importClause) {
        const c = st.importClause;
        const from = ts.isStringLiteral(st.moduleSpecifier) ? st.moduleSpecifier.text : "";
        if (c.name && c.name.text === name) return { from, imported: "default", typeOnly: c.isTypeOnly };
        if (!c.namedBindings) continue;
        if (ts.isNamespaceImport(c.namedBindings)) {
          if (c.namedBindings.name.text === name) return { from, imported: "*", typeOnly: c.isTypeOnly };
          continue;
        }
        const e = c.namedBindings.elements.find((x) => x.name.text === name);
        if (e) return { from, imported: (e.propertyName || e.name).text, typeOnly: c.isTypeOnly || e.isTypeOnly };
      } else if (ts.isVariableStatement(st)) {
        if (st.declarationList.declarations.some((d) => binds(d.name))) return { declared: true };
      } else if (st.name && ts.isIdentifier(st.name) && st.name.text === name) {
        return { declared: true };
      }
    }
    return null;
  }

  // nodeの位置で、nameが指しているのがMUIの部品componentそのものか。別名（Paper as Boxなど）と、引数などが隠している場合は含めない
  function isMuiComponent(node, sf, name, component, packages) {
    if (declaredLocally(node, name)) return false;
    const b = topLevelBinding(sf, name);
    if (!b || !b.from) return false;
    return packages.some((pkg) => (b.imported === component && b.from === pkg) || (b.imported === "default" && (b.from === `${pkg}/${component}` || b.from === `${pkg}/${component}/${component}`)));
  }

  // MUIのstyledを指している、値として使えるimportの名前
  const MATERIAL_STYLED = ["@mui/material", "@mui/material/styles"];
  const OTHER_STYLED = ["@mui/system", "@mui/joy", "@mui/joy/styles"];
  function muiStyledNames(sf, sources) {
    const found = [];
    for (const st of sf.statements) {
      if (!ts.isImportDeclaration(st) || !st.importClause || st.importClause.isTypeOnly || !sources.includes(st.moduleSpecifier.text)) continue;
      const nb = st.importClause.namedBindings;
      if (!nb || !ts.isNamedImports(nb)) continue;
      for (const e of nb.elements) if (!e.isTypeOnly && (e.propertyName || e.name).text === "styled") found.push(e.name.text);
    }
    return found;
  }

  // AIの定義の中のstyledを、このファイルで使う名前に替える（styled(styled(Paper)(…))のような内側も）
  function renameStyled(text, name) {
    if (name === "styled") return text;
    // 呼び出しの位置（styled(…)、styled.div`…`）だけを替える。propsの名前や分割代入のキーのstyledは、別のもの
    const called = (i) => i.parent.expression === i && (ts.isCallExpression(i.parent) || ts.isPropertyAccessExpression(i.parent));
    const at = referencedIdents(parse(text)).filter((i) => i.text === "styled" && called(i) && !declaredLocally(i, "styled")).map((i) => i.end).sort((a, b) => b - a);
    return at.reduce((t, end) => t.slice(0, end - "styled".length) + name + t.slice(end), text);
  }

  // 定義で使うstyledの名前。MUIのstyledが既に読み込まれていればその名前、styledがほかの値なら、使われていない別名にする
  function styledBinding(sf) {
    // @mui/systemのstyledは既定のテーマが違う（typographyなどが無い）ので、@mui/materialを使うファイルでは使い回さない
    const usesMaterial = sf.statements.some((st) => ts.isImportDeclaration(st) && /^@mui\/material(\/|$)/.test(st.moduleSpecifier.text));
    const found = muiStyledNames(sf, usesMaterial ? MATERIAL_STYLED : [...MATERIAL_STYLED, ...OTHER_STYLED]);
    if (found.length) return { name: found.includes("styled") ? "styled" : found[0], imported: true };
    if (!topLevelBinding(sf, "styled")) return { name: "styled", imported: false };
    const used = new Set();
    const visit = (n) => {
      if (ts.isIdentifier(n)) used.add(n.text);
      ts.forEachChild(n, visit);
    };
    visit(sf);
    let name = "muiStyled";
    for (let i = 2; used.has(name); i++) name = `muiStyled${i}`;
    return { name, imported: false };
  }

  // 式の中で参照している識別子（プロパティ名やキーは除く）
  function referencedIdents(node) {
    const out = [];
    const visit = (n) => {
      if (ts.isIdentifier(n)) {
        const p = n.parent;
        const isPropName = p && ((ts.isPropertyAccessExpression(p) && p.name === n) || (ts.isPropertyAssignment(p) && p.name === n));
        if (!isPropName) out.push(n);
        return;
      }
      ts.forEachChild(n, visit);
    };
    visit(node);
    return out;
  }

  function componentName(node) {
    let found = null;
    for (let n = node.parent; n; n = n.parent) {
      if (ts.isFunctionDeclaration(n) && n.name) found = n.name.text;
      else if ((ts.isArrowFunction(n) || ts.isFunctionExpression(n)) && n.parent && ts.isVariableDeclaration(n.parent) && ts.isIdentifier(n.parent.name)) found = n.parent.name.text;
      else if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && /^[A-Z]/.test(n.name.text) && !found) found = n.name.text;
    }
    return found;
  }

  // ---- 名前 ----------------------------------------------------------------
  // 名前に番号を付けない。番号は、どの部品が何を描くのかを読み手に伝えないため。
  // 中身が同じ定義は同じ名前にし、違う定義は「部品の名前＋（繰り返しの項目）＋（見た目の違い）＋役目」で呼び分ける

  const HTML_ROLES = { ul: "List", ol: "List", li: "Item", span: "Label", p: "Paragraph", section: "Section", header: "Header", footer: "Footer", nav: "Nav", aside: "Aside", main: "Main", article: "Article", form: "Form", img: "Image", a: "Link", button: "Button", label: "Label", table: "Table", thead: "Head", tbody: "Body", tr: "Row", td: "Cell", th: "HeaderCell", h1: "Heading", h2: "Heading", h3: "Heading", h4: "Heading", h5: "Heading", h6: "Heading", pre: "Code", code: "Code", dl: "Details", dt: "Term", dd: "Description", figure: "Figure", figcaption: "Caption", hr: "Divider", div: "Container" };
  const TYPOGRAPHY_ROLES = { h1: "Heading", h2: "Heading", h3: "Heading", h4: "Heading", h5: "Heading", h6: "Heading", subtitle1: "Subtitle", subtitle2: "Subtitle", body1: "Text", body2: "Text", caption: "Caption", overline: "Overline", button: "ButtonText" };
  // 何も伝えない引数の名前。これらのときは、配列の名前から項目の名前を作る
  const GENERIC_PARAMS = new Set(["item", "i", "x", "el", "e", "d", "v", "value", "entry", "row", "data", "node", "obj", "o", "it", "_", "a", "b", "c", "p", "s", "t", "r", "n", "k"]);
  // 定義の中身から読み取れる見た目の違い。名前が重なったときに、前にあるものから使う
  const STYLE_WORDS = [
    [/palette\.text\.secondary/, "Muted"], [/palette\.text\.disabled/, "Disabled"],
    [/palette\.(primary)\./, "Primary"], [/palette\.(secondary)\./, "Secondary"], [/palette\.error\./, "Error"], [/palette\.warning\./, "Warning"], [/palette\.success\./, "Success"], [/palette\.info\./, "Info"],
    [/fontWeight: (?:theme\.typography\.fontWeightBold|[6-9]00|'bold')/, "Bold"], [/fontWeight: (?:theme\.typography\.fontWeightMedium|500)/, "Medium"],
    [/fontFamily: [^\n]*mono/i, "Mono"], [/textTransform: 'uppercase'/, "Upper"],
    [/textAlign: 'center'|justifyContent: 'center'/, "Centered"], [/textAlign: '(?:right|end)'|justifyContent: '(?:flex-)?end'/, "End"],
    [/justifyContent: 'space-between'/, "Spread"], [/flexWrap: 'wrap'/, "Wrapping"],
    [/textOverflow: 'ellipsis'|WebkitLineClamp/, "Truncated"], [/position: 'sticky'/, "Sticky"], [/position: '(?:absolute|fixed)'/, "Floating"],
    [/cursor: 'pointer'/, "Clickable"], [/^\s*(?:flex: 1|flexGrow: 1),/m, "Fill"], [/^\s*width: '100%'/m, "Full"], [/^\s*maxWidth:/m, "Narrow"],
    [/^\s*border(?:Top|Bottom|Left|Right)?: /m, "Bordered"], [/^\s*backgroundColor:/m, "Filled"], [/^\s*borderRadius:/m, "Rounded"],
    [/^\s*opacity:/m, "Faded"], [/^\s*gap: theme\.spacing\((?:0\.\d+|1)\)/m, "Tight"], [/^\s*gap: theme\.spacing\((?:[3-9]|\d{2})/m, "Loose"],
    [/^\s*padding(?:Top|Bottom|Left|Right)?:/m, "Padded"], [/^\s*margin(?:Top|Bottom|Left|Right)?:/m, "Spaced"], [/^\s*fontSize:/m, "Sized"],
    [/^\s*(?:height|minHeight):/m, "Tall"], [/^\s*overflow(?:X|Y)?: '(?:auto|scroll)'/m, "Scrollable"], [/^\s*boxShadow:/m, "Raised"],
  ];

  // 部品の名前の末尾にあっても、何を描くかを伝えない語。定義の名前の頭に使うときは外す（ContrastRatiosShowcase → ContrastRatios）
  const GENERIC_TAIL = new Set(["Content", "Showcase", "Overview", "Page", "View", "Screen", "Wrapper", "Component", "Demo", "Example", "Story", "Stories"]);
  // アイコンの書体の違い。役目の名前には要らない（CheckCircleOutlineIcon → CheckCircleIcon）
  const ICON_STYLE = /(?:Outlined|Outline|Rounded|Sharp|TwoTone)(?=Icon$)/;

  const pascal = (s) => String(s).replace(/[^A-Za-z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/[^A-Za-z0-9]/g, "").replace(/^./, (c) => c.toUpperCase());
  function singular(w) {
    if (/ies$/i.test(w)) return w.slice(0, -3) + "y";
    if (/(?:ss|us|is)$/i.test(w)) return w;
    if (/(?:sh|ch|x|s)es$/i.test(w)) return w.slice(0, -2);
    if (/s$/i.test(w)) return w.slice(0, -1);
    return w;
  }
  const words = (name) => name.match(/[A-Z][a-z0-9]*|[a-z0-9]+/g) || [];

  // 要素のまわりから、名前の手がかりを集める
  function nameHints(attr, opening, element, sf) {
    const hints = {};
    const attrText = (name) => {
      const a = opening.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(sf) === name);
      return a && a.initializer && ts.isStringLiteral(a.initializer) ? a.initializer.text : null;
    };
    hints.variant = attrText("variant");
    // 繰り返しの項目: いちばん内側の .map の配列の名前（tasks → Task）か、意味のある引数の名前
    for (let n = attr.parent; n; n = n.parent) {
      if ((ts.isArrowFunction(n) || ts.isFunctionExpression(n)) && n.parent && ts.isCallExpression(n.parent) &&
        ts.isPropertyAccessExpression(n.parent.expression) && ["map", "flatMap"].includes(n.parent.expression.name.text)) {
        const list = n.parent.expression.expression;
        const listName = ts.isIdentifier(list) ? list.text : ts.isPropertyAccessExpression(list) ? list.name.text : null;
        const param = n.parameters[0] && ts.isIdentifier(n.parameters[0].name) ? n.parameters[0].name.text : null;
        const fromList = listName && /^[A-Za-z]+$/.test(listName) && singular(listName) !== listName ? singular(listName) : null;
        hints.item = fromList ? pascal(fromList) : param && !GENERIC_PARAMS.has(param) ? pascal(param) : null;
        break;
      }
    }
    // 中身: 文字だけか、項目の値を1つだけ出すか（{task.name} → Name）、最初の子の部品
    if (ts.isJsxElement(element)) {
      const kids = element.children.filter((c) => !(ts.isJsxText(c) && !c.text.trim()));
      if (kids.length && kids.every((c) => ts.isJsxText(c))) hints.textOnly = true;
      if (kids.length === 1 && ts.isJsxExpression(kids[0]) && kids[0].expression && ts.isPropertyAccessExpression(kids[0].expression)) hints.field = pascal(kids[0].expression.name.text);
      const firstEl = kids.find((c) => ts.isJsxElement(c) || ts.isJsxSelfClosingElement(c));
      if (firstEl) hints.child = (ts.isJsxElement(firstEl) ? firstEl.openingElement : firstEl).tagName.getText(sf).split(".").pop();
    }
    return hints;
  }

  function roleOf(s) {
    const h = s.nameHints || {};
    const last = s.tag.split(".").pop();
    if (last === "Typography") {
      if (h.field) return h.field;
      const fromSx = (s.body || "").match(/typography\.(h[1-6]|subtitle[12]|body[12]|caption|overline)\b/);
      return TYPOGRAPHY_ROLES[h.variant] || TYPOGRAPHY_ROLES[fromSx && fromSx[1]] || "Text";
    }
    if (s.tag === "Box") {
      const el = s.target && s.target.startsWith("'") ? s.target.replace(/'/g, "") : null;
      if (el && el !== "div") return HTML_ROLES[el] || pascal(el);
      const body = s.body || "";
      if (/display: 'grid'/.test(body)) return "Grid";
      if (/display: '(?:inline-)?flex'/.test(body)) return /flexDirection: 'column'/.test(body) ? "Column" : "Row";
      if (h.field) return h.field;
      if (h.textOnly) return "Text";
      return "Container";
    }
    return pascal(last).replace(ICON_STYLE, "");
  }

  function prefixOf(component) {
    if (!component || !/^[A-Z]/.test(component)) return "Styled";
    const w = words(component);
    while (w.length > 1 && GENERIC_TAIL.has(w[w.length - 1])) w.pop();
    return w.join("");
  }

  // 項目の名前から、頭の名前にすでにある語を除く（TouchTargets ＋ TouchTargetSpec → Spec）
  function itemOf(item, prefix) {
    if (!item) return null;
    const have = new Set(words(prefix).map((w) => singular(w).toLowerCase()));
    const rest = words(item).filter((w) => !have.has(singular(w).toLowerCase()));
    return rest.length ? rest.join("") : null;
  }

  // 前の語の末尾と後ろの語の先頭が同じなら、重ねずにつなぐ（TaskList + ListItem → TaskListItem）
  function joinName(...parts) {
    let out = [];
    for (const p of parts.filter(Boolean)) {
      const w = words(p);
      let k = Math.min(out.length, w.length);
      while (k > 0 && out.slice(-k).join("") !== w.slice(0, k).join("")) k--;
      out = out.concat(w.slice(k));
    }
    return out.join("");
  }

  // 2つの定義で、同じ指定の数の値だけが違うものを探し、こちらが大きければ Wide、小さければ Compact を返す
  function valueWords(mine, other) {
    const props = (text) => new Map([...text.matchAll(/^\s*([A-Za-z]+): (.+),$/gm)].map((m) => [m[1], m[2]]));
    const num = (v) => { const m = String(v).match(/-?\d+(?:\.\d+)?/); return m ? Number(m[0]) : null; };
    const a = props(mine), b = props(other);
    const out = [];
    for (const [k, v] of a) {
      if (!b.has(k) || b.get(k) === v) continue;
      const x = num(v), y = num(b.get(k));
      if (x != null && y != null && x !== y) out.push(x > y ? "Wide" : "Compact");
    }
    return [...new Set(out)];
  }

  function assignNames(sites, taken, mutable = new Set()) {
    // 中身がまったく同じ定義は、1つの名前にまとめる。ファイルの直下の let・var を読む定義は、値が要素ごとに違いうるのでまとめない
    const groups = new Map();
    for (const s of sites) {
      if (s.status === "skip" || s.body == null) continue;
      const text = definitionText(s, "");
      const key = (s.localRefs || []).some((r) => mutable.has(r)) ? `${text}\0${s.id}` : text;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(s);
    }
    const named = new Map(); // 基本の名前 → [その名前の系統で付けた定義の語]
    for (const members of groups.values()) {
      const s = members[0];
      const key = definitionText(s, "");
      const comp = prefixOf(s.component);
      const role = roleOf(s);
      // 繰り返しの中の要素には、項目の名前を入れる（頭の名前に含まれていれば Item）
      const roleWords = words(role);
      let item = s.loopDepth > 0 ? itemOf(s.nameHints.item, comp) || "Item" : null;
      if (item && roleWords.includes(item)) item = null; // ListItemButton などは、役目の名前が項目であることを示している
      const base = joinName(comp, item, role);
      const own = STYLE_WORDS.filter(([re]) => re.test(key)).map(([, w]) => w);
      if (s.nameHints.child && s.nameHints.child !== role) own.push(pascal(s.nameHints.child).replace(ICON_STYLE, ""));
      const others = named.get(base) || [];
      // 数字は元の名前にあるもの（Grid2、Looks3Icon）だけで、こちらからは足さない
      const fits = (n) => /^[A-Z][A-Za-z0-9]*$/.test(n) && !taken.has(n);
      const qualified = (qs) => joinName(comp, item, ...qs, role);
      let name = fits(base) ? base : null;
      // 名前が重なったら、同じ系統のほかの定義に無い見た目の違いを足す。番号は使わない
      const distinct = own.filter((w) => !others.some((o) => o.words.includes(w)));
      // ほかの定義と同じ指定で値だけが違うなら、大小で呼び分ける（mr: 1 と mr: 2 → Compact と Wide）
      const byValue = others.flatMap((o) => valueWords(key, o.key));
      for (const pool of [distinct, byValue, own]) {
        if (name) break;
        for (const w of pool) if (fits(qualified([w]))) { name = qualified([w]); break; }
        for (let i = 0; !name && i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) if (fits(qualified([pool[i], pool[j]]))) { name = qualified([pool[i], pool[j]]); break; }
      }
      if (!name) {
        // 名前を決められない要素は変換しない（番号の名前にするより、sx のまま残すほうが読める）
        for (const m of members) { m.status = "skip"; m.reasons.push(`同じファイルに似た要素が多く、番号を使わずに名前を決められないため、sx のまま残しました（${base}）`); }
        continue;
      }
      taken.add(name);
      named.set(base, [...others, { words: own, key }]);
      for (const m of members) m.defaultName = name;
    }
    // 変換しない要素にも、表示のための名前を付けておく
    for (const s of sites) if (!s.defaultName) s.defaultName = joinName(prefixOf(s.component), roleOf(s));
  }

  function loopDepth(node) {
    let d = 0;
    for (let n = node.parent; n; n = n.parent) {
      if ((ts.isArrowFunction(n) || ts.isFunctionExpression(n)) && n.parent && ts.isCallExpression(n.parent) &&
        ts.isPropertyAccessExpression(n.parent.expression) && ["map", "flatMap"].includes(n.parent.expression.name.text)) d++;
    }
    return d;
  }

  // ---- スタイルの変換 ----------------------------------------------------

  function makeCtx(sf, opts, allowed, renameFrom) {
    return {
      sf, opts, allowed, renameFrom, imports: importNames(sf), localRefs: new Set(),
      // "fallback" は CSS 変数のテーマでもそうでないテーマでも動き、型の追加の設定も要らない（MUI の部品自身が使う書き方）
      pal: opts.useVars === "fallback" ? "(theme.vars || theme).palette" : opts.useVars ? "theme.vars.palette" : "theme.palette",
      errors: [], warnings: [], raw: [], replaced: [], usesTheme: false, inlined: new Set(),
      // opts.dynamicProps: ループの変数などで変わる値を、props と variants、CSS 変数に移す（既定では移さず、変換しない理由として知らせる）
      dyn: opts.dynamicProps ? { props: [], vars: [], variants: [], moved: [], attrNames: new Set() } : null,
      selectorKeys: [],
    };
  }

  // ---- 変わる値を props と CSS 変数に移す ------------------------------------
  // styled の定義はファイルの一番外側に置くので、部品の中の変数（ループの変数、state、props）は見えない。
  // 条件で切り替わる値は真偽値の props と variants に、連続した値は style で渡す CSS 変数に移す。
  // どちらも、値を sx と同じ解釈で直してから移すので、見た目は変わらない

  // 定義の名前が決まるまでの仮の文字。CSS 変数の名前（--名前-width）に入れておき、定義を書き出すときに置き換える
  const NAME_MARK = "\u0001";
  // 元の部品や HTML が同じ名前の props を持っていることが多い名前。そのまま使うと、型が合わなくなったり、
  // 元の部品の props と取り違えたりするので、is を付ける
  const RESERVED_PROPS = new Set([
    "key", "ref", "children", "className", "style", "sx", "as", "theme", "ownerState", "component", "classes",
    "color", "size", "variant", "id", "name", "title", "type", "value", "label", "align", "edge", "orientation", "position", "direction", "spacing", "anchor",
    "width", "height", "src", "href", "alt", "role", "hidden", "open", "selected", "disabled", "dense", "checked", "required", "error", "fullWidth",
    "focused", "expanded", "loading", "divider", "readOnly", "multiple", "active", "completed",
  ]);
  // 数値をそのまま書ける指定。ほかの指定は、数値だと px が付く（CSS 変数には付かない）ので、文字列と分かる値だけを移す
  const UNITLESS_KEYS = new Set(["opacity", "flex", "flexGrow", "flexShrink", "order"]);
  const COMPARE_WORDS = { "<": "Below", "<=": "AtMost", ">": "Above", ">=": "AtLeast" };
  const STATE_WORDS = /^(selected|active|current|hovered|focused|expanded|open|checked|disabled)/i;
  const LIST_METHODS = new Set(["includes", "has", "some", "every", "startsWith", "endsWith"]);

  const isLocalName = (name, ctx) => name !== ctx.renameFrom && name !== "theme" && !GLOBALS.has(name) && !ctx.allowed.has(name);
  const refersLocal = (node, ctx) => referencedIdents(node).some((i) => isLocalName(i.text, ctx));
  const refersTheme = (node, ctx) => referencedIdents(node).some((i) => i.text === "theme" || (ctx.renameFrom && i.text === ctx.renameFrom));
  const lowerFirst = (t) => t.replace(/^./, (c) => c.toLowerCase());
  const upperFirst = (t) => t.replace(/^./, (c) => c.toUpperCase());
  // 'in-progress' → inProgress、'IN_PROGRESS' → inProgress
  const camel = (t) => lowerFirst(String(t).split(/[^A-Za-z0-9]+/).filter(Boolean).map((w) => upperFirst(/^[A-Z0-9]+$/.test(w) ? w.toLowerCase() : w)).join(""));

  // 2つの指定が、同じ CSS のプロパティを書き換えるか（同じキー、まとめ書きと個別の指定、border の仲間どうし）。
  // こういう指定は後ろに書いたほうが勝つので、variants に移して順番が変わると見た目が変わる
  function overlaps(a, b) {
    if (a === b) return true;
    const covers = (short, long) => long.length > short.length && long.startsWith(short) && /[A-Z]/.test(long[short.length]);
    if (covers(a, b) || covers(b, a)) return true;
    const border = (k) => k.startsWith("border") && !/Radius|Collapse|Spacing|Image/.test(k);
    return border(a) && border(b);
  }

  // 式の末尾の名前（task.done → done、done → done）
  function tailName(node) {
    while (ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    if (ts.isIdentifier(node)) return node.text;
    if (ts.isPropertyAccessExpression(node)) return node.name.text;
    return "";
  }

  // 条件から、props の名前と JSX で渡す式を決める。戻り値は { name, expr, negated, bool }。
  // negated は「この props が false のときに条件が成り立つ」、bool は「式の値が必ず真偽値になる」
  function conditionParts(cond, ctx) {
    while (ts.isParenthesizedExpression(cond)) cond = cond.expression;
    const sf = ctx.sf;
    if (ts.isPrefixUnaryExpression(cond) && cond.operator === ts.SyntaxKind.ExclamationToken) {
      const inner = conditionParts(cond.operand, ctx);
      return { ...inner, negated: !inner.negated };
    }
    const whole = { name: "", expr: cond.getText(sf), negated: false, bool: false };
    if (ts.isIdentifier(cond) || ts.isPropertyAccessExpression(cond)) return { ...whole, name: tailName(cond) };
    if (ts.isCallExpression(cond)) {
      const callee = cond.expression;
      const viaList = ts.isPropertyAccessExpression(callee) && LIST_METHODS.has(callee.name.text);
      return { ...whole, name: tailName(viaList ? callee.expression : callee) };
    }
    if (!ts.isBinaryExpression(cond)) return whole;
    const K = ts.SyntaxKind;
    const op = cond.operatorToken.kind;
    const opText = cond.operatorToken.getText(sf);
    const equal = op === K.EqualsEqualsEqualsToken || op === K.EqualsEqualsToken;
    const notEqual = op === K.ExclamationEqualsEqualsToken || op === K.ExclamationEqualsToken;
    if (equal || notEqual) {
      // != は == に直した式を渡し、条件の向きを逆にする（props の名前を「〜である」の形にそろえる）
      const base = cond.getStart(sf);
      const at = cond.operatorToken.getStart(sf) - base;
      const text = cond.getText(sf);
      const expr = notEqual ? text.slice(0, at) + opText.replace("!", "=") + text.slice(at + opText.length) : text;
      const [lit, other] = literal(cond.left) ? [literal(cond.left), cond.right] : [literal(cond.right), cond.left];
      let name = "";
      if (lit && lit.kind === "str") name = /^[A-Za-z]/.test(camel(lit.value)) ? camel(lit.value) : tailName(other) + upperFirst(camel(lit.value));
      // 「index === 0」は、並びの先頭かどうか
      else if (lit && lit.kind === "num" && lit.value === 0 && /^(i|idx|index)$/.test(tailName(other))) name = "first";
      else if (lit && lit.kind === "num") name = tailName(other) + fmtNum(lit.value).replace("-", "Minus").replace(".", "_");
      else if (lit) name = tailName(other) + "Null";
      else {
        const state = [tailName(cond.left), tailName(cond.right)].map((t) => STATE_WORDS.exec(t)).find(Boolean);
        if (state) name = state[1].toLowerCase();
      }
      return { name, expr, negated: notEqual, bool: true };
    }
    if (COMPARE_WORDS[opText]) {
      const flipped = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };
      const [lit, other, word] = literal(cond.right) ? [literal(cond.right), cond.left, COMPARE_WORDS[opText]] : [literal(cond.left), cond.right, COMPARE_WORDS[flipped[opText]]];
      const name = lit && lit.kind === "num" && tailName(other) ? tailName(other) + word + fmtNum(lit.value).replace("-", "Minus").replace(".", "_") : "";
      return { ...whole, name, bool: true };
    }
    return whole;
  }

  // 条件に対応する props を返す（同じ条件には同じ props を使う）。戻り値は { name, negated }
  function dynamicProp(cond, ctx) {
    const d = ctx.dyn;
    const parts = conditionParts(cond, ctx);
    const expr = parts.expr.replace(/\s+/g, " ");
    const known = d.props.find((p) => p.expr === expr);
    if (known) return { name: known.name, negated: parts.negated };
    let name = lowerFirst(parts.name);
    const generic = !isIdent(name);
    if (generic) name = "state";
    if (RESERVED_PROPS.has(name) || d.attrNames.has(name)) name = `is${upperFirst(name)}`;
    let unique = name, i = 2;
    while (d.props.some((p) => p.name === unique) || d.attrNames.has(unique)) unique = name + i++;
    if (generic) ctx.warnings.push(`条件（${expr.slice(0, 40)}）から props の名前を決められないため ${unique} にしました。役目に合う名前に直してください`);
    d.props.push({ name: unique, expr, text: parts.expr, bool: parts.bool });
    return { name: unique, negated: parts.negated };
  }

  // variants に、props の値ごとのスタイルを足す。entries は [[key, value]]、入れ子のセレクタの中なら path にそのキーが入る
  function addVariant(ctx, name, when, entries, path = ctx.selectorKeys) {
    const d = ctx.dyn;
    const key = path.join("\u0000");
    const ids = entries.map((e) => ({ path: key, key: e[0] }));
    // 入れ子のセレクタや画面の幅の条件を含むスタイルは、中身どうしの重なりを調べないので、まとめない
    const complex = entries.some((e) => typeof e[1] !== "string");
    // 同じ props の variants が先にあれば、そこへまとめる。ただし、間にある variants が同じプロパティを書き換えるときは、
    // 後ろに書いたものが勝つ順番が変わるので、まとめずに後ろへ足す
    let index = -1;
    for (let i = d.variants.length - 1; i >= 0; i--) {
      if (d.variants[i].name === name && d.variants[i].when === when) { index = i; break; }
    }
    const clash = (v) => v.complex || v.ids.some((a) => ids.some((b) => a.path === b.path && overlaps(a.key, b.key)));
    const blocked = index >= 0 && (complex || d.variants[index].complex || d.variants.slice(index + 1).some(clash));
    if (index < 0 || blocked) { d.variants.push({ name, when, ids: [], groups: [], complex }); index = d.variants.length - 1; }
    const variant = d.variants[index];
    variant.ids.push(...ids);
    d.moved.push(...ids);
    let group = variant.groups.find((g) => g.key === key);
    if (!group) variant.groups.push((group = { key, path: [...path], entries: [] }));
    group.entries.push(...entries);
  }

  // 値を渡す CSS 変数を足し、その名前（--名前-width の形。名前は仮の文字）を返す
  function addCssVar(ctx, key, node) {
    const d = ctx.dyn;
    const expr = node.getText(ctx.sf);
    const base = key.replace(/[^A-Za-z0-9]/g, "") || "value";
    const same = d.vars.find((v) => v.base === base && v.expr === expr);
    if (same) return same.name;
    let label = base, i = 2;
    while (d.vars.some((v) => v.label === label)) label = base + i++;
    const name = `--${NAME_MARK}-${label}`;
    d.vars.push({ name, label, base, expr });
    return name;
  }

  // 三項演算子の値を、props と variants に移す。成り立たないほうの値を地の値にし、成り立つほうを variants に書く
  function dynamicTernary(key, node, ctx, shown) {
    const d = ctx.dyn;
    const cannot = () => { ctx.errors.push(`${key} の値（${shown}）は、条件ごとの値を同じ見た目のまま styled に移せません`); return []; };
    if (refersTheme(node.condition, ctx)) return cannot();
    // undefined は「何も付けない」。sx も同じ扱いをする
    const isUndefined = (n) => { while (ts.isParenthesizedExpression(n)) n = n.expression; return ts.isIdentifier(n) && n.text === "undefined"; };
    // 成り立つほうの値は variants の中に書くので、その中でさらに変わる値は扱わない（変数の参照として知らせる）
    const saved = ctx.noDyn;
    ctx.noDyn = true;
    const whenTrue = isUndefined(node.whenTrue) ? [] : mapValue(key, node.whenTrue, ctx);
    ctx.noDyn = saved;
    // variants は既にあるものへまとめることがあるので、数ではなく、移した指定の数で見る
    const before = d.moved.length + d.vars.length;
    const whenFalse = isUndefined(node.whenFalse) ? [] : mapValue(key, node.whenFalse, ctx);
    const falseIsDynamic = d.moved.length + d.vars.length !== before;
    const plain = (entries) => entries.every((e) => typeof e[1] === "string" && e[0] !== "..." && !e[0].startsWith("@"));
    if (!plain(whenTrue) || !plain(whenFalse)) return cannot();
    if (!whenTrue.length && !whenFalse.length) return [];
    const prop = dynamicProp(node.condition, ctx);
    if (!whenTrue.length) {
      // 条件が成り立つときは何も付かない。成り立たないときの値を、props が逆の値のときの variants に書く
      if (falseIsDynamic) return cannot();
      addVariant(ctx, prop.name, prop.negated, whenFalse);
      return [];
    }
    if (prop.negated && !falseIsDynamic && whenFalse.length) {
      addVariant(ctx, prop.name, true, whenFalse);
      return whenTrue;
    }
    addVariant(ctx, prop.name, !prop.negated, whenTrue);
    return whenFalse;
  }

  // 式の値が文字列だと分かるか（テンプレート文字列、文字列の連結）。テーマの関数の呼び出しは、JSX に移せないので含めない
  function isStringExpr(node) {
    while (ts.isParenthesizedExpression(node)) node = node.expression;
    if (ts.isTemplateExpression(node)) return true;
    return ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken && [node.left, node.right].some((n) => ts.isStringLiteralLike(n) || isStringExpr(n));
  }

  // 変わる値を CSS 変数で渡せるか。sx がテーマで解釈する値（余白の数値、パレットの色名など）は、解釈の結果を CSS 変数にできないので移さない
  function canBeCssVar(key, node, ctx) {
    if (refersTheme(node, ctx) || key === "typography" || key === "displayPrint") return false;
    if (PALETTE_KEYS.has(key)) return ts.isTemplateExpression(node) && isCssColor(node, ctx);
    return isStringExpr(node) || UNITLESS_KEYS.has(key);
  }

  // 配列の sx と、三項演算子で切り替える sx を、地のオブジェクトと条件つきのオブジェクトに分ける。扱えない形なら null。
  // 配列は後ろの要素が勝つ。variants はいつも地の値に勝つので、条件つきの要素の後ろに地のオブジェクトがある配列は扱わない
  function conditionalParts(elements) {
    const bases = [];
    const conds = [];
    const strip = (n) => { while (ts.isParenthesizedExpression(n)) n = n.expression; return n; };
    const isNothing = (n) => n.kind === ts.SyntaxKind.NullKeyword || n.kind === ts.SyntaxKind.FalseKeyword || (ts.isIdentifier(n) && n.text === "undefined") || (ts.isObjectLiteralExpression(n) && !n.properties.length);
    const objectOrNothing = (n) => (ts.isObjectLiteralExpression(n) && n.properties.length ? n : isNothing(n) ? null : undefined);
    for (let el of elements) {
      el = strip(el);
      if (isNothing(el)) continue;
      if (ts.isObjectLiteralExpression(el)) {
        if (conds.length) return null;
        bases.push(el);
        continue;
      }
      let cond, whenTrue, whenFalse = null;
      if (ts.isBinaryExpression(el) && el.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) {
        cond = el.left;
        whenTrue = objectOrNothing(strip(el.right));
      } else if (ts.isConditionalExpression(el)) {
        cond = el.condition;
        whenTrue = objectOrNothing(strip(el.whenTrue));
        whenFalse = objectOrNothing(strip(el.whenFalse));
      } else return null;
      if (whenTrue === undefined || whenFalse === undefined || (!whenTrue && !whenFalse)) return null;
      // テーマを見る条件は JSX に移せない
      if (referencedIdents(cond).some((i) => i.text === "theme")) return null;
      conds.push({ cond, whenTrue, whenFalse });
    }
    return bases.length || conds.length ? { bases, conds } : null;
  }

  // 同じキーを後ろで書き直しているとき、前のものを外す（オブジェクトに同じ名前を2つ書くと、型の誤りになる）
  function lastWins(entries) {
    return entries.filter((e, i) => e[0] === "..." || !entries.slice(i + 1).some((later) => later[0] === e[0]));
  }

  // オブジェクトのスプレッドと同じ並びにする: 同じ名前は、最初に出た位置に、最後の値で残る
  function firstPlaceLastValue(entries) {
    const out = [];
    const at = new Map();
    for (const e of entries) {
      if (e[0] !== "..." && at.has(e[0])) { out[at.get(e[0])] = e; continue; }
      if (e[0] !== "...") at.set(e[0], out.length);
      out.push(e);
    }
    return out;
  }

  // 変わる値を渡す JSX の属性（props と、CSS 変数を入れた style）
  function dynamicAttrs(site, name) {
    const out = site.dynamic.props.map((p) => `${p.name}={${p.bool ? p.text : `Boolean(${p.text})`}}`);
    if (site.dynamic.vars.length) {
      const items = site.dynamic.vars.map((v) => `${quote(v.name.split(NAME_MARK).join(name))}: ${v.expr}`).join(", ");
      out.push(`style={{ ${items} }${site.typed ? " as React.CSSProperties" : ""}}`);
    }
    return out;
  }

  // variants の配列を、定義の本体に足す形の文字列にする
  function renderVariants(variants) {
    const nest = (group) => group.path.reduceRight((inner, key) => [[key, { nested: inner }]], group.entries);
    const items = variants.map((v) => {
      const style = v.groups.flatMap(nest);
      const [i2, i3] = [INDENT.repeat(2), INDENT.repeat(3)];
      return `${i2}{\n${i3}props: { ${v.name}: ${v.when} },\n${i3}style: {\n${render(style, 4)}\n${i3}},\n${i2}},`;
    });
    return `${INDENT}variants: [\n${items.join("\n")}\n${INDENT}],`;
  }

  // 式を元のテキストのまま出す。sx の引数名（t など）は theme に置き換える
  function exprText(node, ctx) {
    const idents = referencedIdents(node);
    for (const id of idents) {
      const name = id.text;
      if (name === ctx.renameFrom || name === "theme") {
        ctx.usesTheme = true;
        if (name !== ctx.renameFrom) ctx.outerTheme = true;
        continue;
      }
      if (GLOBALS.has(name)) continue;
      // 引数などが同じ名前の直下の定数を隠しているときは、移すと別の値を指すので移さない
      if (ctx.allowed.has(name) && !declaredLocally(id, name)) { if (!ctx.imports.has(name)) ctx.localRefs.add(name); continue; }
      ctx.errors.push(`変数 ${name} を参照しています（props で受け取る形に直す必要があります）`);
    }
    const base = node.getStart(ctx.sf);
    let text = node.getText(ctx.sf);
    if (ctx.renameFrom && ctx.renameFrom !== "theme") {
      const reps = idents.filter((i) => i.text === ctx.renameFrom).map((i) => i.getStart(ctx.sf) - base).sort((a, b) => b - a);
      for (const pos of reps) text = text.slice(0, pos) + "theme" + text.slice(pos + ctx.renameFrom.length);
    }
    return text;
  }

  function literal(node) {
    if (ts.isNumericLiteral(node)) return { kind: "num", value: Number(node.text) };
    if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(node.operand)) return { kind: "num", value: -Number(node.operand.text) };
    if (ts.isStringLiteralLike(node)) return { kind: "str", value: node.text };
    if (node.kind === ts.SyntaxKind.NullKeyword) return { kind: "null" };
    return null;
  }

  // 直書きの値を、見た目を変えずにテーマの値へ置き換えられるかを決める。置き換えられなければ null。
  // tokens はプロジェクトが決めた対応（colors: { '#1976d2': 'primary.main' }、spacingUnit: theme.spacing(1) のpx）。
  // engine はテーマを読まないので、tokens に書かれたものだけを置き換える。
  // common.white / common.black は MUI の既定のテーマでは #fff / #000 と同じ値だが、テーマで変えているプロジェクトでは
  // 色が変わる。tokens.common: false で、この置き換えを止められる（CLI・Hook・ESLint は既定で止めている）
  const normColor = (v) => {
    const s = String(v).trim().toLowerCase().replace(/\s+/g, "");
    const m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(s);
    return m ? `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}` : s;
  };
  // 'salmon.light' のように、テーマに足した色も sx は palette から読む。名前を点でつないだ形は CSS の色の値には無いので、palette の場所として扱う
  const DOTTED_NAME = /^[A-Za-z_$][\w$]*(\.[\w$]+)+$/;
  const isPalettePath = (p) => typeof p === "string" && (p === "divider" || DOTTED_NAME.test(p));
  function tokenFor(key, value, tokens) {
    if (typeof value !== "string") return null;
    tokens = tokens || {};
    if (PALETTE_KEYS.has(key)) {
      const common = tokens.common === false ? null : COMMON_COLORS[value.toLowerCase()];
      if (common) return { kind: "color", path: common };
      const want = normColor(value);
      for (const [from, to] of Object.entries(tokens.colors || {})) {
        if (normColor(from) === want && isPalettePath(to)) return { kind: "color", path: to };
      }
      return null;
    }
    const unit = Number(tokens.spacingUnit);
    if ((SPACING[key] || SPACING_FULL.has(key)) && unit > 0) {
      const m = /^(-?\d+(?:\.\d+)?)px$/.exec(value);
      if (!m) return null;
      const n = Number(m[1]) / unit;
      // 0.5 刻みに収まる値だけを置き換える（13px を 1.625 にしても読みやすくならない）
      return Number.isInteger(n * 2) ? { kind: "spacing", value: n } : null;
    }
    return null;
  }

  // sx のまま書くときの置き換え後のテキスト（'primary.main' や 2）。ESLint の自動修正もこれを使う
  function sxTokenText(key, value, tokens) {
    const t = tokenFor(key, value, tokens);
    if (!t) return null;
    return t.kind === "color" ? quote(t.path) : fmtNum(t.value);
  }

  function palettePath(value, ctx) {
    const segs = value.split(".");
    if (value === "divider") return `${ctx.pal}.divider`;
    if (DOTTED_NAME.test(value)) {
      return ctx.pal + segs.map((s) => (/^\d+$/.test(s) ? `[${s}]` : `.${s}`)).join("");
    }
    return null;
  }

  // 1つのプロパティ（値はリテラル）を styled 用の [key, valueText] の配列にする
  function mapLiteral(key, lit, ctx) {
    const useTheme = (v) => { ctx.usesTheme = true; return v; };
    if (lit.kind === "null") return [];
    // プロジェクトが決めた対応がある直書きは、テーマの値として扱う（下の直書きの記録にも載せない）
    const token = lit.kind === "str" ? tokenFor(key, lit.value, ctx.opts.tokens) : null;
    if (token) {
      // 何をどのテーマの値に置き換えたかを残す（置き換えで見た目が変わる配色を、呼び出し側が見分けられるように）
      ctx.replaced.push(`${key}: '${lit.value}' → ${sxTokenText(key, lit.value, ctx.opts.tokens)}`);
      lit = token.kind === "color" ? { kind: "str", value: token.path } : { kind: "num", value: token.value };
    }
    // 直書きの記録（長さはどのキーでも、色はパレット対象外のキーでここに記録する。パレット対象のキーは下で扱う）
    if (lit.kind === "str" && RAW_LENGTH.test(lit.value)) ctx.raw.push({ kind: "length", property: key, value: lit.value });
    else if (lit.kind === "str" && !PALETTE_KEYS.has(key) && RAW_COLOR.test(lit.value)) {
      ctx.warnings.push(`${key}: '${lit.value}' に直書きの色があります（テーマの値への置き換えは別途）`);
      ctx.raw.push({ kind: "color", property: key, value: lit.value });
    }
    if (key === "displayPrint") return [["@media print", { nested: [["display", quote(lit.value)]] }]];
    if (SPACING[key] || SPACING_FULL.has(key)) {
      const targets = SPACING[key] || [key];
      const v = lit.kind === "num" ? useTheme(`theme.spacing(${fmtNum(lit.value)})`) : quote(lit.value);
      return targets.map((t) => [t, v]);
    }
    if (SIZING.has(key)) {
      if (lit.kind === "num") {
        const n = lit.value;
        if (n > 0 && n <= 1) return [[key, quote(`${fmtNum(n * 100)}%`)]];
        return [[key, fmtNum(n)]];
      }
      if (key === "maxWidth" && BPS.includes(lit.value)) return [[key, useTheme(`theme.breakpoints.values.${lit.value}`)]];
      return [[key, quote(lit.value)]];
    }
    const outKey = key === "bgcolor" ? "backgroundColor" : key;
    if (PALETTE_KEYS.has(key) && lit.kind === "str") {
      const p = palettePath(lit.value, ctx);
      if (p) return [[outKey, useTheme(p)]];
      if (PALETTE_ROOTS.has(lit.value)) ctx.warnings.push(`${key}: '${lit.value}' はパレットの色名だけです。'${lit.value}.main' などに直してください`);
      else if (RAW_COLOR.test(lit.value) || (NAMED_COLOR.test(lit.value) && !COLOR_KEYWORDS.has(lit.value))) {
        ctx.warnings.push(`${key}: '${lit.value}' は直書きの色です（テーマの値への置き換えは別途）`);
        ctx.raw.push({ kind: "color", property: key, value: lit.value });
      }
      return [[outKey, quote(lit.value)]];
    }
    // theme.shape.borderRadiusの型はnumber | string。sxと同じく、数値なら掛け、文字列ならcalcにする（そのまま掛けるとTypeScriptの型の誤りになる）
    if (key === "borderRadius" && lit.kind === "num") {
      if (lit.value === 0) return [[key, "0"]];
      if (lit.value === 1) return [[key, useTheme("theme.shape.borderRadius")]];
      const n = fmtNum(lit.value);
      return [[key, useTheme(`typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * ${n} : \`calc(\${theme.shape.borderRadius} * ${n})\``)]];
    }
    // sx は数値をどれも「数値px solid」にする（0 も）。0 と書くと線の種類が none になり、後ろの borderBottomWidth などの線が出なくなる
    if (BORDER_KEYS.has(key) && lit.kind === "num") return [[key, quote(`${fmtNum(lit.value)}px solid`)]];
    if (key === "boxShadow" && lit.kind === "num") return [[key, useTheme(`theme.shadows[${fmtNum(lit.value)}]`)]];
    if (key === "zIndex" && lit.kind === "str" && ZINDEX.has(lit.value)) return [[key, useTheme(`theme.zIndex.${lit.value}`)]];
    if (key === "fontWeight" && lit.kind === "str" && FONT_WEIGHTS[lit.value]) return [[key, useTheme(`theme.typography.${FONT_WEIGHTS[lit.value]}`)]];
    if (key === "typography" && lit.kind === "str") return [["...", useTheme(`theme.typography.${lit.value}`)]];
    return [[outKey, lit.kind === "num" ? fmtNum(lit.value) : quote(lit.value)]];
  }

  // オブジェクトを変換する。戻り値は { base: [[key, value]], media: { md: [[key, value]] } }
  function convObject(obj, ctx) {
    const base = [];
    const media = {};
    let inlined = false;
    // flatten が [theme.breakpoints.up(…)] のキーにするので、値がテーマを使わなくても定義は theme を受け取る
    const addMedia = (bp, entries) => { ctx.usesTheme = true; (media[bp] = media[bp] || []).push(...entries); };

    const text = ctx.sf.text;
    const commentsOf = (prop) => {
      const lead = (ts.getLeadingCommentRanges(text, prop.getFullStart()) || []).map((r) => text.slice(r.pos, r.end).trim());
      const trail = (ts.getTrailingCommentRanges(text, prop.getEnd()) || []).map((r) => text.slice(r.pos, r.end).trim());
      // 末尾のコンマの後ろに付くコメント（`p: 1, // 余白` の形）
      const after = text.slice(prop.getEnd(), prop.getEnd() + 1) === "," ? (ts.getTrailingCommentRanges(text, prop.getEnd() + 1) || []).map((r) => text.slice(r.pos, r.end).trim()) : [];
      return { lead, trail: [...trail, ...after].join(" ") };
    };
    const withComments = (entries, prop) => {
      const c = commentsOf(prop);
      if (!c.lead.length && !c.trail) return entries;
      return entries.map((e, i) => [e[0], e[1], { lead: i === 0 ? c.lead : [], trail: i === entries.length - 1 ? c.trail : "" }]);
    };
    const selectorPath = ctx.selectorPath || null;
    // variants に移した指定と、その時点で地に書いてあった指定の数。後ろに同じプロパティの指定が続かないかを、最後に調べる
    const level = ctx.selectorKeys.join("\u0000");
    const hoisted = [];
    for (const prop of obj.properties) {
      const movedBefore = ctx.dyn ? ctx.dyn.moved.length : 0;
      const noteHoisted = () => {
        if (!ctx.dyn) return;
        const keys = ctx.dyn.moved.slice(movedBefore).filter((m) => m.path === level).map((m) => m.key);
        if (keys.length) hoisted.push({ keys, from: base.length, label: prop.name ? prop.name.getText(ctx.sf) : "" });
      };
      const rawBefore = ctx.raw.length;
      const tagRaw = () => {
        for (let i = rawBefore; i < ctx.raw.length; i++) {
          if (ctx.raw[i].line) continue;
          ctx.raw[i].line = lineOf(ctx.sf, prop);
          ctx.raw[i].selector = selectorPath;
        }
      };
      if (ts.isSpreadAssignment(prop)) {
        // styled はスプレッドの中身を CSS として読む。sx の書き方（bgcolor、pt、boxShadow: 24 など）のままでは効かないので、
        // 中身が分かる定数は、sx と同じ解釈で定義の中に書き写す
        const spread = (ctx.spreadDepth || 0) < 4 ? constObject(prop.expression, ctx.sf) : null;
        // 書き写すと評価の回数が変わり、値がずれるもの（n++、代入など）は、書き写さずにsxごと残す。
        // styledの中に...のまま出すと、sxの書き方の値（mbなど）が効かなくなるので、その形にもしない
        if (spread && changesState(spread)) {
          ctx.errors.push(`${prop.expression.getText(ctx.sf)}の初期値に、評価するたびに値が変わる式（++、--、代入など）があります。中身を書き写すと評価の回数が変わるので、残しました`);
          continue;
        }
        if (spread) {
          // 書き写した定数は、使われなくなったら消す候補にする（消すかは、初期値がpureInitの形かで決める）
          if (ts.isIdentifier(rootOf(prop.expression))) ctx.inlined.add(rootOf(prop.expression).text);
          ctx.spreadDepth = (ctx.spreadDepth || 0) + 1;
          const inner = convObject(spread, ctx);
          ctx.spreadDepth -= 1;
          inlined = true;
          base.push(...inner.base);
          for (const bp of BPS) if (inner.media[bp]) addMedia(bp, inner.media[bp]);
          ctx.warnings.push(`スプレッド（...${prop.expression.getText(ctx.sf)}）の中身を、styled の定義に書き写しました。元の定数を使わなくなったら消してください`);
          continue;
        }
        // sxはスプレッドした値もsxの書き方として読む（余白の段の数、bgcolorなど）が、styledはCSSとして読む。
        // 中身が分からないスプレッドは移すと見た目が黙って変わりうるので残す。MUIの標準で余白の段の数を持たない
        // theme.typographyの部品とtheme.mixins.toolbarだけは、そのまま移す（同じCSSになることをテストで確かめている）
        // theme.applyStyles('dark', { ... })は、中身をsxの書き方として変換してから移す
        const dark = applyStylesSpread(prop.expression, ctx);
        if (dark) {
          base.push(["...", dark]);
          continue;
        }
        const spreadText = exprText(prop.expression, ctx);
        if (/^theme\.typography\.\w+$/.test(spreadText) || spreadText === "theme.mixins.toolbar") {
          base.push(["...", spreadText]);
          continue;
        }
        ctx.errors.push(`スプレッド（...${prop.expression.getText(ctx.sf)}）の中身が分かりません。sxは中身をsxの書き方（余白の段の数など）として読み、styledはCSSとして読むので、移すと見た目が変わることがあります。残しました`);
        continue;
      }
      // 省略記法の{ mb }は、mb: mbと同じにsxの書き方として読む
      const shorthand = ts.isShorthandPropertyAssignment(prop);
      if (!shorthand && !ts.isPropertyAssignment(prop)) {
        ctx.errors.push("メソッドなど、変換できない書き方が含まれています");
        continue;
      }
      const key = shorthand ? prop.name.text : propKey(prop, ctx.sf, ctx);
      const init = shorthand ? prop.name : prop.initializer;

      // 入れ子のセレクタ（'&:hover' など。span のような要素名だけのキーも、sx は入れ子のセレクタとして読む）
      if ((isSelectorKey(key) || HTML_TAGS.has(key)) && ts.isObjectLiteralExpression(init)) {
        const saved = ctx.selectorPath;
        ctx.selectorPath = selectorPath ? `${selectorPath} > ${key}` : key;
        ctx.selectorKeys = [...ctx.selectorKeys, key];
        const inner = convObject(init, ctx);
        ctx.selectorKeys = ctx.selectorKeys.slice(0, -1);
        ctx.selectorPath = saved;
        base.push(...withComments([[key, { nested: flatten(inner) }]], prop));
        continue;
      }
      // レスポンシブ（オブジェクト）
      if (ts.isObjectLiteralExpression(init)) {
        const keys = init.properties.map((p) => (p.name ? propKey(p, ctx.sf) : ""));
        if (keys.length && keys.every((k) => BPS.includes(k))) {
          // 画面の幅ごとの値の中では、変わる値を props に移さない（variants の側にも同じ幅の条件が要るため）
          const savedNoDyn = ctx.noDyn;
          ctx.noDyn = true;
          for (const p of init.properties) {
            const bp = propKey(p, ctx.sf);
            const entries = mapValue(key, p.initializer, ctx);
            if (bp === "xs") base.push(...withComments(entries, prop));
            else addMedia(bp, entries);
          }
          ctx.noDyn = savedNoDyn;
          continue;
        }
        // 独自の名前の幅（mobile など）やコンテナクエリ（'@'、'@350'）の値。styled に同じ書き方は無い
        ctx.errors.push(`${key} の値が、xs〜xl 以外をキーにしたオブジェクトです（独自の幅の名前やコンテナクエリは、自動では移せません）`);
        continue;
      }
      // レスポンシブ（配列）
      if (ts.isArrayLiteralExpression(init)) {
        const savedNoDyn = ctx.noDyn;
        ctx.noDyn = true;
        init.elements.forEach((el, i) => {
          if (i >= BPS.length) return;
          const entries = mapValue(key, el, ctx);
          if (i === 0) base.push(...withComments(entries, prop));
          else addMedia(BPS[i], entries);
        });
        ctx.noDyn = savedNoDyn;
        continue;
      }
      base.push(...withComments(mapValue(key, init, ctx), prop));
      noteHoisted();
      tagRaw();
    }
    // sx では後ろに書いた指定が勝つ。variants はいつも地の指定に勝つので、variants に移した指定の後ろに
    // 同じプロパティを書き換える指定があると、移したあとで勝ち負けが変わる
    for (const h of hoisted) {
      const later = [...base.slice(h.from), ...Object.values(media).flat()].find((e) => h.keys.some((k) => overlaps(k, e[0])));
      if (later) ctx.errors.push(`${h.label} の後ろに、同じ指定を書き換える ${later[0]} があるため、variants に移すと見た目が変わります`);
    }
    // continue で抜けた分岐の raw にも行番号を付ける
    for (const r of ctx.raw) if (!r.line) { r.line = lineOf(ctx.sf, obj); r.selector = r.selector ?? selectorPath; }
    // スプレッドを書き写すと、後ろで上書きしていた指定（{ ...style, width: 200 }）が同じ名前で2つ並ぶ
    if (inlined) {
      base.splice(0, base.length, ...firstPlaceLastValue(base));
      for (const bp of Object.keys(media)) media[bp] = firstPlaceLastValue(media[bp]);
    }
    return { base, media };
  }

  // `X.palette.mode === 'dark'` の形の条件かを調べる。戻り値は { darkWhenTrue }、違えば null
  function modeCondition(cond) {
    while (ts.isParenthesizedExpression(cond)) cond = cond.expression;
    if (!ts.isBinaryExpression(cond)) return null;
    const op = cond.operatorToken.kind;
    const eq = op === ts.SyntaxKind.EqualsEqualsEqualsToken || op === ts.SyntaxKind.EqualsEqualsToken;
    const ne = op === ts.SyntaxKind.ExclamationEqualsEqualsToken || op === ts.SyntaxKind.ExclamationEqualsToken;
    if (!eq && !ne) return null;
    const isMode = (n) => ts.isPropertyAccessExpression(n) && /\.palette\.mode$/.test(n.getText());
    const [modeSide, litSide] = isMode(cond.left) ? [cond.left, cond.right] : [cond.right, cond.left];
    if (!isMode(modeSide) || !ts.isStringLiteralLike(litSide) || !["dark", "light"].includes(litSide.text)) return null;
    return { darkWhenTrue: (litSide.text === "dark") === eq, modeSide };
  }

  // ファイル直下の `const X = リテラル` の値。式の値が数値か文字列かを決めるために使う
  function constLiteral(name, sf) {
    for (const st of sf.statements) {
      if (!ts.isVariableStatement(st)) continue;
      for (const d of st.declarationList.declarations) {
        if (ts.isIdentifier(d.name) && d.name.text === name && d.initializer) return literal(d.initializer);
      }
    }
    return null;
  }

  // 式の値が、そのまま CSS に書ける文字列だと分かるか（テンプレート文字列、文字列の連結、theme.spacing() の呼び出し）
  function isCssString(node) {
    while (ts.isParenthesizedExpression(node)) node = node.expression;
    if (ts.isTemplateExpression(node)) return true;
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
      return [node.left, node.right].some((n) => ts.isStringLiteralLike(n) || ts.isTemplateExpression(n) || isCssString(n));
    }
    return ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === "spacing";
  }

  // 式の値が、パレットの色名（'primary.main'）ではなく色そのものだと分かるか。
  // 色名かもしれない式を styled にそのまま移すと、無効な CSS になる
  function isCssColor(node, ctx) {
    while (ts.isParenthesizedExpression(node)) node = node.expression;
    if (ts.isCallExpression(node)) return true;
    if (ts.isTemplateExpression(node)) return /[(#]/.test(node.getText(ctx.sf));
    if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
      let root = node;
      while (ts.isPropertyAccessExpression(root) || ts.isElementAccessExpression(root)) root = root.expression;
      return ts.isIdentifier(root) && (root.text === "theme" || root.text === ctx.renameFrom);
    }
    if (ts.isIdentifier(node)) {
      const lit = constLiteral(node.text, ctx.sf);
      return Boolean(lit && lit.kind === "str" && !isPalettePath(lit.value) && !PALETTE_ROOTS.has(lit.value));
    }
    return false;
  }

  function mapValue(key, node, ctx) {
    while (ts.isParenthesizedExpression(node)) node = node.expression;
    const lit = literal(node);
    if (lit) return mapLiteral(key, lit, ctx);
    // プロパティ単位のコールバック（bgcolor: (t) => ...）は theme を受ける式に開く
    if (ts.isArrowFunction(node) && node.parameters.length <= 1 && !ts.isBlock(node.body)) {
      const param = node.parameters[0];
      if (!param || ts.isIdentifier(param.name)) {
        const saved = ctx.renameFrom;
        ctx.renameFrom = param ? param.name.text : ctx.renameFrom;
        const entries = mapValue(key, node.body, ctx);
        ctx.renameFrom = saved;
        ctx.usesTheme = true;
        return entries;
      }
    }
    const outKey = key === "bgcolor" ? "backgroundColor" : key;
    const targets = SPACING[key] || [outKey];
    const shown = node.getText(ctx.sf).replace(/\s+/g, " ").slice(0, 40);

    // 三項演算子は、両方の値をそれぞれ sx と同じ解釈で直してから組み直す
    // （そのまま移すと、'primary.main' や余白の数値が sx の解釈を受けずに出てしまう）
    if (ts.isConditionalExpression(node) && ctx.dyn && !ctx.noDyn && refersLocal(node.condition, ctx)) return dynamicTernary(key, node, ctx, shown);
    if (ts.isConditionalExpression(node)) {
      const whenTrue = mapValue(key, node.whenTrue, ctx);
      const whenFalse = mapValue(key, node.whenFalse, ctx);
      const plain = (entries) => entries.every((e) => typeof e[1] === "string" && e[0] !== "..." && !e[0].startsWith("@"));
      const sameKeys = whenTrue.length > 0 && whenTrue.length === whenFalse.length && whenTrue.every((e, i) => e[0] === whenFalse[i][0]);
      if (!plain(whenTrue) || !plain(whenFalse) || !sameKeys) {
        ctx.errors.push(`${key} の値（${shown}）は、条件ごとの値を同じ見た目のまま styled に移せません`);
        return [];
      }
      const mode = modeCondition(node.condition);
      const modeRoot = mode && referencedIdents(mode.modeSide)[0];
      if (mode && modeRoot && (modeRoot.text === "theme" || modeRoot.text === ctx.renameFrom)) {
        ctx.usesTheme = true;
        if (modeRoot.text !== ctx.renameFrom) ctx.outerTheme = true;
        const [light, dark] = mode.darkWhenTrue ? [whenFalse, whenTrue] : [whenTrue, whenFalse];
        return [...light, ["...", `theme.applyStyles('dark', { ${dark.map(([k, v]) => `${keyOut(k)}: ${v}`).join(", ")} })`]];
      }
      const cond = exprText(node.condition, ctx).replace(/\s+/g, " ");
      return whenTrue.map((e, i) => [e[0], `${cond} ? ${e[1]} : ${whenFalse[i][1]}`]);
    }

    if (ctx.dyn && !ctx.noDyn && refersLocal(node, ctx) && canBeCssVar(key, node, ctx)) {
      const name = addCssVar(ctx, key, node);
      return targets.map((t) => [t, quote(`var(${name})`)]);
    }
    const text = exprText(node, ctx);
    if (/\.palette\.mode\b/.test(text)) ctx.warnings.push(`${key}: palette.mode の分岐は theme.applyStyles('dark', { ... }) に直してください`);
    // 余白は、数値なら theme.spacing() を掛け、文字列ならそのまま通す。theme.spacing(式) がその両方を行う
    if (SPACING[key] || SPACING_FULL.has(key)) {
      if (isCssString(node)) return targets.map((t) => [t, text]);
      ctx.usesTheme = true;
      return targets.map((t) => [t, `theme.spacing(${text})`]);
    }
    if (PALETTE_KEYS.has(key) && !isCssColor(node, ctx)) {
      ctx.errors.push(`${key} の値（${shown}）がパレットの色名かどうかを決められないため、同じ見た目のまま styled に移せません`);
      return [];
    }
    if ((key === "borderRadius" || key === "typography") && !isCssString(node)) {
      ctx.errors.push(`${key} の値（${shown}）をテーマがどう解釈するかを決められないため、同じ見た目のまま styled に移せません`);
      return [];
    }
    if (SIZING.has(key) && !isCssString(node)) {
      // 0 より大きく 1 以下の数値は sx では割合になる。値が分かる定数だけを通す
      const constant = ts.isIdentifier(node) ? constLiteral(node.text, ctx.sf) : null;
      if (constant && constant.kind === "num" && constant.value > 0 && constant.value <= 1) return [[key, quote(`${fmtNum(constant.value * 100)}%`)]];
      if (!constant) ctx.warnings.push(`${key} の値が式（${shown}）のため、テーマの解釈を確認してください`);
    }
    return targets.map((t) => [t, text]);
  }

  function flatten({ base, media }) {
    const out = [...base];
    for (const bp of BPS) if (media[bp]) out.push([`[theme.breakpoints.up('${bp}')]`, { nested: media[bp] }]);
    return out;
  }

  // 足す定義の字下げの単位。analyzeの入口で、変換するファイルの字下げに合わせる（Prettierの無いプロジェクトでも書き方がそろうように）
  let INDENT = "  ";
  // ファイルで最初に字下げしている行の字下げを単位にする。コメントの「 * 」の行は数えない。見つからなければ2文字
  function detectIndent(source) {
    for (const line of source.split("\n")) {
      const m = line.match(/^(\t+| +)(\S)/);
      if (!m || m[2] === "*") continue;
      return m[1][0] === "\t" ? "\t" : " ".repeat(Math.min(m[1].length, 8));
    }
    return "  ";
  }

  // pxとprのように、展開すると同じになるキーを1つにまとめる。sxはオブジェクトに順に代入するので、
  // 位置は最初のまま値だけが後ろのものになる。同じ並びにすれば、描いたときのCSSも変わらない
  function mergeDuplicates(entries) {
    const at = new Map();
    const out = [];
    for (const e of entries) {
      const [k, v, c] = e;
      if (k === "..." || typeof v === "object" || !at.has(k)) {
        if (k !== "..." && typeof v !== "object") at.set(k, out.length);
        out.push(e);
        continue;
      }
      const i = at.get(k);
      const prev = out[i][2];
      // 前の行末のコメントは、まとめた行の上に移す（1行に2つ並べない）
      const lead = [...(prev?.lead ?? []), ...(prev?.trail ? [prev.trail] : []), ...(c?.lead ?? [])];
      const trail = c?.trail ?? "";
      out[i] = [k, v, lead.length || trail ? { lead, trail } : prev];
    }
    return out;
  }

  // 展開できないスプレッドをはさんで同じキーが2回出る組を探す。sxではスプレッドの中身しだいで勝つ値が変わり、
  // 1つにまとめると結果が変わることがある。まとめずに2つ書くと型の検査が通らない（TS1117）ので、変換しない
  function dupAcrossSpread(entries) {
    const seen = new Map();
    let spreads = 0;
    for (const [k, v] of entries) {
      if (k === "...") {
        spreads++;
        continue;
      }
      if (typeof v === "object") {
        const inner = dupAcrossSpread(v.nested);
        if (inner) return inner;
        continue;
      }
      if (seen.has(k) && seen.get(k) < spreads) return k;
      if (!seen.has(k)) seen.set(k, spreads);
    }
    return null;
  }
  const SPREAD_DUP_REASON = (k) => `${k}が、展開できないスプレッドの前と後の両方に出ます。スプレッドの中身しだいで勝つ値が変わるので、残しました`;

  function render(entries, indent) {
    const pad = INDENT.repeat(indent);
    return mergeDuplicates(entries)
      .map(([k, v, c]) => {
        const lead = c && c.lead.length ? c.lead.map((l) => `${pad}${l}`).join("\n") + "\n" : "";
        const trail = c && c.trail ? ` ${c.trail}` : "";
        if (k === "..." && typeof v === "object") return `${lead}${pad}...theme.applyStyles('${v.applyStyles}', {\n${render(v.nested, indent + 1)}\n${pad}}),${trail}`;
        if (k === "...") return `${lead}${pad}...${v},${trail}`;
        if (typeof v === "object") return `${lead}${pad}${keyOut(k)}: {\n${render(v.nested, indent + 1)}\n${pad}},${trail}`;
        return `${lead}${pad}${keyOut(k)}: ${v},${trail}`;
      })
      .join("\n");
  }

  // ---- 解析 ---------------------------------------------------------------

  function analyze(source, opts = {}) {
    INDENT = detectIndent(source);
    opts = { useVars: true, ...opts };
    const sf = parse(source);
    const allowed = topLevelNames(sf);
    const usedNames = new Set(allowed);
    const sites = [];

    const visit = (node) => {
      if (ts.isJsxAttribute(node) && node.name.getText(sf) === "sx") {
        const site = analyzeSite(node, sf, opts, allowed);
        if (site) sites.push(site);
      }
      if (ts.isIdentifier(node)) usedNames.add(node.text);
      ts.forEachChild(node, visit);
    };
    visit(sf);

    const mutable = new Set(sf.statements.filter((st) => ts.isVariableStatement(st) && !(st.declarationList.flags & ts.NodeFlags.Const))
      .flatMap((st) => st.declarationList.declarations.filter((d) => ts.isIdentifier(d.name)).map((d) => d.name.text)));
    assignNames(sites.filter(opts.nameOnly || (() => true)), new Set(usedNames), mutable);
    return { sites, parseErrors: sf.parseDiagnostics ? sf.parseDiagnostics.length : 0, usedNames: [...usedNames] };
  }

  // 式が、同じファイルの直下の const に入れたオブジェクトのリテラルを指していれば、それを返す（style、styles.card の形）
  // 初期値が、評価しても何も起きない形か。文字・数・真偽値・null、それだけで出来たオブジェクトと配列、
  // ほかの定数の参照とスプレッド、as const・satisfies・括弧。これ以外（呼び出し、n++、代入、getterのありうる.の参照など）は残す
  function pureInit(n) {
    while (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || (ts.isSatisfiesExpression && ts.isSatisfiesExpression(n))) n = n.expression;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isNumericLiteral(n) || ts.isIdentifier(n)) return true;
    const k = n.kind;
    if (k === ts.SyntaxKind.TrueKeyword || k === ts.SyntaxKind.FalseKeyword || k === ts.SyntaxKind.NullKeyword) return true;
    if (ts.isPrefixUnaryExpression(n)) return (n.operator === ts.SyntaxKind.MinusToken || n.operator === ts.SyntaxKind.PlusToken) && ts.isNumericLiteral(n.operand);
    if (ts.isArrayLiteralExpression(n)) return n.elements.every((e) => (ts.isSpreadElement(e) ? ts.isIdentifier(e.expression) : pureInit(e)));
    if (ts.isObjectLiteralExpression(n)) {
      return n.properties.every((p) => {
        if (ts.isSpreadAssignment(p)) return ts.isIdentifier(p.expression);
        if (ts.isShorthandPropertyAssignment(p)) return true;
        if (!ts.isPropertyAssignment(p) || ts.isComputedPropertyName(p.name)) return false;
        return pureInit(p.initializer);
      });
    }
    return false;
  }
  // <テーマ>.applyStyles('<モード>', { ... })の形なら、中身を変換した{ applyStyles: モード, nested: 中身 }を返す。
  // 中身が入れ子・画面の幅ごとの値・スプレッドを含むときは移さない（null）
  function applyStylesSpread(expr, ctx) {
    if (!ts.isCallExpression(expr) || !ts.isPropertyAccessExpression(expr.expression) || expr.expression.name.text !== "applyStyles") return null;
    if (exprText(expr.expression.expression, ctx) !== "theme") return null;
    const [mode, obj] = expr.arguments;
    if (expr.arguments.length !== 2 || !ts.isStringLiteralLike(mode) || !ts.isObjectLiteralExpression(obj)) return null;
    const inner = convObject(obj, ctx);
    if (Object.keys(inner.media).length || inner.base.some(([k, v]) => k === "..." || typeof v === "object")) return null;
    ctx.usesTheme = true;
    // 中身は外側と同じrenderで書き出す（同じキーのまとめと、コメントを残すため）
    return { applyStyles: mode.text, nested: inner.base };
  }

  // 評価すると状態を変える式（++、--、代入、delete、await、yield）を含むか
  function changesState(n) {
    if ((ts.isPostfixUnaryExpression(n) || ts.isPrefixUnaryExpression(n)) && (n.operator === ts.SyntaxKind.PlusPlusToken || n.operator === ts.SyntaxKind.MinusMinusToken)) return true;
    if (ts.isBinaryExpression(n) && n.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && n.operatorToken.kind <= ts.SyntaxKind.LastAssignment) return true;
    if (ts.isDeleteExpression(n) || ts.isAwaitExpression(n) || ts.isYieldExpression(n)) return true;
    return !!ts.forEachChild(n, changesState);
  }
  const rootOf = (n) => (ts.isPropertyAccessExpression(n) ? rootOf(n.expression) : n);

  function constObject(expr, sf) {
    const unwrap = (n) => {
      while (n && (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || (ts.isSatisfiesExpression && ts.isSatisfiesExpression(n)))) n = n.expression;
      return n && ts.isObjectLiteralExpression(n) ? n : null;
    };
    if (ts.isIdentifier(expr)) {
      if (declaredLocally(expr, expr.text)) return null;
      for (const st of sf.statements) {
        if (!ts.isVariableStatement(st) || !(st.declarationList.flags & ts.NodeFlags.Const)) continue;
        const d = st.declarationList.declarations.find((x) => ts.isIdentifier(x.name) && x.name.text === expr.text);
        if (d) return unwrap(d.initializer);
      }
      return null;
    }
    if (ts.isPropertyAccessExpression(expr)) {
      const owner = constObject(expr.expression, sf);
      const member = owner && owner.properties.find((x) => ts.isPropertyAssignment(x) && propKey(x, sf) === expr.name.text);
      // 同じ名前を後ろで書き直している、スプレッドで上書きしているなどの形は読まない
      if (!member || owner.properties.some((x) => x !== member && (!ts.isPropertyAssignment(x) || propKey(x, sf) === expr.name.text))) return null;
      return unwrap(member.initializer);
    }
    return null;
  }

  // 要素が、ファイルを読み込んだ時点で作られるか（関数の中に無い。直下の配列の map などの中も含む）
  function runsAtLoad(node) {
    const EAGER = new Set(["map", "flatMap", "forEach", "filter", "reduce", "find", "some", "every"]);
    for (let p = node.parent; p && !ts.isSourceFile(p); p = p.parent) {
      if (ts.isPropertyDeclaration(p) && !(ts.getCombinedModifierFlags(p) & ts.ModifierFlags.Static)) return false;
      if (!ts.isFunctionLike(p)) continue;
      // その場で呼ばれる関数（配列のメソッドに渡した関数、すぐ呼ぶ関数）は、外側と同じ時点で動く
      let outer = p.parent;
      while (outer && ts.isParenthesizedExpression(outer)) outer = outer.parent;
      const call = outer && ts.isCallExpression(outer) ? outer : null;
      const iife = call && call.arguments.indexOf(p) < 0;
      const eager = call && call.arguments[0] === p && ts.isPropertyAccessExpression(call.expression) && EAGER.has(call.expression.name.text);
      if (!iife && !eager) return false;
    }
    return true;
  }

  // 要素を含む、ファイルの直下の文の始まり（前に付いたコメントを含む）
  function hostStatementStart(node, sf) {
    let st = node;
    while (st.parent && !ts.isSourceFile(st.parent)) st = st.parent;
    const comments = ts.getLeadingCommentRanges(sf.text, st.getFullStart()) || [];
    return comments.length ? comments[0].pos : st.getStart(sf);
  }

  // node を囲む関数やブロックの中で、name が変数・引数・関数として宣言されているか（ファイルの直下の宣言は含めない）
  function declaredLocally(node, name) {
    const binds = (n) => {
      if (!n) return false;
      if (ts.isIdentifier(n)) return n.text === name;
      if (ts.isObjectBindingPattern(n) || ts.isArrayBindingPattern(n)) return n.elements.some((e) => ts.isBindingElement(e) && binds(e.name));
      return false;
    };
    const declares = (list) => ts.isVariableDeclarationList(list) && list.declarations.some((d) => binds(d.name));
    // varは、ブロックの中に書いても関数の全体で有効になる（中の関数は別の範囲なので見ない）
    const hoisted = (n) => {
      if (ts.isFunctionLike(n) || ts.isClassLike(n)) return false;
      if (ts.isVariableDeclarationList(n) && !(n.flags & ts.NodeFlags.BlockScoped) && declares(n)) return true;
      return !!ts.forEachChild(n, hoisted);
    };
    for (let scope = node.parent; scope && !ts.isSourceFile(scope); scope = scope.parent) {
      if (ts.isFunctionLike(scope) && scope.parameters.some((p) => binds(p.name))) return true;
      if (ts.isFunctionLike(scope) && scope.body && hoisted(scope.body)) return true;
      if ((ts.isFunctionExpression(scope) || ts.isClassExpression(scope)) && scope.name && scope.name.text === name) return true;
      if (ts.isBlock(scope) || ts.isCaseClause(scope) || ts.isDefaultClause(scope)) {
        for (const st of scope.statements) {
          if (ts.isVariableStatement(st) && declares(st.declarationList)) return true;
          if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st) || ts.isEnumDeclaration(st)) && st.name && st.name.text === name) return true;
        }
      }
      if ((ts.isForStatement(scope) || ts.isForOfStatement(scope) || ts.isForInStatement(scope)) && scope.initializer && declares(scope.initializer)) return true;
      if (ts.isCatchClause(scope) && scope.variableDeclaration && binds(scope.variableDeclaration.name)) return true;
    }
    return false;
  }

  // themeという名前が、sxの関数の引数か、useTheme()の戻り値を指すか。宣言が見つからないときは、これまでどおりテーマとして扱う
  function isMuiTheme(id, sx) {
    const isHook = (d) => {
      const init = d && d.initializer;
      return Boolean(init && ts.isIdentifier(d.name) && ts.isCallExpression(init) && ts.isIdentifier(init.expression) && init.expression.text === "useTheme");
    };
    const inScope = (scope) => {
      const list = (scope.statements || []).filter(ts.isVariableStatement).flatMap((st) => [...st.declarationList.declarations]);
      return list.find((d) => ts.isIdentifier(d.name) && d.name.text === "theme");
    };
    for (let scope = id.parent; scope; scope = scope.parent) {
      if (ts.isSourceFile(scope)) return !topLevelBinding(scope, "theme") && !importNames(scope).has("theme");
      // sxの中の関数の引数は、MUIがテーマを渡すもの
      if (scope.pos >= sx.pos && scope.end <= sx.end) {
        if (ts.isFunctionLike(scope) && scope.parameters[0] && ts.isIdentifier(scope.parameters[0].name) && scope.parameters[0].name.text === "theme") return true;
        continue;
      }
      const d = inScope(scope);
      if (d) return isHook(d);
      // 引数やforの変数など、この範囲で宣言しているもの（外側の範囲だけの宣言なら、次の周で見る）
      if (declaredLocally({ parent: scope }, "theme") && !declaredLocally(scope, "theme")) return false;
    }
    return true;
  }

  // ファイルの先頭の指示（'use client' など）の並びに 'use client' があるか
  function isClientModule(sf) {
    for (const st of sf.statements) {
      if (!ts.isExpressionStatement(st) || !ts.isStringLiteral(st.expression)) return false;
      if (st.expression.text === "use client") return true;
    }
    return false;
  }

  // 要素の名前がどこから来たか。styled(部品)は指定をclassNameで渡すので、classNameを受け取ると言える部品だけを移す。
  // 返す値: null（@muiの部品、同じファイルのstyled、どこから来たか分からない名前）か、MUI以外の部品の出どころを表す文字
  const SAME_FILE = "このファイル";
  const bindsPattern = (st, name) => {
    const binds = (n) => (ts.isIdentifier(n) ? n.text === name : n.elements.some((e) => ts.isBindingElement(e) && binds(e.name)));
    return st.declarationList.declarations.some((d) => !ts.isIdentifier(d.name) && binds(d.name));
  };
  function foreignOrigin(sf, name) {
    const muiStyled = muiStyledNames(sf, [...MATERIAL_STYLED, ...OTHER_STYLED]);
    const isStyledCall = (e) => {
      while (e && (ts.isAsExpression(e) || ts.isParenthesizedExpression(e) || ts.isSatisfiesExpression?.(e) || ts.isNonNullExpression(e))) e = e.expression;
      while (e && (ts.isCallExpression(e) || ts.isTaggedTemplateExpression(e))) e = ts.isCallExpression(e) ? e.expression : e.tag;
      if (e && ts.isPropertyAccessExpression(e)) e = e.expression;
      return !!e && ts.isIdentifier(e) && (e.text === "styled" || muiStyled.includes(e.text));
    };
    for (const st of sf.statements) {
      if (ts.isImportDeclaration(st) && st.importClause) {
        const c = st.importClause;
        const names = [];
        if (c.name) names.push(c.name.text);
        if (c.namedBindings) {
          if (ts.isNamespaceImport(c.namedBindings)) names.push(c.namedBindings.name.text);
          else c.namedBindings.elements.forEach((e) => names.push(e.name.text));
        }
        if (names.includes(name)) return /^@mui\//.test(st.moduleSpecifier.text) ? null : `'${st.moduleSpecifier.text}'`;
      } else if (ts.isVariableStatement(st)) {
        const d = st.declarationList.declarations.find((x) => ts.isIdentifier(x.name) && x.name.text === name);
        if (d) return d.initializer && isStyledCall(d.initializer) ? null : SAME_FILE;
        // 分割代入（const { Box } = ui）は、何を指すか分からない
        if (bindsPattern(st, name)) return SAME_FILE;
      } else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && st.name && st.name.text === name) {
        return SAME_FILE;
      }
    }
    return null;
  }

  const REF_REASON = "refを渡しています。styledにした要素はrefの型が元の部品と違い、型の検査が通らなくなることがあるので残しました（React 18の型ではRefObject<T | null>を受け取らないなど）";

  function analyzeSite(attr, sf, opts, allowed) {
    const opening = attr.parent.parent; // JsxOpeningElement | JsxSelfClosingElement
    if (!opening || !opening.tagName) return null;
    const tag = opening.tagName.getText(sf);
    const line = sf.getLineAndCharacterOfPosition(attr.getStart(sf)).line + 1;
    const element = ts.isJsxOpeningElement(opening) ? opening.parent : opening;
    const endLine = sf.getLineAndCharacterOfPosition(element.getEnd()).line + 1;
    const site = {
      id: attr.getStart(sf),
      line, endLine, tag,
      component: componentName(attr),
      loopDepth: loopDepth(attr),
      keyCount: 0,
      status: "ok",
      reasons: [],
      warnings: [],
      target: null,
      body: null,
      usesTheme: false,
      snippet: element.getText(sf).split("\n").slice(0, 14).join("\n"),
      sxText: attr.getText(sf),
    };

    site.attrRange = { start: attr.getFullStart(), end: attr.getEnd() };
    // sxを外して属性が1つも残らないときに詰める、最後の属性から閉じの記号（> か />）までの空白
    {
      const attrs = opening.attributes;
      const selfClosing = ts.isJsxSelfClosingElement(opening);
      const close = opening.getEnd() - (selfClosing ? 2 : 1);
      if (/^\s+$/.test(sf.text.slice(attrs.getEnd(), close)) || attrs.getEnd() === close) {
        site.closeGap = { start: attrs.getEnd(), end: close, text: selfClosing ? " " : "", count: attrs.properties.length };
      }
    }
    site.tagRanges = [{ start: opening.tagName.getStart(sf), end: opening.tagName.getEnd() }];
    if (ts.isJsxOpeningElement(opening)) {
      const closing = opening.parent.closingElement;
      site.tagRanges.push({ start: closing.tagName.getStart(sf), end: closing.tagName.getEnd() });
    }
    site.openingRange = { start: opening.getStart(sf), end: opening.getEnd() };

    // サーバーコンポーネントでは styled() を呼べない（sx は MUI の部品の中で処理されるので動く）。
    // opts.serverComponents のときは、'use client' の無いファイルを styled に移さない
    if (opts.serverComponents && !isClientModule(sf)) {
      site.status = "skip";
      site.reasons.push("'use client' の無いファイルはサーバーコンポーネントになり得るので、styled を呼べません。クライアントの部品なら、ファイルの先頭に 'use client' を書いてから変換してください");
      return site;
    }

    if (/^[a-z]/.test(tag) && !tag.includes(".")) {
      site.htmlElement = true;
      site.status = "skip";
      site.reasons.push(`<${tag}> は HTML 要素なので sx が効いていません。削除するか MUI の要素に直してください`);
      return site;
    }
    const origin = (opts.styledTargets ?? []).includes(tag) ? null : foreignOrigin(sf, tag.split(".")[0]);
    if (origin) {
      site.foreign = true;
      site.status = "skip";
      site.reasons.push(`<${tag}>はMUI以外の部品です（${origin}で定義）。styledは指定をclassNameで渡すので、classNameを受け取らない部品では指定が届かなくなります。受け取る部品なら、設定のstyledTargetsに名前を書くと移します`);
      return site;
    }
    // styled()で作った要素のrefの型は元の部品と違い、React 18の型ではRefObject<T | null>を受け取らないことがある。
    // raw[]などはほかの要素と同じに集めてから残す（直書きの検知が使う）
    const hasRef = opts.typescript !== false && opening.attributes.properties.some((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "ref");
    const init = attr.initializer;
    if (!init || !ts.isJsxExpression(init) || !init.expression) {
      site.status = "skip";
      site.reasons.push("sx の値を読み取れません");
      return site;
    }
    let expr = init.expression;
    while (ts.isParenthesizedExpression(expr)) expr = expr.expression;

    let obj = null;
    let renameFrom = null;
    // 配列の sx と三項演算子の sx を、地のオブジェクトと条件つきのオブジェクトに分けたもの（opts.dynamicProps のときだけ）
    const parts = opts.dynamicProps && (ts.isArrayLiteralExpression(expr) || ts.isConditionalExpression(expr)) ? conditionalParts(ts.isArrayLiteralExpression(expr) ? expr.elements : [expr]) : null;
    if (parts) obj = null;
    else if (ts.isObjectLiteralExpression(expr)) obj = expr;
    else if (ts.isArrowFunction(expr)) {
      const param = expr.parameters[0];
      let body = expr.body;
      while (body && ts.isParenthesizedExpression(body)) body = body.expression;
      if (param && !ts.isIdentifier(param.name)) {
        site.reasons.push("引数を分割代入している関数（({ palette }) => ...）は自動では変換しません");
      } else if (!body || !ts.isObjectLiteralExpression(body)) {
        site.reasons.push("本体がブロックの関数は自動では変換しません");
      } else {
        obj = body;
        renameFrom = param ? param.name.text : null;
      }
    } else if (ts.isArrayLiteralExpression(expr)) {
      site.reasons.push("配列の sx（条件で足し合わせる書き方）は、props と variants を使う形に直す必要があります");
    } else if (ts.isConditionalExpression(expr)) {
      site.reasons.push("三項演算子で切り替える sx は、props と variants を使う形に直す必要があります");
    } else if (ts.isIdentifier(expr) || ts.isPropertyAccessExpression(expr)) {
      site.reasons.push(`外で定義したスタイル（${expr.getText(sf)}）を参照しています。定義元を直接直してください`);
    } else {
      site.reasons.push("この書き方の sx は自動では変換しません");
    }
    if (!obj && !parts) {
      site.status = "skip";
      return site;
    }

    const attrs = opening.attributes.properties;
    const ctx = makeCtx(sf, opts, allowed, renameFrom);
    if (ctx.dyn) for (const a of attrs) if (ts.isJsxAttribute(a)) ctx.dyn.attrNames.add(a.name.getText(sf));
    // 名前がthemeでも、ループの変数や自作の値ならMUIのテーマではない。styledに移すと別の値を指すので、移さない
    if (referencedIdents(expr).some((i) => i.text === "theme" && !isMuiTheme(i, expr))) ctx.errors.push("変数 theme を参照しています（props で受け取る形に直す必要があります）");
    const bases = parts ? parts.bases : [obj];
    site.keyCount = bases.reduce((n, o) => n + o.properties.length, 0);
    const converted = { base: [], media: {} };
    for (const o of bases) {
      // 配列の前のオブジェクトで variants に移した指定を、後ろのオブジェクトが書き換えるなら、移すと勝ち負けが変わる
      const movedEarlier = ctx.dyn ? ctx.dyn.moved.filter((m) => m.path === "").map((m) => m.key) : [];
      const c = convObject(o, ctx);
      const later = [...c.base, ...Object.values(c.media).flat()].find((e) => movedEarlier.some((k) => overlaps(k, e[0])));
      if (later) ctx.errors.push(`${movedEarlier.find((k) => overlaps(k, later[0]))} の後ろに、同じ指定を書き換える ${later[0]} があるため、variants に移すと見た目が変わります`);
      converted.base.push(...c.base);
      for (const [bp, entries] of Object.entries(c.media)) (converted.media[bp] = converted.media[bp] || []).push(...entries);
    }
    if (bases.length > 1) {
      converted.base = lastWins(converted.base);
      for (const bp of Object.keys(converted.media)) converted.media[bp] = lastWins(converted.media[bp]);
    }
    for (const c of parts ? parts.conds : []) {
      // 条件つきのオブジェクトの中身は variants に書くので、その中でさらに変わる値は扱わない
      ctx.noDyn = true;
      const whenTrue = c.whenTrue ? flatten(convObject(c.whenTrue, ctx)) : [];
      const whenFalse = c.whenFalse ? flatten(convObject(c.whenFalse, ctx)) : [];
      ctx.noDyn = false;
      site.keyCount += (c.whenTrue ? c.whenTrue.properties.length : 0) + (c.whenFalse ? c.whenFalse.properties.length : 0);
      const prop = dynamicProp(c.cond, ctx);
      if (whenTrue.length) addVariant(ctx, prop.name, !prop.negated, whenTrue, []);
      if (whenFalse.length) addVariant(ctx, prop.name, prop.negated, whenFalse, []);
    }
    site.usesTheme = ctx.usesTheme;
    site.outerTheme = Boolean(ctx.outerTheme);
    site.raw = ctx.raw;
    site.localRefs = [...ctx.localRefs];
    site.inlined = [...ctx.inlined];
    const split = dupAcrossSpread(flatten(converted));
    if (split) ctx.errors.push(SPREAD_DUP_REASON(split));
    site.body = render(flatten(converted), 1);
    if (ctx.dyn && (ctx.dyn.props.length || ctx.dyn.vars.length)) {
      const d = ctx.dyn;
      if (d.vars.length && d.attrNames.has("style")) ctx.errors.push("style の指定が既にあるため、CSS 変数を自動では足せません");
      site.dynamic = { props: d.props, vars: d.vars };
      site.typed = opts.typescript !== false;
      site.attrLead = sf.text.slice(attr.getFullStart(), attr.getStart(sf));
      if (d.variants.length) site.body = [site.body, renderVariants(d.variants)].filter((t) => t.trim()).join("\n");
      if (d.props.length) ctx.warnings.push(`条件で変わる値を props（${d.props.map((p) => p.name).join(", ")}）と variants に移しました。props の名前を確かめてください`);
      if (d.vars.length) ctx.warnings.push(`変わる値を CSS 変数（${d.vars.map((v) => v.label).join(", ")}）に移しました`);
    }

    // 対象の決定（Box は component の指定で素の要素にする）
    // Boxという名前でも、ほかの部品の別名や、どこから来たか分からないものは、元の部品のまま包む
    if (tag === "Box" && isMuiComponent(opening, sf, tag, "Box", ["@mui/material", "@mui/system", "@mui/joy"])) {
      const comp = attrs.find((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "component");
      const sysProps = attrs.filter((a) => ts.isJsxAttribute(a) && BOX_SYSTEM_PROPS.has(a.name.getText(sf)));
      if (sysProps.length) {
        site.target = "Box";
        site.warnings.push(`Box に ${sysProps.map((a) => a.name.getText(sf)).join(", ")} の指定があるため styled(Box) にしました。これらも styled に移すと軽くなります`);
      } else if (comp && comp.initializer && ts.isStringLiteral(comp.initializer)) {
        site.target = quote(comp.initializer.text);
        site.dropComponentAttr = { start: comp.getFullStart(), end: comp.getEnd() };
      } else if (comp) {
        site.target = "Box";
        site.warnings.push("component に要素以外が指定されているため styled(Box) にしました");
      } else {
        site.target = "'div'";
      }
    } else {
      site.target = tag;
      // styled の定義はファイルの直下に置く。部品の中で作った変数（const Icon = on ? A : B など）を要素に使っていると、
      // 定義からその変数を参照できず、読み込みの時点で止まる
      const root = tag.split(".")[0];
      if (declaredLocally(opening, root)) ctx.errors.push(`<${tag}> は関数の中で作った変数なので、ファイルの直下に置く styled の定義から参照できません`);
      // ファイルの中で定義した部品は、その定義より後ろに置かないと参照できない
      else if (allowed.has(root) && !ctx.imports.has(root) && !site.localRefs.includes(root)) site.localRefs.push(root);
    }
    // styled(Typography) などは component の型を引き継がない。MUI の案内どおり、元の部品の型を付ける
    // https://mui.com/material-ui/guides/typescript/#complications-with-the-component-prop
    const keepsComponent = site.target === tag && attrs.some((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "component");
    // 型を付け直すと、足した props の型が消える。両方が要る要素は自動では変換しない
    if (keepsComponent && opts.typescript !== false && site.dynamic && site.dynamic.props.length) ctx.errors.push("component の指定がある要素には、props を自動では足せません");
    else if (keepsComponent && opts.typescript !== false) site.castTo = tag;
    // 型の引数を持つ部品（Autocomplete<Value> など）は、styled() に通すと引数が unknown に固定される。
    // 元の部品の型を付け直して、options から値の型を推論できる形を保つ
    const generic = site.target === tag && opts.typescript !== false && GENERIC_MUI.has(tag) && /^@mui\/material(\/|$)/.test(importSource(sf, tag) || "");
    if (generic && site.dynamic && site.dynamic.props.length) ctx.errors.push(`<${tag}> は型の引数を持つ部品なので、props を自動では足せません`);
    else if (generic) site.castTo = tag;
    // ファイルを読み込んだ時点で作られる要素は、定義がその文より前に要る
    if (runsAtLoad(attr)) site.hostStart = hostStatementStart(attr, sf);
    site.nameHints = nameHints(attr, opening, element, sf);

    if (hasRef) ctx.errors.push(REF_REASON);
    site.errors = ctx.errors;
    site.replaced = ctx.replaced;
    site.warnings.push(...ctx.warnings);
    if (ctx.errors.length) {
      site.warnings = [];
      site.status = "skip";
      site.reasons.push(...[...new Set(ctx.errors)]);
    } else if (site.warnings.length) {
      site.status = "warn";
    }
    return site;
  }

  function definitionText(site, name, styledName = "styled") {
    // 足した props は、元の部品や HTML に渡さない。shouldForwardProp を自分で書くと既定の判定が使われなくなるので、
    // 既定で渡さない sx と as も一緒に外す
    const props = site.dynamic ? site.dynamic.props.map((p) => p.name) : [];
    const options = props.length ? `, { shouldForwardProp: (prop) => ${[...props, "sx", "as"].map((p) => `prop !== '${p}'`).join(" && ")} }` : "";
    const generic = props.length && site.typed ? `<{ ${props.map((p) => `${p}: boolean`).join("; ")} }>` : "";
    const head = `const ${name} = ${styledName}(${site.target}${options})${generic}`;
    const tail = site.castTo ? ` as typeof ${site.castTo};` : ";";
    const body = site.body.split(NAME_MARK).join(name);
    if (!body.trim()) return `${head}({})${tail}`;
    return site.usesTheme ? `${head}(({ theme }) => ({\n${body}\n}))${tail}` : `${head}({\n${body}\n})${tail}`;
  }

  // ---- 変換の適用 ----------------------------------------------------------
  // selections: [{ site, name }]（機械的な変換）
  // aiEdits: [{ site, name, definition, opening }]（AI の提案。開始タグを丸ごと置き換える）
  function apply(source, selections, opts = {}, aiEdits = []) {
    opts = { placement: "bottom", ...opts };
    const edits = [];
    // { name, text, at }。at は、定義をその位置の前に置く必要があるときの位置（ファイルの読み込みの時点で使われる要素）
    const defs = [];
    const sameDefs = new Map();
    const overlapsAi = (s) => aiEdits.some((e) => e.site !== s && s.id > e.site.openingRange.start && s.id < e.site.openingRange.end);
    const skipped = selections.filter((s) => overlapsAi(s.site)).map((s) => s.site);
    const styled = styledBinding(parse(source));
    const defText = (site, name) => definitionText(site, name, styled.name);
    const all = [
      ...selections.filter((s) => !overlapsAi(s.site)).map((s) => ({ ...s, ai: false })),
      ...aiEdits.map((s) => ({ ...s, ai: true })),
    ].sort((a, b) => a.site.id - b.site.id);

    for (const sel of all) {
      const { site, name } = sel;
      if (sel.ai) {
        edits.push({ start: site.openingRange.start, end: site.openingRange.end, text: sel.opening });
        if (site.tagRanges[1]) edits.push({ ...site.tagRanges[1], text: name });
        defs.push({ name, text: renameStyled(sel.definition.trim(), styled.name), at: null });
      } else {
        // opts.dedupe: 中身がまったく同じ定義は1つにまとめ、最初の名前を使い回す
        const body = defText(site, "");
        const use = opts.dedupe && sameDefs.has(body) ? sameDefs.get(body) : name;
        for (const r of site.tagRanges) edits.push({ ...r, text: use });
        edits.push({ ...site.attrRange, text: site.dynamic ? dynamicAttrs(site, use).map((a) => site.attrLead + a).join("") : "" });
        if (site.dropComponentAttr) edits.push({ ...site.dropComponentAttr, text: "" });
        // 外した属性で開きタグが空になったら、名前の直後に閉じの記号を詰める（行だけの > を残さない）
        const removed = 1 + (site.dropComponentAttr ? 1 : 0);
        if (site.closeGap && !site.dynamic && removed === site.closeGap.count && site.closeGap.end > site.closeGap.start) edits.push({ start: site.closeGap.start, end: site.closeGap.end, text: site.closeGap.text });
        // 中身が同じ定義は、解析の時点で同じ名前になっている。定義は1つだけ書く（名前だけ同じで中身が違うなら、両方書いて重なりを型の検査で見せる）
        if (use === name && !defs.some((d) => d.name === name && d.text === defText(site, name))) defs.push({ name, text: defText(site, name), at: null });
        if (!sameDefs.has(body)) sameDefs.set(body, name);
        if (site.hostStart != null) {
          const def = defs.find((d) => d.name === use && d.text === defText(site, use));
          def.at = def.at == null ? site.hostStart : Math.min(def.at, site.hostStart);
        }
      }
    }
    if (!defs.length) return { code: source, changed: false, skipped };

    const localRefs = [...new Set(all.flatMap((s) => (s.ai ? [] : s.site.localRefs || [])))];
    let placement = opts.placement;
    let notice = null;
    if (placement === "afterImports" && (localRefs.length || aiEdits.length)) {
      placement = "bottom";
      notice = localRefs.length
        ? `ファイル内の定数（${localRefs.join(", ")}）を参照しているため、定義はファイル末尾に置きました`
        : "AI の提案を含むため、定義はファイル末尾に置きました";
    }
    // 末尾に置くと、ファイルの読み込みの時点で使われる要素（const icon = <Paper sx={…} /> など）が定義より先に動いて止まる。
    // その定義だけは、使う文の直前に置く（参照する定数は、元の sx と同じく、その文より前で定義されている）
    // （import の直後に置く指定で import があるときは、どの定義も使う文より前に入るので、動かさない）
    const allOnTop = placement === "afterImports" && parse(source).statements.some(ts.isImportDeclaration);
    const early = allOnTop ? [] : defs.filter((d) => d.at != null);
    for (const d of early) edits.push({ start: d.at, end: d.at, text: `${d.text}\n\n` });

    edits.sort((a, b) => b.start - a.start);
    let code = source;
    for (const e of edits) code = code.slice(0, e.start) + e.text + code.slice(e.end);

    // import の調整
    let sf = parse(code);
    const block = defs.filter((d) => !early.includes(d)).map((d) => d.text).join("\n\n");
    const hasStyled = styled.imported;
    const styledSpec = styled.name === "styled" ? "styled" : `styled as ${styled.name}`;
    // 同じ場所からのimportが既にあれば、行を足さずにその波かっこへ足す（2行になるとimport/no-duplicatesに当たる）
    const stylesImport = hasStyled ? null : sf.statements.find((s) =>
      ts.isImportDeclaration(s) && s.moduleSpecifier.text === "@mui/material/styles" && s.importClause && !s.importClause.isTypeOnly &&
      s.importClause.namedBindings && ts.isNamedImports(s.importClause.namedBindings) && s.importClause.namedBindings.elements.length > 0);
    if (stylesImport) {
      const end = stylesImport.importClause.namedBindings.elements.at(-1).getEnd();
      code = `${code.slice(0, end)}, ${styledSpec}${code.slice(end)}`;
      sf = parse(code);
    }
    const lastImport = [...sf.statements].filter(ts.isImportDeclaration).pop();
    const importLine = hasStyled || stylesImport ? "" : `import { ${styledSpec} } from '@mui/material/styles';\n`;
    if (placement === "afterImports" && lastImport) {
      const pos = lastImport.getEnd();
      code = code.slice(0, pos) + "\n" + importLine + "\n" + block + "\n" + code.slice(pos);
    } else {
      if (lastImport) {
        const pos = lastImport.getEnd();
        code = code.slice(0, pos) + (importLine ? "\n" + importLine.trimEnd() : "") + code.slice(pos);
      } else code = importLine + code;
      if (block) code = code.replace(/\s*$/, "") + "\n\n" + block + "\n";
    }

    // sx の中でだけ使っていた `const theme = useTheme()` は、変換のあと使われなくなるので外す
    // （残すと、noUnusedLocals の型の誤りになる）
    const droppedHooks = new Set();
    if (all.some((s) => !s.ai && s.site.outerTheme)) {
      sf = parse(code);
      const drops = [];
      const findUnused = (n) => {
        if (ts.isVariableStatement(n) && n.declarationList.declarations.length === 1) {
          const d = n.declarationList.declarations[0];
          const init = d.initializer;
          if (ts.isIdentifier(d.name) && d.name.text === "theme" && init && ts.isCallExpression(init) && ts.isIdentifier(init.expression) && init.expression.text === "useTheme" && init.arguments.length === 0) {
            let fn = n.parent;
            while (fn && !ts.isFunctionLike(fn)) fn = fn.parent;
            if (fn && referencedIdents(fn).filter((i) => i.text === "theme").length === 1) drops.push(n);
          }
        }
        ts.forEachChild(n, findUnused);
      };
      findUnused(sf);
      for (const n of drops.sort((a, b) => b.getStart(sf) - a.getStart(sf))) {
        const lineStart = code.lastIndexOf("\n", n.getStart(sf) - 1) + 1;
        const onlyIndent = /^[ \t]*$/.test(code.slice(lineStart, n.getStart(sf)));
        const start = onlyIndent ? lineStart : n.getStart(sf);
        const end = n.getEnd() + (onlyIndent ? (/^[ \t]*\r?\n/.exec(code.slice(n.getEnd()))?.[0].length ?? 0) : 0);
        code = code.slice(0, start) + code.slice(end);
        droppedHooks.add("useTheme");
      }
    }

    // 使われなくなった import（Box など）を外す
    sf = parse(code);
    const counts = {};
    const visit = (n) => {
      if (ts.isIdentifier(n)) counts[n.text] = (counts[n.text] || 0) + 1;
      ts.forEachChild(n, visit);
    };
    visit(sf);
    const removals = [];
    const isUnusedTag = (name) => (all.some((s) => s.site.tag === name) || droppedHooks.has(name)) && counts[name] === 1;
    for (const st of sf.statements) {
      if (ts.isImportDeclaration(st) && st.importClause && st.importClause.name && !st.importClause.namedBindings && isUnusedTag(st.importClause.name.text)) {
        removals.push({ start: st.getFullStart(), end: st.getEnd(), text: "" });
        continue;
      }
      if (!ts.isImportDeclaration(st) || !st.importClause || !st.importClause.namedBindings || !ts.isNamedImports(st.importClause.namedBindings)) continue;
      const els = st.importClause.namedBindings.elements;
      const unused = els.filter((e) => isUnusedTag(e.name.text));
      if (!unused.length) continue;
      const keep = els.filter((e) => !unused.includes(e));
      if (!keep.length && !st.importClause.name) {
        removals.push({ start: st.getFullStart(), end: st.getEnd(), text: "" });
      } else {
        const nb = st.importClause.namedBindings;
        removals.push({ start: nb.getStart(sf), end: nb.getEnd(), text: `{ ${keep.map((e) => e.getText(sf)).join(", ")} }` });
      }
    }
    // スプレッドの中身を書き写した定数と、それを消したことで使われなくなった定数を消す。数えるのは本当の参照だけ
    // （プロパティ名・JSXの属性名・.の右側・宣言の名前は数えない。省略記法の{ px }は数える）。
    // exportしているもの、初期値が副作用の無い形でないもの（pureInit）は残す
    const isRef = (n) => {
      const p = n.parent;
      if (!p) return true;
      if ((ts.isPropertyAssignment(p) || ts.isPropertyAccessExpression(p) || ts.isJsxAttribute(p) || ts.isMethodDeclaration(p) || ts.isPropertySignature(p)) && p.name === n) return false;
      if ((ts.isVariableDeclaration(p) || ts.isFunctionDeclaration(p) || ts.isParameter(p) || ts.isBindingElement(p) || ts.isImportSpecifier(p) || ts.isImportClause(p)) && p.name === n) return false;
      if (ts.isQualifiedName(p) && p.right === n) return false;
      return true;
    };
    const refs = {};
    const countRefs = (n) => {
      if (ts.isIdentifier(n) && isRef(n)) refs[n.text] = (refs[n.text] || 0) + 1;
      ts.forEachChild(n, countRefs);
    };
    countRefs(sf);
    const candidates = new Set(all.flatMap((s) => s.site.inlined || []));
    const constDecl = new Map();
    for (const st of sf.statements) {
      if (!ts.isVariableStatement(st) || !(st.declarationList.flags & ts.NodeFlags.Const)) continue;
      if (st.modifiers && st.modifiers.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
      const decls = st.declarationList.declarations;
      if (decls.length !== 1 || !ts.isIdentifier(decls[0].name) || !decls[0].initializer) continue;
      constDecl.set(decls[0].name.text, st);
    }
    const removedConsts = new Set();
    for (let again = true; again; ) {
      again = false;
      for (const name of [...candidates]) {
        const st = constDecl.get(name);
        if (!st || removedConsts.has(st) || refs[name] || !pureInit(st.declarationList.declarations[0].initializer)) continue;
        removedConsts.add(st);
        again = true;
        // 消した定数の中で参照していた名前は、参照が1つ減り、消す候補になる
        const uncount = (n) => {
          if (ts.isIdentifier(n) && isRef(n)) {
            refs[n.text]--;
            candidates.add(n.text);
          }
          ts.forEachChild(n, uncount);
        };
        uncount(st.declarationList.declarations[0].initializer);
        removals.push(constRange(st, code));
      }
    }
    // 先頭の import を丸ごと外すと改行だけが残るので、その改行も外す
    for (const e of removals) {
      if (e.start === 0 && e.text === "") e.end += /^\r?\n/.exec(code.slice(e.end))?.[0].length ?? 0;
    }
    removals.sort((a, b) => b.start - a.start);
    for (const e of removals) code = code.slice(0, e.start) + e.text + code.slice(e.end);

    const after = parse(code);
    return { code, changed: true, notice, skipped, syntaxErrors: after.parseDiagnostics ? after.parseDiagnostics.length : 0 };
  }

  // 定数を消す範囲。すぐ上に空行なしで続くコメントだけを一緒に消し、空行をはさんだ上のコメント（区切りやファイルの説明）は残す
  function constRange(st, code) {
    const sf = st.getSourceFile();
    let start = st.getStart(sf);
    const comments = ts.getLeadingCommentRanges(code, st.getFullStart()) || [];
    for (let i = comments.length - 1; i >= 0; i--) {
      const gap = code.slice(comments[i].end, start);
      if (!/^[ \t]*\r?\n[ \t]*$/.test(gap)) break;
      // 前の行の末尾に書いたコメントは、前の文のものなので残す
      const lineStart = code.lastIndexOf("\n", comments[i].pos - 1) + 1;
      if (code.slice(lineStart, comments[i].pos).trim()) break;
      start = comments[i].pos;
    }
    while (start > 0 && code[start - 1] !== "\n") start--;
    let end = st.getEnd();
    end += /^[ \t]*\r?\n/.exec(code.slice(end))?.[0].length ?? 0;
    // 上と下が両方空行なら、空行を1つにする
    if (/\n\r?\n$/.test(code.slice(0, start)) && /^\r?\n/.test(code.slice(end))) end += /^\r?\n/.exec(code.slice(end))[0].length;
    return { start, end, text: "" };
  }

  // ---- sx のまま値を直す ----------------------------------------------------

  // `t.palette.mode === 'dark' ? A : B` を { dark, light } に分ける。A と B がリテラルでなければ null
  function modeBranches(node) {
    while (ts.isParenthesizedExpression(node)) node = node.expression;
    if (!ts.isConditionalExpression(node)) return null;
    let cond = node.condition;
    while (ts.isParenthesizedExpression(cond)) cond = cond.expression;
    if (!ts.isBinaryExpression(cond)) return null;
    const op = cond.operatorToken.kind;
    const eq = op === ts.SyntaxKind.EqualsEqualsEqualsToken || op === ts.SyntaxKind.EqualsEqualsToken;
    const ne = op === ts.SyntaxKind.ExclamationEqualsEqualsToken || op === ts.SyntaxKind.ExclamationEqualsToken;
    if (!eq && !ne) return null;
    const isMode = (n) => ts.isPropertyAccessExpression(n) && /\.palette\.mode$/.test(n.getText());
    const [modeSide, litSide] = isMode(cond.left) ? [cond.left, cond.right] : [cond.right, cond.left];
    if (!isMode(modeSide) || !ts.isStringLiteralLike(litSide) || !["dark", "light"].includes(litSide.text)) return null;
    const whenTrue = literal(node.whenTrue);
    const whenFalse = literal(node.whenFalse);
    if (!whenTrue || !whenFalse) return null;
    const darkWhenTrue = (litSide.text === "dark") === eq;
    return {
      dark: darkWhenTrue ? whenTrue : whenFalse,
      light: darkWhenTrue ? whenFalse : whenTrue,
      darkNode: darkWhenTrue ? node.whenTrue : node.whenFalse,
      lightNode: darkWhenTrue ? node.whenFalse : node.whenTrue,
    };
  }

  // 1つの直書きの値を sx の書き方のまま直した文字列にする。直さないものは元のテキスト
  function sxValueText(key, lit, node, sf, tokens) {
    const text = lit.kind === "str" ? sxTokenText(key, lit.value, tokens) : null;
    if (text !== null) return { text, changed: true };
    return { text: node.getText(sf), changed: false };
  }

  // 繰り返し描画されない sx は sx のまま残し、テーマの仕組みに沿わない書き方だけを直す。
  // 1か所の sx の直しを 1つの op にまとめる。op.edits は元のソースの位置で表す
  function refine(source, opts = {}) {
    opts = { useVars: true, ...opts };
    const sf = parse(source);
    const ops = [];
    const visit = (node) => {
      if (ts.isJsxAttribute(node) && node.name.getText(sf) === "sx" && loopDepth(node) === 0) {
        const op = refineSite(node, sf, opts.tokens);
        if (op) ops.push(op);
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
    return { ops };
  }

  // オブジェクトからi番めの指定を外す書き換え。まわりのコメントは残し、区切りのカンマは残る指定の間に1つだけになるようにする
  function removeProp(props, i, sf) {
    const text = sf.text;
    const prop = props[i];
    const start = prop.getStart(sf);
    const end = prop.getEnd();
    const last = i === props.length - 1;
    // 指定の後ろのカンマ。前後のコメントは飛ばす
    let comma = -1;
    if (!last || props.hasTrailingComma) {
      comma = end;
      for (;;) {
        comma += /^\s*/.exec(text.slice(comma))[0].length;
        const c = /^(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/)/.exec(text.slice(comma));
        if (!c) break;
        comma += c[0].length;
      }
    }
    const hasComment = (from, to) => /\S/.test(text.slice(from, to).replace(",", ""));
    if (!last && !hasComment(end, props[i + 1].getStart(sf))) return [{ start, end: props[i + 1].getStart(sf), text: "" }];
    if (last && i > 0 && !hasComment(props[i - 1].getEnd(), start)) return [{ start: props[i - 1].getEnd(), end, text: "" }];
    // コメントがあるときは、指定とカンマだけを外す。行に何も残らなければ、その行も詰める
    const edits = [];
    if (comma >= 0 && !hasComment(end, comma)) edits.push({ start, end: comma + 1, text: "" });
    else {
      edits.push({ start, end, text: "" });
      if (comma >= 0) edits.push({ start: comma, end: comma + 1, text: "" });
    }
    const lead = /\r?\n[ \t]*$/.exec(text.slice(0, start));
    if (lead && /^[ \t]*\r?\n/.test(text.slice(edits[0].end))) edits[0].start -= lead[0].length;
    return edits;
  }

  // 指定が無くなったsxを外すとき、中に残ったコメントを属性の位置へ出す文字列。コメントが無ければ空。
  // 指定が残っているときは null
  function leftoverComments(objText) {
    const inner = objText.slice(1, -1);
    const comments = [];
    const rest = inner.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (c) => { comments.push(c.trimEnd()); return ""; });
    if (rest.trim()) return null;
    return comments.map((c) => (c.startsWith("//") ? ` ${c}\n` : ` ${c}`)).join("");
  }

  function refineSite(attr, sf, tokens) {
    const opening = attr.parent.parent;
    if (!opening || !opening.tagName) return null;
    const tag = opening.tagName.getText(sf);
    const init = attr.initializer;
    if (!init || !ts.isJsxExpression(init) || !init.expression) return null;
    let obj = init.expression;
    while (ts.isParenthesizedExpression(obj)) obj = obj.expression;
    if (!ts.isObjectLiteralExpression(obj)) return null;

    const attrs = opening.attributes.properties.filter(ts.isJsxAttribute);
    const hasAttr = (name) => attrs.some((a) => a.name.getText(sf) === name);
    const objStart = obj.getStart(sf);
    const local = [];
    const changes = [];
    const notes = [];
    const darkEntries = [];
    let insertAttrs = "";
    const props = obj.properties;

    props.forEach((prop, i) => {
      if (!ts.isPropertyAssignment(prop)) return;
      const key = propKey(prop, sf);
      const value = prop.initializer;
      const lit = literal(value);

      // typography の上書きは Typography の variant に移す。元の要素（body1 の <p>）は component で保つ
      if (key === "typography" && lit && lit.kind === "str" && tag === "Typography" && !hasAttr("variant") && isMuiComponent(opening, sf, tag, "Typography", ["@mui/material"])) {
        local.push(...removeProp(props, i, sf));
        insertAttrs += ` variant=${JSON.stringify(lit.value)}` + (hasAttr("component") ? "" : ' component="p"');
        changes.push(`typography: '${lit.value}' → variant="${lit.value}"`);
        return;
      }

      // palette.mode の三項演算子は、明るい側を値にし、暗い側を theme.applyStyles('dark') に分ける
      if (ts.isArrowFunction(value) && !ts.isBlock(value.body)) {
        const branches = modeBranches(value.body);
        if (branches) {
          const light = sxValueText(key, branches.light, branches.lightNode, sf, tokens);
          const dark = sxValueText(key, branches.dark, branches.darkNode, sf, tokens);
          local.push({ start: value.getStart(sf), end: value.getEnd(), text: light.text });
          darkEntries.push(`${keyOut(key)}: ${dark.text}`);
          changes.push(`${key}: palette.mode の分岐 → theme.applyStyles('dark')`);
          for (const b of [branches.light, branches.dark]) {
            if (b.kind === "str" && RAW_COLOR.test(b.value) && sxTokenText(key, b.value, tokens) === null) notes.push(`${key}: '${b.value}' は直書きの色です（どのトークンに当てるかは人が決める）`);
          }
          return;
        }
      }

      if (lit) {
        const v = sxValueText(key, lit, value, sf, tokens);
        if (v.changed) {
          local.push({ start: value.getStart(sf), end: value.getEnd(), text: v.text });
          changes.push(`${key}: '${lit.value}' → ${v.text}`);
        } else if (lit.kind === "str" && RAW_COLOR.test(lit.value)) {
          notes.push(`${key}: '${lit.value}' は直書きの色です（どのトークンに当てるかは人が決める）`);
        }
      }
    });

    if (!changes.length) return notes.length ? { line: lineOf(sf, attr), tag, changes, notes, edits: [] } : null;

    // オブジェクトの中の直しを当て、必要なら配列の sx にする
    let objText = obj.getText(sf);
    for (const e of local.sort((a, b) => b.start - a.start)) {
      objText = objText.slice(0, e.start - objStart) + e.text + objText.slice(e.end - objStart);
    }
    // 元から空のsxは、ここでは触らない（changesが無い）。外して空になったときだけ取り除く
    const comments = leftoverComments(objText);
    const empty = comments === "";
    const edits = [];
    if (darkEntries.length) {
      const dark = `(theme) => theme.applyStyles('dark', { ${darkEntries.join(", ")} })`;
      edits.push({ start: obj.getStart(sf), end: obj.getEnd(), text: empty ? `[${dark}]` : `[${objText}, ${dark}]` });
    } else if (comments !== null) {
      // 属性の前に書いたコメントは残す
      const bare = /^\s*$/.test(sf.text.slice(attr.getFullStart(), attr.getStart(sf)));
      edits.push({ start: bare ? attr.getFullStart() : attr.getStart(sf), end: attr.getEnd(), text: comments });
    } else {
      edits.push({ start: obj.getStart(sf), end: obj.getEnd(), text: objText });
    }
    if (insertAttrs) edits.push({ start: opening.tagName.getEnd(), end: opening.tagName.getEnd(), text: insertAttrs });
    return { line: lineOf(sf, attr), tag, changes, notes, edits };
  }

  function applyEdits(source, edits) {
    let code = source;
    for (const e of [...edits].sort((a, b) => b.start - a.start)) code = code.slice(0, e.start) + e.text + code.slice(e.end);
    return code;
  }

  // 既定の移行。繰り返し描画される sx だけを styled にし、それ以外は sx のまま値を直す。
  // opts.scope = "all" で、すべての sx を styled にする（以前の動き）。
  // take を指定すると、行の順に並べた手順の先頭から take 個だけを当てる（途中の状態を見るため）
  function migrate(source, opts = {}, take = Infinity) {
    opts = { useVars: true, placement: "bottom", scope: "loop", ...opts };
    const all = opts.scope === "all";
    const isTarget = (s) => s.status !== "skip" && (all || s.loopDepth > 0);
    const refineOps = all ? [] : refine(source, opts).ops.filter((o) => o.edits.length);
    const first = analyze(source, { ...opts, nameOnly: isTarget });
    const targets = first.sites.filter(isTarget);
    const steps = [
      ...refineOps.map((op) => ({ kind: "refine", line: op.line, tag: op.tag, changes: op.changes, notes: op.notes, op })),
      ...targets.map((site, index) => ({ kind: "styled", line: site.line, tag: site.tag, name: site.defaultName, loopDepth: site.loopDepth, warnings: site.warnings, changes: site.replaced || [], index })),
    ].sort((a, b) => a.line - b.line);
    const chosen = steps.slice(0, take);

    const refined = applyEdits(source, chosen.filter((c) => c.kind === "refine").flatMap((c) => c.op.edits));
    // refine はループの外の sx だけを書き換えるので、解析し直しても styled の対象は同じ順に並ぶ
    const second = analyze(refined, { ...opts, nameOnly: isTarget });
    const again = second.sites.filter(isTarget);
    const picked = new Set(chosen.filter((c) => c.kind === "styled").map((c) => c.index));
    const selections = again.filter((_, i) => picked.has(i)).map((site) => ({ site, name: site.defaultName }));
    const result = selections.length ? apply(refined, selections, opts) : { code: refined, changed: refined !== source };

    const skipped = first.sites.filter((s) => s.status === "skip" && (all || s.loopDepth > 0));
    const notes = (all ? [] : refine(source, opts).ops).flatMap((o) => o.notes.map((n) => `${o.line}行目 <${o.tag}>: ${n}`));
    return {
      code: result.code,
      changed: result.code !== source,
      steps: steps.map(({ op, ...rest }) => rest),
      skipped,
      notes,
      notice: result.notice,
      // styledを作らずにsxの値だけを直したときも、最後の出力を読み直して数える
      syntaxErrors: checkSyntax(result.code).length,
    };
  }

  // 行単位の差分。共通の先頭と末尾を除いた中央だけを LCS で比べる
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

  function isValidName(name, taken) {
    return /^[A-Z][A-Za-z0-9]*$/.test(name) && !taken.has(name);
  }

  function checkSyntax(code) {
    const sf = parse(code);
    return sf.parseDiagnostics ? sf.parseDiagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n")) : [];
  }

  return { analyze, apply, refine, applyEdits, migrate, definitionText, isValidName, checkSyntax, lineDiff, sxTokenText };
});

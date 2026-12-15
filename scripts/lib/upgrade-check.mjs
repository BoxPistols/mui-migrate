// MUIをv9へ上げるときに書き換えが要る箇所を、種類ごとに数える（コードは書き換えない）。
// 根拠: https://mui.com/material-ui/migration/upgrade-to-v9/（2026-12-12に読んだもの）
// 数え方の限り: JSXの要素の名前を@mui/*からのimportで引き直して数える。MUIの部品を包んだ自作の部品に渡したpropsは数えない。
// テーマとCSSのキーは文字列で探す目安で、MUIの部品以外の同じ名前にも当たることがある
import fs from "node:fs";
import path from "node:path";

// @mui/system 9.6.0のunstable_defaultSxConfigのキー（System propsとして受け付けていた名前）
const SYSTEM_PROPS = new Set("border borderTop borderRight borderBottom borderLeft borderColor borderTopColor borderRightColor borderBottomColor borderLeftColor outline outlineColor borderRadius color bgcolor backgroundColor p pt pr pb pl px py padding paddingTop paddingRight paddingBottom paddingLeft paddingX paddingY paddingInline paddingInlineStart paddingInlineEnd paddingBlock paddingBlockStart paddingBlockEnd m mt mr mb ml mx my margin marginTop marginRight marginBottom marginLeft marginX marginY marginInline marginInlineStart marginInlineEnd marginBlock marginBlockStart marginBlockEnd displayPrint display overflow textOverflow visibility whiteSpace flexBasis flexDirection flexWrap justifyContent alignItems alignContent order flex flexGrow flexShrink alignSelf justifyItems justifySelf gap rowGap columnGap gridColumn gridRow gridAutoFlow gridAutoColumns gridAutoRows gridTemplateColumns gridTemplateRows gridTemplateAreas gridArea position zIndex top right bottom left boxShadow width maxWidth minWidth height maxHeight minHeight boxSizing font fontFamily fontSize fontStyle fontWeight letterSpacing textTransform lineHeight textAlign typography".split(" "));
const SYSTEM_PROP_COMPONENTS = new Set(["Box", "Stack", "Grid", "Typography", "Link", "DialogContentText", "TimelineContent", "TimelineOppositeContent"]);
// 部品が自分のpropとして持つ名前は、System propsに数えない
// v9のTypographyがcolorとして受け付ける値（inheritは色を付けないが、見た目は変わらない）。テーマに足した色の名前はここに無いので、数に入る
const TYPOGRAPHY_COLORS = new Set(["primary", "secondary", "success", "error", "info", "warning", "textPrimary", "textSecondary", "textDisabled", "inherit"]);
const OWN_PROPS = { Grid: new Set(["direction", "wrap"]), Stack: new Set(["direction"]) };

// 部品ごとに、v9で消えたprops（移行ガイドの「Removed props」）
export const REMOVED_PROPS = {
  Accordion: ["TransitionComponent", "TransitionProps"],
  Alert: ["components", "componentsProps"],
  Avatar: ["imgProps"],
  AvatarGroup: ["componentsProps"],
  Autocomplete: ["ChipProps", "componentsProps", "ListboxComponent", "ListboxProps", "PaperComponent", "PopperComponent", "renderTags"],
  Backdrop: ["components", "componentsProps", "TransitionComponent"],
  Badge: ["components", "componentsProps"],
  CardHeader: ["titleTypographyProps", "subheaderTypographyProps"],
  Checkbox: ["inputProps", "inputRef"], Radio: ["inputProps", "inputRef"], Switch: ["inputProps", "inputRef"],
  Dialog: ["BackdropComponent", "BackdropProps", "PaperProps", "TransitionComponent", "TransitionProps", "disableEscapeKeyDown"],
  Drawer: ["BackdropComponent", "BackdropProps", "PaperProps", "SlideProps", "TransitionComponent"],
  SwipeableDrawer: ["BackdropComponent", "BackdropProps", "SwipeAreaProps"],
  Popover: ["BackdropComponent", "BackdropProps", "PaperProps", "TransitionComponent", "TransitionProps"],
  Modal: ["BackdropComponent", "BackdropProps", "components", "componentsProps", "disableEscapeKeyDown"],
  Menu: ["MenuListProps", "PaperProps", "TransitionProps"],
  Snackbar: ["ClickAwayListenerProps", "ContentProps", "TransitionComponent", "TransitionProps"],
  Tooltip: ["components", "componentsProps", "PopperComponent", "PopperProps", "TransitionComponent", "TransitionProps"],
  TextField: ["InputProps", "inputProps", "SelectProps", "InputLabelProps", "FormHelperTextProps"],
  FormControlLabel: ["componentsProps"],
  FilledInput: ["components", "componentsProps"], Input: ["components", "componentsProps"], InputBase: ["components", "componentsProps"], OutlinedInput: ["components", "componentsProps"],
  Popper: ["components", "componentsProps"], Slider: ["components", "componentsProps"],
  ListItem: ["components", "componentsProps", "ContainerComponent", "ContainerProps"],
  ListItemText: ["primaryTypographyProps", "secondaryTypographyProps"],
  MobileStepper: ["LinearProgressProps"],
  PaginationItem: ["components"],
  Rating: ["IconContainerComponent"],
  StepContent: ["TransitionComponent", "TransitionProps"],
  StepLabel: ["componentsProps", "StepIconComponent", "StepIconProps"],
  SpeedDial: ["TransitionComponent", "TransitionProps"],
  SpeedDialAction: ["FabProps", "tooltipTitle", "tooltipPlacement", "tooltipOpen", "TooltipClasses"],
  TablePagination: ["backIconButtonProps", "nextIconButtonProps", "SelectProps"],
  Tabs: ["ScrollButtonComponent", "TabIndicatorProps", "TabScrollButtonProps"],
  Divider: ["light"],
  Typography: ["paragraph"],
};
// 消えたアイコン（…Outline）。…OutlineOutlinedなどへ置き換える
const REMOVED_ICONS = new Set(["AddCircleOutline", "ChatBubbleOutline", "CheckCircleOutline", "DeleteOutline", "DoneOutline", "ErrorOutline", "HelpOutline", "MailOutline", "PauseCircleOutline", "PersonOutline", "PieChartOutline", "PlayCircleOutline", "RemoveCircleOutline", "StarOutline", "WorkOutline", "DriveFileMoveOutline", "InfoOutline", "LabelImportantOutline", "LightbulbOutline", "LockOutline", "WorkspacesOutline", "ModeEditOutline", "PeopleOutline"]);
// テーマやCSSに書かれた、消えたクラス名とstyleOverridesのキー（文字列として探す）
const REMOVED_THEME_KEYS = ["MuiTouchRipple", "MuiGridLegacy", "paperScrollPaper", "paperScrollBody", "standardSuccess", "standardInfo", "standardWarning", "standardError", "outlinedSuccess", "outlinedInfo", "outlinedWarning", "outlinedError", "filledSuccess", "filledInfo", "filledWarning", "filledError", "textPrimary", "textSecondary", "containedPrimary", "containedSecondary", "outlinedPrimary", "outlinedSecondary", "containedSizeSmall", "containedSizeLarge", "outlinedSizeSmall", "outlinedSizeLarge", "textSizeSmall", "textSizeLarge", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "groupedHorizontal", "groupedVertical", "clickableColorPrimary", "clickableColorSecondary", "deletableColorPrimary", "deletableColorSecondary", "avatarSmall", "iconSmall", "labelSmall", "deleteIconSmall", "circleDeterminate", "circleIndeterminate", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "inputSizeSmall", "inputMultiline", "inputAdornedStart", "inputAdornedEnd", "inputHiddenLabel", "bar1Buffer", "bar1Determinate", "bar1Indeterminate", "bar2Buffer", "bar2Indeterminate", "barColorPrimary", "barColorSecondary", "dashedColorPrimary", "dashedColorSecondary", "iconFilled", "iconOutlined", "iconStandard", "thumbColorPrimary", "thumbColorSecondary", "thumbSizeSmall", "lineHorizontal", "lineVertical", "iconDirectionDesc", "iconDirectionAsc", "iconWrapper", "flexContainer", "flexContainerVertical", "withChildrenVertical", "contentGutters"];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".") || e.name === "dist" || e.name === "build" || e.name === "coverage") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    // CSSは、消えたクラス名を文字で探すためだけに読む
    else if (/\.(tsx|jsx|ts|js|mjs|css|scss)$/.test(e.name) && !/\.d\.ts$/.test(e.name)) out.push(p);
  }
  return out;
}

// importした名前を、元の部品の名前へ引き直す（import { Box as MuiBox }など）
function muiImports(ts, sf, add) {
  const map = new Map();
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st)) continue;
    const from = st.moduleSpecifier.text;
    if (!/^@mui\//.test(from)) continue;
    if (/^@mui\/material\/(?:GridLegacy|Unstable_Grid|Grid2)/.test(from)) add("GridLegacy・Grid2のimport", sf.fileName);
    const clause = st.importClause;
    if (!clause) continue;
    const sub = from.split("/")[2];
    if (clause.name && sub) map.set(clause.name.text, from.startsWith("@mui/icons-material") ? `icon:${sub}` : sub);
    const nb = clause.namedBindings;
    // import * as Mui from '@mui/material'は、<Mui.Box>のMuiを覚えておき、要素の名前を引くときに外す
    if (nb && ts.isNamespaceImport(nb) && !from.startsWith("@mui/icons-material")) map.set(`${nb.name.text}.*`, sub ?? "*");
    if (nb && ts.isNamedImports(nb)) for (const el of nb.elements) {
      const orig = (el.propertyName ?? el.name).text;
      if (orig === "GridLegacy" || orig === "Grid2") add("GridLegacy・Grid2のimport", sf.fileName);
      map.set(el.name.text, from.startsWith("@mui/icons-material") ? `icon:${orig}` : orig);
    }
  }
  return map;
}

// 属性の値の文字。direction="x"とdirection={"x"}は"x"、式で決まらないものはundefined、値の無いものはnull
function staticText(ts, init) {
  if (!init) return null;
  if (ts.isStringLiteral(init)) return init.text;
  const e = ts.isJsxExpression(init) ? init.expression : null;
  if (e && (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e))) return e.text;
  return undefined;
}

export function countUpgrade(ts, root) {
  const counts = {};
  const files = {};
  const add = (key, file, n = 1) => { counts[key] = (counts[key] ?? 0) + n; (files[key] ??= new Set()).add(file); };
  let fileCount = 0, muiFileCount = 0;
  for (const file of walk(root)) {
    const src = fs.readFileSync(file, "utf8");
    fileCount++;
    const rel = path.relative(root, file);
    // テーマやCSSの中の、消えたクラス名とキー（MUIを使っていない文字列にも当たり得るので、目安）
    for (const k of REMOVED_THEME_KEYS) {
      const re = new RegExp(`(Mui[A-Za-z]+-${k}\\b|\\b${k}\\s*:)`, "g");
      const m = src.match(re);
      if (m) add(`消えたクラス名・styleOverridesのキー（${k}）`, rel, m.length);
    }
    if (!/@mui\//.test(src) || /\.s?css$/.test(file)) continue;
    muiFileCount++;
    const kind = /\.(tsx|jsx)$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, /\.(ts|tsx)$/.test(file) ? kind : ts.ScriptKind.JSX);
    sf.fileName = rel;
    const names = muiImports(ts, sf, add);
    for (const [, orig] of names) if (orig.startsWith("icon:") && REMOVED_ICONS.has(orig.slice(5))) add("消えたアイコン（…Outline）", rel);

    const visit = (node) => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag = node.tagName.getText(sf);
        const [ns, member] = tag.split(".");
        // <Mui.Box>（import * as Mui from '@mui/material'）と<Box>（default・named import）
        const nsOf = member && names.get(`${ns}.*`);
        const comp = nsOf ? (nsOf === "*" ? member : nsOf) : names.get(tag);
        if (comp && !comp.startsWith("icon:")) {
          add(`要素の数（${comp}）`, rel);
          for (const attr of node.attributes.properties) {
            if (!ts.isJsxAttribute(attr)) continue;
            const name = attr.name.getText(sf);
            if (name === "sx") add(`sxの数（${comp}）`, rel);
            if (SYSTEM_PROP_COMPONENTS.has(comp) && SYSTEM_PROPS.has(name) && !OWN_PROPS[comp]?.has(name)) {
              // Typographyのcolorは、パレットの名前とtextPrimary・textSecondary・textDisabledだけを色にする（それ以外は色が付かない）。
              // Linkのcolorは、それ以外の値もsxとして当てるので、v9でもそのまま動く（Link.js 9.6.0）
              const v = staticText(ts, attr.initializer);
              if (name === "color" && comp === "Typography" && v === undefined) add("値が式で決まらないcolor（Typography。色の名前なら残り、それ以外はSystem props）", rel);
              else {
                const keeps = name === "color" && (comp === "Link" || (comp === "Typography" && TYPOGRAPHY_COLORS.has(v)));
                if (!keeps) add(`System props（${comp}）`, rel);
              }
            }
            if (REMOVED_PROPS[comp]?.includes(name)) add(`消えたprops（${comp}.${name}）`, rel);
            if (comp === "Grid" && ["item", "xs", "sm", "md", "lg", "xl"].includes(name)) add("GridLegacyの書き方（item・xs〜xl）", rel);
            if (comp === "Grid" && name === "direction") {
              const v = staticText(ts, attr.initializer);
              if (v === undefined) add("値が式で決まらないGridのdirection（columnとcolumn-reverseなら書き換える）", rel);
              else if (v === "column" || v === "column-reverse") add("Gridのdirection（columnは消えた）", rel);
            }
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
  let muiVersion = null;
  try {
    // srcのような下のフォルダを渡されても読めるように、近いpackage.jsonを上へ探す
    let dir = path.resolve(root);
    while (!fs.existsSync(path.join(dir, "package.json")) && path.dirname(dir) !== dir) dir = path.dirname(dir);
    const pkg = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    muiVersion = pkg.dependencies?.["@mui/material"] ?? pkg.devDependencies?.["@mui/material"] ?? null;
  } catch {
    // package.jsonが無いフォルダでも数える
  }
  const rows = Object.keys(counts).sort().map((kind) => ({ kind, count: counts[kind], files: [...files[kind]].sort() }));
  return { muiVersion, fileCount, muiFileCount, rows };
}

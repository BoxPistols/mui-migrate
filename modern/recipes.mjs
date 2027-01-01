// MUIの既定の見た目（マテリアルデザイン2）を、情報の多い業務画面に合う形へ寄せるテーマの設定。
// 1つの不満に1つのレシピを当て、どれもテーマだけで効く（画面のコードは書き換えない）。
// CLI（mui-migrate modernize）、検査の画面、変換ページが同じものを使う。
// 値の根拠は zenn/theme/chapters/reset-*.md（本の「MUIリセット」の章）。公式の仕組み（focusVisible、enhanceDensity、defaultProps）を先に使い、
// 公式に無い部分だけ styleOverrides で補う

// 浮いた影の代わりに、1pxの輪郭とごく薄い落ち影を重ねる。輪郭は灰色の半透明で、明るい面でも暗い面でも見える。
// 段階は25個（MUIの決まり）。0は影なし、数字が大きいほど落ち影が遠く薄く広がる
export function softShadows() {
  const level = (i) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ["none", ...Array.from({ length: 24 }, (_, i) => level(i + 1))];
}

const SMALL = { defaultProps: { size: "small" } };
const DENSE = { defaultProps: { dense: true } };
// smallの入力欄とボタンは、部品ごとに高さが違う（40px、30.75px、38.75px、34px）。横に並べたときにそろうよう、どれも32pxにする
const small = (styleOverrides) => ({ ...SMALL, styleOverrides });

// MUI XのDatePickerなどの欄は、TextFieldとは別の部品（MuiPickers…）で描かれるので、上の設定が届かない。
// @mui/x-date-pickers（v8以降の欄）を使うプロジェクトにだけ、同じ見た目にする設定を足す
const pickersLabel = {
  MuiPickersTextField: { defaultProps: { hiddenLabel: true } },
  MuiPickersOutlinedInput: { styleOverrides: { notchedOutline: { top: 0, "& legend": { display: "none" } } } },
  MuiPickersInput: { styleOverrides: { root: { "label + &, .MuiInputLabel-root + &": { marginTop: 0 } } } },
  // 空の欄に出る書式（YYYY/MM/DDなど）は、ラベルと重ならないよう隠されている。ラベルは枠の外にあるので出す
  MuiPickersInputBase: { styleOverrides: { sectionsContainer: { variants: [{ props: { isFieldFocused: false, isFieldValueEmpty: true }, style: { opacity: 0.5 } }] } } },
};
// 文字の1行は23px。上下の余白を足して、ほかの欄と同じ高さにする
const pickersCompact = (height) => {
  const padding = (height - 23) / 2;
  const sectionsContainer = (when) => ({ variants: [{ props: { inputSize: "small", ...when }, style: { paddingTop: padding, paddingBottom: padding } }] });
  return {
    MuiPickersTextField: SMALL,
    MuiPickersOutlinedInput: { styleOverrides: { sectionsContainer: sectionsContainer() } },
    MuiPickersFilledInput: { styleOverrides: { sectionsContainer: sectionsContainer({ hiddenLabel: true }) } },
  };
};

export const RECIPES = [
  {
    // このリセットで最初に入れるもの。CLIは、--recipesに書かれていなくても必ず入れる
    id: "label",
    title: "入力欄のラベルを枠の外の上に置き、動かさない",
    complaint: "入力欄のラベルがプレースホルダーを兼ねて枠の中から浮き上がり、空の欄と値の入った欄で見た目が変わる",
    titleEn: "Field labels sit above the field and never move",
    complaintEn: "The label doubles as a placeholder and floats out of the field, so empty and filled fields look different",
    // ラベルの位置はshrinkに関係なく同じにする。画面のコードにshrink={false}やnotchedが書いてあっても、動かず、枠に切れ目もできない。
    // TextFieldのslotPropsでshrinkを渡すと、TextFieldが枠に切れ目を作り直すので、ここではInputLabelの既定値として渡す
    // 検査の画面と本の見本は、引数を渡さずに呼ぶ
    build: ({ datePickers } = {}) => ({
      components: {
        ...(datePickers ? pickersLabel : {}),
        MuiInputLabel: {
          defaultProps: { shrink: true, disableAnimation: true },
          styleOverrides: {
            root: ({ theme }) => ({ position: "relative", transform: "none", maxWidth: "100%", marginBottom: 4, pointerEvents: "auto", fontSize: theme.typography.pxToRem(14), lineHeight: 1.5 }),
          },
        },
        MuiOutlinedInput: {
          defaultProps: { notched: false },
          // 切れ目を作るlegendを消し、legendの高さの半分だけ上にずらしてある枠を元の位置に戻す
          styleOverrides: { notchedOutline: { top: 0, "& legend": { display: "none" } } },
        },
        // filledとstandardは、枠の中や上にラベルのぶんの余白を取っているので、それを無くす
        MuiFilledInput: { defaultProps: { hiddenLabel: true } },
        MuiInput: { styleOverrides: { root: { "label + &, .MuiInputLabel-root + &": { marginTop: 0 } } } },
        MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
      },
    }),
  },
  {
    id: "flat",
    title: "影を輪郭に替える",
    complaint: "PaperやCardの影が重く、画面が古く見える",
    titleEn: "Shadows become outlines",
    complaintEn: "Shadows on Paper and Card are heavy and make screens look dated",
    build: () => ({
      shadows: softShadows(),
      components: {
        // ダークで面を明るく重ねる仕組みを止める。背景色を上書きしても色が合わない原因になる
        MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
        MuiCard: { defaultProps: { variant: "outlined" } },
        MuiButton: { defaultProps: { disableElevation: true } },
        MuiButtonGroup: { defaultProps: { disableElevation: true } },
        MuiAppBar: {
          defaultProps: { elevation: 0 },
          styleOverrides: { root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }) },
        },
      },
    }),
  },
  {
    id: "ripple",
    title: "リップルを止め、フォーカスの輪郭を出す",
    complaint: "押すたびに広がる波紋が目立ち、操作が遅く感じる",
    titleEn: "Ripples are turned off and a focus outline is shown",
    complaintEn: "The ripple on every press stands out and makes actions feel slow",
    // リップルはキーボードのフォーカスの表示も兼ねている。止めるときは、代わりの輪郭を必ず出す
    build: ({ focusRing }) => ({
      ...(focusRing === "theme" ? { focusVisible: true } : {}),
      components: {
        MuiButtonBase: {
          defaultProps: { disableRipple: true },
          ...(focusRing === "css"
            ? { styleOverrides: { root: ({ theme }) => ({ "&.Mui-focusVisible": { outline: `2px solid ${(theme.vars || theme).palette.primary.main}`, outlineOffset: 2 } }) } }
            : {}),
        },
      },
    }),
  },
  {
    id: "compact",
    title: "大きさを1段階小さくする",
    complaint: "ボタンも入力欄も表も大きく、1画面に入る情報が少ない",
    titleEn: "Controls are one size smaller",
    complaintEn: "Buttons, fields and tables are large, so less fits on one screen",
    // density が "enhance" のときは、ここではなくテーマ全体を unstable_enhanceDensity で包む（toSource が書く）
    build: ({ density, touchTarget, datePickers }) =>
      density !== "props"
        ? datePickers
          ? { components: pickersCompact(touchTarget) }
          : {}
        : {
            components: {
              ...(datePickers ? pickersCompact(32) : {}),
              MuiButton: small({ sizeSmall: { minHeight: 32 } }),
              MuiButtonGroup: SMALL,
              MuiIconButton: small({ sizeSmall: { padding: 4 } }),
              MuiFab: SMALL,
              MuiTextField: SMALL,
              MuiFormControl: SMALL,
              MuiAutocomplete: small({ root: { "& .MuiOutlinedInput-root.MuiInputBase-sizeSmall": { paddingTop: 2, paddingBottom: 2 } } }),
              // 1行の欄は文字の側、複数行の欄は枠の側に余白がある。filledは、ラベルのぶんの余白が無いときだけ詰める
              MuiOutlinedInput: {
                styleOverrides: {
                  root: ({ ownerState }) => (ownerState.multiline && ownerState.size === "small" ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
                  input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === "small" ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
                },
              },
              MuiFilledInput: {
                styleOverrides: {
                  root: ({ ownerState }) => (ownerState.multiline && ownerState.hiddenLabel && ownerState.size === "small" ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
                  input: ({ ownerState }) => (!ownerState.multiline && ownerState.hiddenLabel && ownerState.size === "small" ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
                },
              },
              MuiChip: SMALL,
              MuiCheckbox: SMALL,
              MuiRadio: SMALL,
              MuiSwitch: SMALL,
              MuiToggleButton: small({ sizeSmall: { minHeight: 32, paddingTop: 3, paddingBottom: 3 } }),
              MuiToggleButtonGroup: SMALL,
              MuiPagination: SMALL,
              MuiTable: SMALL,
              MuiList: DENSE,
              MuiListItemButton: DENSE,
              MuiMenuItem: DENSE,
              MuiToolbar: { defaultProps: { variant: "dense" } },
            },
          },
  },
  {
    id: "corners",
    title: "角の丸みをそろえる",
    complaint: "Chipだけ丸みが強いなど、部品ごとに角が違う",
    titleEn: "Corner radius is the same across components",
    complaintEn: "Corners differ by component; Chip alone is much rounder",
    build: ({ radius }) => ({
      ...(radius === "theme" ? {} : { shape: { borderRadius: radius } }),
      components: {
        MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
      },
    }),
  },
  {
    id: "text",
    title: "文字を読みやすくする",
    complaint: "ボタンが大文字になり、ツールチップの文字が11pxで小さい",
    titleEn: "Text is easier to read",
    complaintEn: "Buttons are uppercased and tooltip text is a small 11px",
    build: () => ({
      typography: { button: { textTransform: "none", letterSpacing: 0 } },
      components: {
        MuiTooltip: { styleOverrides: { tooltip: { fontSize: "0.75rem" } } },
      },
    }),
  },
  {
    id: "spacing",
    title: "余白の偏りを直す",
    complaint: "Cardの最後の要素だけ下の余白が広い",
    titleEn: "Uneven default padding is evened out",
    complaintEn: "Only the last element of a Card has wider bottom padding",
    build: () => ({
      components: {
        MuiCardContent: { styleOverrides: { root: ({ theme }) => ({ "&:last-child": { paddingBottom: theme.spacing(2) } }) } },
      },
    }),
  },
  {
    id: "motion",
    title: "動きを短くする",
    complaint: "メニューやダイアログの開閉、色の変化の動きが長く、操作のあとに待たされる",
    titleEn: "Transitions are shorter",
    complaintEn: "Menus, dialogs and colour changes animate for long, so you wait after each action",
    // OSで動きを減らす設定にしている人には、動きを止める（motion.reducedMotion は v9.1 以降。それより前では書かない）
    build: ({ reducedMotion }) => ({
      ...(reducedMotion ? { motion: { reducedMotion: "system" } } : {}),
      transitions: {
        duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
      },
      components: {
        // MenuとPopoverの開閉は、既定では中身の高さから長さを決める（timeoutが'auto'）ので、durationを変えても短くならない
        MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
        MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
      },
    }),
  },
  {
    id: "color",
    title: "上のバーとChipの色を落ち着かせる",
    complaint: "上のバーの塗りと濃い色のChipが、画面の中身より先に目に入る",
    titleEn: "The app bar and chips use quieter colours",
    complaintEn: "The filled app bar and saturated chips draw the eye before the content does",
    // flatとcornersが同じ部品のrootを関数で書いていて、同じスロットに書くと丸ごと置き換わる。ここではcolorDefaultとfilledに書く。
    // 割合（文字35%、地12%）は、文字と地のコントラスト比が、MUIの既定の6色と明るい黄色で4.5:1以上になる値。
    // color-mixの無いブラウザでは、MUIの既定の色のまま読める。CSSテーマ変数のときは、地が透明で文字がまわりと同じ色になる
    build: () => ({
      components: {
        MuiAppBar: {
          defaultProps: { color: "default" },
          styleOverrides: { colorDefault: ({ theme }) => ({ backgroundColor: (theme.vars || theme).palette.background.paper, color: (theme.vars || theme).palette.text.primary }) },
        },
        MuiChip: {
          styleOverrides: {
            filled: ({ theme, ownerState: { color } }) => {
              const { palette } = theme.vars || theme;
              const main = color && color !== "default" ? palette[color]?.main : undefined;
              if (!main) return {};
              const text = `color-mix(in srgb, ${main} 35%, ${palette.text.primary})`;
              const active = { backgroundColor: `color-mix(in srgb, ${main} 20%, ${palette.background.paper})` };
              return {
                backgroundColor: `color-mix(in srgb, ${main} 12%, ${palette.background.paper})`,
                color: text,
                "&.MuiChip-clickable:hover": active,
                "&.Mui-focusVisible": active,
                "& .MuiChip-deleteIcon, & .MuiChip-deleteIcon:hover": { color: text },
              };
            },
          },
        },
      },
    }),
  },
];

export const RECIPE_IDS = RECIPES.map((r) => r.id);

export const DEFAULTS = {
  recipes: RECIPE_IDS,
  // "props": 部品のsizeやdenseの既定値を変える（どのバージョンでも使える）
  // "enhance": v9.6以降の unstable_enhanceDensity で包む（公式が「変わる可能性がある」としている）
  density: "props",
  touchTarget: 32,
  // "theme": テーマの focusVisible（v9.4以降）。"css": .Mui-focusVisible に輪郭を書く（それより前のバージョン）
  focusRing: "theme",
  // 角の丸み（px）。"theme": 書かずに、元のテーマの値のままにする
  radius: 4,
  // テーマの motion.reducedMotion（v9.1以降）を書くか。それより前のバージョンでは false にする
  reducedMotion: true,
  // MUI Xの日付の欄もそろえるか。使っているパッケージの名前（DATE_PICKERSのどれか）を渡す
  datePickers: false,
};

export const DATE_PICKERS = ["@mui/x-date-pickers", "@mui/x-date-pickers-pro"];

const isPlain = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

// 後ろのものが勝つ。配列と関数は丸ごと置き換える
export function merge(a, b) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = isPlain(v) && isPlain(out[k]) ? merge(out[k], v) : v;
  return out;
}

export function resolve(params = {}) {
  const p = { ...DEFAULTS, ...Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined)) };
  const unknown = p.recipes.filter((id) => !RECIPE_IDS.includes(id));
  if (unknown.length) throw new Error(`レシピがありません: ${unknown.join(", ")}（使えるもの: ${RECIPE_IDS.join(", ")}）`);
  if (!["props", "enhance"].includes(p.density)) throw new Error(`densityは props か enhance です: ${p.density}`);
  if (!["theme", "css"].includes(p.focusRing)) throw new Error(`focusRingは theme か css です: ${p.focusRing}`);
  if (p.radius !== "theme" && !(Number.isFinite(p.radius) && p.radius >= 0)) throw new Error(`radiusは0以上の数か theme です: ${p.radius}`);
  if (p.datePickers && !DATE_PICKERS.includes(p.datePickers)) throw new Error(`datePickersは ${DATE_PICKERS.join(" か ")} です: ${p.datePickers}`);
  return p;
}

// 元の設定の上に重ねるThemeOptions。createTheme()には、themeArgs(元の設定, ここが返すもの)の並びで渡す
export function buildOptions(params = {}) {
  const p = resolve(params);
  return RECIPES.filter((r) => p.recipes.includes(r.id)).reduce((acc, r) => merge(acc, r.build(p)), {});
}

// createTheme()に渡す引数の並びを作る。
// transitions.create()の既定の長さは、1つめの引数のtransitionsで決まる。2つめ以降に書くとdurationの値は変わるが、
// 長さを渡さずにcreate()を呼ぶ部品（Paperの影、Chipの地の色など）は元の長さのまま残る。そのためtransitionsだけは1つめに入れる
export function themeArgs(base = {}, options = buildOptions()) {
  const { transitions, ...rest } = options;
  if (!transitions) return [base, options];
  return [{ ...base, transitions: { ...base.transitions, ...transitions } }, rest];
}

const KEY = /^[A-Za-z_$][\w$]*$/;

function print(value, depth) {
  const pad = "  ".repeat(depth);
  const inner = "  ".repeat(depth + 1);
  if (typeof value === "function") return value.toString();
  if (Array.isArray(value)) return `[\n${value.map((v) => `${inner}${print(v, depth + 1)},`).join("\n")}\n${pad}]`;
  if (isPlain(value)) {
    const entries = Object.entries(value);
    if (!entries.length) return "{}";
    return `{\n${entries.map(([k, v]) => `${inner}${KEY.test(k) ? k : JSON.stringify(k)}: ${print(v, depth + 1)},`).join("\n")}\n${pad}}`;
  }
  return typeof value === "string" ? `'${value.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'` : String(value);
}

// プロジェクトに置くファイル（TypeScript）の中身を作る
export function toSource(params = {}) {
  const p = resolve(params);
  const enhance = p.recipes.includes("compact") && p.density === "enhance";
  const used = RECIPES.filter((r) => p.recipes.includes(r.id));
  const imports = ["createTheme", ...(enhance ? ["unstable_enhanceDensity as enhanceDensity"] : []), "type ThemeOptions"];
  const options = buildOptions(p);
  // 動きの長さを含むときは、書き出す関数もthemeArgs()と同じ並びで渡す
  const layered = options.transitions
    ? "createTheme({ ...base, transitions: { ...base.transitions, ...transitions } }, rest)"
    : "createTheme(base, modernThemeOptions)";
  return [
    "// mui-migrate modernize が作ったテーマの設定。MUIの既定の見た目を、情報の多い画面に合う形へ寄せる。",
    "// 入っているレシピ:",
    ...used.map((r) => `//   ${r.id}: ${r.title}（${r.complaint}）`),
    "// 値を変えたいときは、このファイルを直すか、mui-migrate modernize を別の指定で実行し直す",
    `import { ${imports.join(", ")} } from '@mui/material/styles';`,
    // 日付の欄の部品（MuiPickers…）の名前を、ThemeOptionsの型に足す
    ...(Object.keys(options.components ?? {}).some((name) => name.startsWith("MuiPickers")) ? [`import type {} from '${p.datePickers}/themeAugmentation';`] : []),
    "",
    `export const modernThemeOptions: ThemeOptions = ${print(options, 0)};`,
    "",
    "// 自分のテーマの設定（色やフォント）を渡すと、その上にこの設定を重ねたテーマを返す",
    "export function createModernTheme(base: ThemeOptions = {}) {",
    ...(options.transitions
      ? [
          "  // transitions.create()の既定の長さは、createTheme()の1つめの引数で決まる。2つめ以降に書いても変わらないので、transitionsだけは1つめに入れる",
          "  const { transitions, ...rest } = modernThemeOptions;",
        ]
      : []),
    enhance ? `  return enhanceDensity(${layered}, { touchTarget: ${p.touchTarget} });` : `  return ${layered};`,
    "}",
    "",
  ].join("\n");
}

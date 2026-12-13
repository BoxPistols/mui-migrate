// AIに渡す指示文を組み立てる。Claudeの画面（window.claude）とNetlifyのFunctionの両方が使う。
// 公開の窓口が任意の文を受け取ると誰でも使える中継になるので、指示文は必ずここで作り、
// 窓口は作業の種類と入力の値だけを受け取る。

export const AI_RULES = [
  "数値の余白（m, p, mt, px, gap など）は theme.spacing(n)。mx/my/px/py は左右・上下の2つに分ける",
  "bgcolor は backgroundColor。'primary.main' などの文字列パスは {PAL}.primary.main、'divider' は {PAL}.divider",
  "width などの 0〜1 の数値は割合（1 は '100%'）。borderRadius: nはtheme.shape.borderRadiusのn倍（文字列のテーマではcalc）。border: 1 は '1px solid'",
  "{ xs, md } などのレスポンシブ指定は、基本値 + [theme.breakpoints.up('md')] にする",
  "props で変わる見た目は、styled の型引数で props を受け、variants で分岐する。DOM に渡さない props は shouldForwardProp で止める",
  "直書きの色（#fff など）は、明らかに対応するテーマの値があるときだけ置き換え、なければそのまま残して notes に書く",
];

// 窓口が受け取る値の上限。変換ページが送る量より少し大きくしてある
export const AI_LIMITS = { text: 8000, diff: 14000, list: 120, items: 60, name: 80 };

// 差分の確認は文字を流して返すので、終わり方（done・max_tokens・refusal・error）を本文の後ろに区切りの文字で付ける
export const AI_STREAM_END = "\u0000";

// 上限を超えた入力は切り詰めずに断る。開始タグの後半が欠けると、属性の抜けた変換案が通ってしまうため
export function aiInputTooLarge(task, input) {
  const i = input && typeof input === "object" ? input : {};
  const long = (v, max) => typeof v === "string" && v.length > max;
  if (task === "convert") return long(i.opening, AI_LIMITS.text) || long(i.snippet, AI_LIMITS.text);
  if (task === "names") return Array.isArray(i.items) && i.items.length > AI_LIMITS.items;
  if (task === "review") return long(i.diff, AI_LIMITS.diff);
  return false;
}

export const AI_SCHEMAS = {
  convert: {
    type: "object",
    properties: { name: { type: "string" }, definition: { type: "string" }, opening: { type: "string" }, notes: { type: "string" } },
    required: ["name", "definition", "opening", "notes"],
    additionalProperties: false,
  },
  names: {
    type: "object",
    properties: {
      names: {
        type: "array",
        items: { type: "object", properties: { id: { type: "string" }, name: { type: "string" } }, required: ["id", "name"], additionalProperties: false },
      },
    },
    required: ["names"],
    additionalProperties: false,
  },
};

const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
const strList = (v, max, each) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, max).map((x) => x.slice(0, each)) : []);
const lang = (v) => (v === "en" ? "en" : "ja");

// 受け取った値を、型と長さを決めた形にそろえる。窓口でもClaudeの画面でも同じ値で指示文を作る
export function normalizeAiInput(task, input) {
  const i = input && typeof input === "object" ? input : {};
  if (task === "convert") {
    return {
      lang: lang(i.lang),
      useVars: i.useVars === true,
      selfClosing: i.selfClosing === true,
      taken: strList(i.taken, AI_LIMITS.list, AI_LIMITS.name),
      reasons: strList(i.reasons, 20, 400),
      component: str(i.component, AI_LIMITS.name),
      opening: str(i.opening, AI_LIMITS.text),
      snippet: str(i.snippet, AI_LIMITS.text),
    };
  }
  if (task === "names") {
    const items = Array.isArray(i.items) ? i.items.slice(0, AI_LIMITS.items) : [];
    return {
      reserved: strList(i.reserved, AI_LIMITS.list, AI_LIMITS.name),
      items: items.map((it) => ({
        id: str(it && it.id, AI_LIMITS.name),
        component: str(it && it.component, AI_LIMITS.name),
        element: str(it && it.element, AI_LIMITS.name),
        repeated: !!(it && it.repeated),
        current: str(it && it.current, AI_LIMITS.name),
        code: str(it && it.code, 1200),
      })),
    };
  }
  if (task === "review") return { lang: lang(i.lang), diff: str(i.diff, AI_LIMITS.diff) };
  return null;
}

const pascal = (names) => names.filter((n) => /^[A-Z]/.test(n));

export function buildAiPrompt(task, input) {
  const i = normalizeAiInput(task, input);
  if (!i) return null;
  if (task === "convert") {
    const pal = i.useVars ? "theme.vars.palette" : "theme.palette";
    return [
      "MUI の sx を styled に書き換える作業です。下の要素について、styled の定義と、置き換え後の開始タグを作ってください。",
      "",
      "守ること:",
      ...AI_RULES.map((r) => "- " + r.replace(/\{PAL\}/g, pal)),
      "- 見た目を変えない。ロジック、他の props、子要素は変えない",
      `- 名前は役割が分かる英語の PascalCase。次の名前は使えない: ${pascal(i.taken).slice(0, 60).join(", ")}`,
      `- opening は元の開始タグ全体（< から >）の置き換え。sx を取り除き、必要な props を足す。${i.selfClosing ? "元は自己終了タグなので /> で終える" : "元は子要素を持つので > で終える（閉じタグは不要）"}`,
      "- definition は `const 名前 = styled(...)...;` の1文だけ。import は書かない",
      "",
      `自動で変換できなかった理由: ${i.reasons.join(" / ")}`,
      `コンポーネント: ${i.component || "不明"}`,
      "",
      "元の開始タグ:",
      i.opening,
      "",
      "要素のまわり:",
      i.snippet,
      "",
      // notesは画面にそのまま出すので、表示している言語で書いてもらう
      `次の JSON だけを返してください: {"name": "...", "definition": "...", "opening": "...", "notes": "${i.lang === "en" ? "1-2 sentences in English: what changed and what needs checking" : "日本語で1〜2文。何を変えたか、確認が必要な点"}"}`,
    ].join("\n");
  }
  if (task === "names") {
    return [
      "MUI の styled コンポーネントの名前を付けてください。",
      "- 要素の役割が分かる英語の PascalCase（例: TaskRow, ProgressBadge, PanelHeader）",
      "- 要素名だけ（StyledBox）や、コンポーネント名 + 要素名の機械的な名前は避ける",
      "- すべて互いに異なる名前にする",
      `- 次の名前は既に使われているので使わない: ${pascal(i.reserved).slice(0, 80).join(", ")}`,
      "",
      JSON.stringify(i.items),
      "",
      '次の JSON だけを返してください: {"names": [{"id": "...", "name": "..."}]}',
    ].join("\n");
  }
  return [
    "MUI の sx を styled に変換した差分です。見た目が変わってしまう変換ミスだけを探してください。",
    "特に: spacing の数値が px のまま、palette の文字列パスが文字列のまま、割合の幅、borderRadius の倍数、レスポンシブ指定、入れ子セレクタの中の値、DOM に不要な props が渡る、ダーク用の分岐。",
    // 結果は画面にそのまま出すので、表示している言語で書いてもらう
    i.lang === "en"
      ? "If there are problems, list each affected line and how to fix it as short bullet points in English. If there are none, write only \"No conversion that changes the appearance was found.\""
      : "問題があれば、該当する行と直し方を日本語で短く箇条書きにしてください。無ければ「見た目が変わる変換は見つかりませんでした」とだけ書いてください。",
    "",
    i.diff,
  ].join("\n");
}

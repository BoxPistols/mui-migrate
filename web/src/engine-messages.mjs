// 変換の処理（engine）が出す日本語の文言を、画面の英語表示のときに置き換える。
// engineはCLIとスキルでも使い、解説への結び付け（rules/rules.mjs）が日本語の文言に依存しているため、engine側の文言は変えない。
// 表に無い文言はそのまま返す。engineに文言を足したら、ここにも足す（engine-messages.test.mjsが漏れを検出する）。
const ENGINE_MESSAGES_EN = [
  [/^(\d+)行目 <([^>]+)>: (.*)$/, (m) => `Line ${m[1]} <${m[2]}>: ${translateEngineMessage(m[3])}`],
  [/^変数 (.+) を参照しています（props で受け取る形に直す必要があります）$/, (m) => `References the variable ${m[1]} (needs to be passed in as props)`],
  [/^(.+): '(.+)' に直書きの色があります（テーマの値への置き換えは別途）$/, (m) => `${m[1]}: '${m[2]}' contains a hard-coded color (replace it with a theme value separately)`],
  [/^(.+): '(.+)' はパレットの色名だけです。'(.+)' などに直してください$/, (m) => `${m[1]}: '${m[2]}' is only a palette name. Use '${m[3]}' or similar`],
  [/^(.+): '(.+)' は直書きの色です（テーマの値への置き換えは別途）$/, (m) => `${m[1]}: '${m[2]}' is a hard-coded color (replace it with a theme value separately)`],
  [/^(.+): '(.+)' は直書きの色です（どのトークンに当てるかは人が決める）$/, (m) => `${m[1]}: '${m[2]}' is a hard-coded color (a person decides which token it maps to)`],
  [/^メソッドなど、変換できない書き方が含まれています$/, () => "Contains syntax that cannot be converted, such as methods"],
  [/^(.+): palette\.mode の分岐は theme\.applyStyles\('dark', \{ \.\.\. \}\) に直してください$/, (m) => `${m[1]}: replace the palette.mode branch with theme.applyStyles('dark', { ... })`],
  [/^(.+) の値（([\s\S]*)）は、条件ごとの値を同じ見た目のまま styled に移せません$/, (m) => `${m[1]} (${m[2]}) cannot be moved to styled with the same look for each branch`],
  [/^(.+) の値（([\s\S]*)）がパレットの色名かどうかを決められないため、同じ見た目のまま styled に移せません$/, (m) => `Cannot tell whether ${m[1]} (${m[2]}) is a palette colour name, so it cannot be moved to styled with the same look`],
  [/^(.+) の値（([\s\S]*)）をテーマがどう解釈するかを決められないため、同じ見た目のまま styled に移せません$/, (m) => `Cannot tell how the theme resolves ${m[1]} (${m[2]}), so it cannot be moved to styled with the same look`],
  [/^(.+) の値が式（([\s\S]*)）のため、テーマの解釈を確認してください$/, (m) => `${m[1]} is an expression (${m[2]}); check how the theme resolves it`],
  [/^<(.+)> は HTML 要素なので sx が効いていません。削除するか MUI の要素に直してください$/, (m) => `<${m[1]}> is an HTML element, so sx has no effect. Remove it or use an MUI component`],
  [/^<(.+)>はMUI以外の部品です（(.+)で定義）。styledは指定をclassNameで渡すので、classNameを受け取らない部品では指定が届かなくなります。受け取る部品なら、設定のstyledTargetsに名前を書くと移します$/, (m) => `<${m[1]}> is not an MUI component (defined in ${m[2] === "このファイル" ? "this file" : m[2]}). styled passes styles through className, so they are lost on a component that does not accept className. If it does, list its name in the styledTargets setting to convert it`],
  [/^refを渡しています。styledにした要素はrefの型が元の部品と違い、型の検査が通らなくなることがあるので残しました（React 18の型ではRefObject<T \| null>を受け取らないなど）$/, () => "The element receives a ref. A styled element can have a different ref type from the original component, which can break type checking, so it was kept (for example, React 18 types do not accept RefObject<T | null>)"],
  [/^(.+)が、展開できないスプレッドの前と後の両方に出ます。スプレッドの中身しだいで勝つ値が変わるので、残しました$/, (m) => `${m[1]} appears both before and after a spread that cannot be expanded. Which value wins depends on what the spread contains, so it was kept`],
  [/^(.+)の初期値に、評価するたびに値が変わる式（\+\+、--、代入など）があります。中身を書き写すと評価の回数が変わるので、残しました$/, (m) => `The initial value of ${m[1]} has an expression that changes each time it is evaluated (++, --, assignment, and so on). Copying its contents would change how many times it is evaluated, so it was kept`],
  [/^スプレッド（\.\.\.(.+)）の中身が分かりません。sxは中身をsxの書き方（余白の段の数など）として読み、styledはCSSとして読むので、移すと見た目が変わることがあります。残しました$/, (m) => `The contents of the spread (...${m[1]}) are unknown. sx reads them as sx values (such as spacing steps) while styled reads them as CSS, so converting them can change the look. It was kept`],
  [/^sx の値を読み取れません$/, () => "Cannot read the sx value"],
  [/^引数を分割代入している関数（\(\{ palette \}\) => \.\.\.）は自動では変換しません$/, () => "Functions that destructure their argument (({ palette }) => ...) are not converted automatically"],
  [/^本体がブロックの関数は自動では変換しません$/, () => "Functions with a block body are not converted automatically"],
  [/^配列の sx（条件で足し合わせる書き方）は、props と variants を使う形に直す必要があります$/, () => "An array sx (styles combined by conditions) needs to be rewritten with props and variants"],
  [/^三項演算子で切り替える sx は、props と variants を使う形に直す必要があります$/, () => "An sx switched by a ternary needs to be rewritten with props and variants"],
  [/^外で定義したスタイル（(.+)）を参照しています。定義元を直接直してください$/, (m) => `References a style defined elsewhere (${m[1]}). Fix it where it is defined`],
  [/^この書き方の sx は自動では変換しません$/, () => "This form of sx is not converted automatically"],
  [/^同じファイルに似た要素が多く、番号を使わずに名前を決められないため、sx のまま残しました（(.+)）$/, (m) => `Kept as sx: the file has many similar elements, and no name could be chosen without a number (${m[1]})`],
  [/^Box に (.+) の指定があるため styled\(Box\) にしました。これらも styled に移すと軽くなります$/, (m) => `Used styled(Box) because Box has ${m[1]}. Moving these into styled too makes rendering lighter`],
  [/^component に要素以外が指定されているため styled\(Box\) にしました$/, () => "Used styled(Box) because component is set to something other than an element"],
  [/^ファイル内の定数（(.+)）を参照しているため、定義はファイル末尾に置きました$/, (m) => `The definitions were placed at the end of the file because they reference constants in the file (${m[1]})`],
  [/^AI の提案を含むため、定義はファイル末尾に置きました$/, () => "The definitions were placed at the end of the file because they include AI proposals"],
  [/^条件（([\s\S]*)）から props の名前を決められないため (.+) にしました。役目に合う名前に直してください$/, (m) => `Could not derive a prop name from the condition (${m[1]}), so it was named ${m[2]}. Rename it to match its role`],
  [/^条件で変わる値を props（(.+)）と variants に移しました。props の名前を確かめてください$/, (m) => `Moved the values that change by condition to props (${m[1]}) and variants. Check the prop names`],
  [/^変わる値を CSS 変数（(.+)）に移しました$/, (m) => `Moved the changing values to CSS variables (${m[1]})`],
  [/^(.+) の後ろに、同じ指定を書き換える (.+) があるため、variants に移すと見た目が変わります$/, (m) => `${m[2]} after ${m[1]} overrides the same property, so moving ${m[1]} to variants would change the look`],
  [/^<(.+)> は関数の中で作った変数なので、ファイルの直下に置く styled の定義から参照できません$/, (m) => `<${m[1]}> is a variable created inside a function, so the styled definition at the top level of the file cannot refer to it`],
  [/^<(.+)> は型の引数を持つ部品なので、props を自動では足せません$/, (m) => `<${m[1]}> takes type arguments, so props cannot be added automatically`],
  [/^(.+) の値が、xs〜xl 以外をキーにしたオブジェクトです（独自の幅の名前やコンテナクエリは、自動では移せません）$/, (m) => `The value of ${m[1]} is an object keyed by something other than xs–xl (custom breakpoint names and container queries cannot be moved automatically)`],
  [/^スプレッド（\.\.\.(.+)）の中身を、styled の定義に書き写しました。元の定数を使わなくなったら消してください$/s, (m) => `The contents of the spread (...${m[1]}) were copied into the styled definition. Remove the original constant if it is no longer used`],
  [/^style の指定が既にあるため、CSS 変数を自動では足せません$/, () => "The element already has a style attribute, so CSS variables cannot be added automatically"],
  [/^'use client' の無いファイルはサーバーコンポーネントになり得るので、styled を呼べません。クライアントの部品なら、ファイルの先頭に 'use client' を書いてから変換してください$/, () => "A file without 'use client' may be a server component, where styled cannot be called. If it is a client component, add 'use client' at the top of the file and convert again"],
  [/^component の指定がある要素には、props を自動では足せません$/, () => "Props cannot be added automatically to an element that sets component"],
  [/^(.+): palette\.mode の分岐 → theme\.applyStyles\('dark'\)$/, (m) => `${m[1]}: palette.mode branch → theme.applyStyles('dark')`],
];

/** @param {string} text @returns {string} */
export function translateEngineMessage(text) {
  for (const [re, fn] of ENGINE_MESSAGES_EN) {
    const m = text.match(re);
    if (m) return fn(m);
  }
  return text;
}

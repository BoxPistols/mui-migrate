---
name: mui-styling
description: Rules for styling MUI components: when sx is acceptable and when to use styled, and how to write colours and spacing. Use before writing sx when creating or editing React/MUI screens or components. / MUI のコンポーネントにスタイルを付けるときの書き方の決まり。sx と styled のどちらを使うか、色や余白をどう書くか。React / MUI の画面やコンポーネントを新しく書く・直すときは、sx を書く前に必ず使う。
---

# MUI のスタイルの書き方

このリポジトリでは、新しく書くコードを最初から正しい形で書くことを優先する。後から変換するより間違いが起きにくいため。

## 書く前にテーマを読む

スタイルを書く前に、プロジェクトのテーマを1回読む。読まずに書くと、テーマがすでに決めている見た目を画面の側でもう一度書いたり、打ち消したりすることになる。

- テーマのファイルを探す（`createTheme(`、`ThemeOptions`、`theme`や`themes`のフォルダ）。見つからなければ、`ThemeProvider`に渡しているものをたどる
- 読むのは、`palette`（使える色の名前）、`spacing`（1の大きさ）、`typography`（`variant`ごとの大きさ）、`shape`、`components`（部品ごとの`defaultProps`・`styleOverrides`・`variants`）
- 書こうとしている見た目が、テーマの`variants`や`defaultProps`にすでにあるなら、それを使う（propsを渡すだけにする）
- 同じセッションで読んであれば、読み直さない

## テーマを打ち消さない

テーマや部品の指定を、強さで上書きしない。あとからテーマを変えても、そこだけ効かなくなる。

- `!important`を書かない
- クラスを重ねて強さを上げない（`&&`、`.MuiChip-root.MuiChip-root`）
- ほかの部品の内側のクラスへ外から指定する書き方（`& .MuiOutlinedInput-notchedOutline`）は、1か所だけの調整に限る。2か所以上で同じものを書くなら、テーマの`styleOverrides`か`variants`に移す
- 上の2つは、変更した行にあるとフックと`check`が止める。外のライブラリーが`style`属性で書く値に勝つ必要があるなど、理由があって残すときは、同じ行か前の行のコメントに`mui-migrate-allow: 理由`と書く。理由を書けないものは残さない
- すでにある箇所の数は`node "${CLAUDE_PLUGIN_ROOT}/cli/mui-migrate.mjs" audit`で見る

## sx と styled の使い分け

MUIの公式の使い分け（1か所だけの調整はsx、使い回す見た目はstyled、全体はテーマ）に合わせる。

- 1か所だけの調整はsxのまま書く。値はテーマの値で書く（下の「値の書き方」）
- 次の場合はstyledにする
  - `.map()`の中で描画する要素（リストの行、表のセル、カード）
  - 複数の場所で使う見た目
  - propsによって見た目が変わるもの（`variants`を使う）
- プロジェクト全体で何度も出てくる見た目は、テーマの`components`の`styleOverrides`や`variants`にまとめる
- 文字の大きさや太さは、sxやstyledの`typography`や`fontSize`で上書きせず、Typographyの`variant`で指定する

- `styled()`に`shouldForwardProp`を自分で書くときは、自分のpropと一緒に`sx`と`as`も外す（書くと既定の判定が使われず、`sx`と`as`もDOMに渡る）

styled の書き方と、sx の値を移すときの変換表は sx-to-styled スキルにある。

## 値の書き方

- 色は、`.claude/mui-migrate/config.json`の`useVars`に合わせて書く。`true`なら`theme.vars.palette.*`、`false`なら`theme.palette.*`、書かれていなければ`(theme.vars || theme).palette.*`（CSS変数のテーマでもそうでないテーマでも動く。CLIとESLintの自動修正もこの形を出す）。`#333` や `rgba()` を直接書かない
- 余白は `theme.spacing(n)`。`'13px'` のような値を直接書かない
- ダークモードで変える見た目は `theme.applyStyles('dark', { ... })` で書く。`palette.mode === 'dark'` の三項演算子は使わない
- テーマに合う値が無いときは、値を作らずユーザーに確認する（theme-token-mapping スキル）

## 説明の添え方

このリポジトリには styled に慣れていない開発者もいる。sx ではなく styled で書いた箇所や、sx から styled に直した箇所には、作業の報告で1行ずつ理由を添える。

- 例: 「リストの行は件数ぶん描画されるので、sx ではなく styled にしました（描画のたびのスタイル計算が減ります）」
- 例: 「`#333` は文字色なので `text.primary` にしました（ダークモードで自動的に切り替わります）」

長い解説は書かない。何を・なぜ、の2点だけにする。

理由をもっと詳しく聞かれたら、sx-explainスキルで、解説のページ（プラグインの`rules/`）とMUI公式のページを引いて説明する。

## 範囲を広げない

依頼された作業の範囲の外にある既存の sx は直さない。気づいた点があれば、報告の最後に件数だけ伝える。直すかどうかはモード（セッション開始時に `[sx]` で伝えられる）と、ユーザーの判断に従う。

既存のsxの値を変えるだけの依頼では、その要素をstyledに書き換えない。`.map()`の中の要素でも同じで、頼まれた値だけを変え、styledに移せることは報告で一言伝える。依頼で新しく足す要素は、上の使い分けに従う。

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.

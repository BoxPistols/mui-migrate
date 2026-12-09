---
name: sx-to-styled
description: Conversion table and steps for moving MUI sx to the styled API while keeping the same look (spacing multiples, palette paths, borderRadius, responsive values). Use when converting sx to styled, writing new styled components, during sx-fix or sx-migrate, or when a hook reports sx inside a loop. / MUI の sx を styled API に書き換えるときの変換表と手順。sx 固有の値の解釈（spacing の倍数、palette の文字列パス、borderRadius の倍数、レスポンシブ記法）を正しく変換し、見た目を変えずに移す。sx を styled に直すとき、styled を新しく書くとき、/mui-migrate:sx-fix や /mui-migrate:sx-migrate の作業中、フックに繰り返し描画の sx を差し戻されたときに必ず使う。
---

# sx を styled に書き換える

目的は見た目を1pxも変えずに、実行時の処理を減らすこと。sx の値は CSS そのものではなく MUI が解釈してから CSS になるため、キー名だけ展開すると値が変わる。下の変換表を必ず守る。

## 着手前の確認

1. 色の書き方を決める。`.claude/mui-migrate/config.json`の`useVars`が`true`なら`theme.vars.palette.*`、`false`なら`theme.palette.*`を使う。書かれていなければ`(theme.vars || theme).palette.*`にする（CSS変数のテーマでもそうでないテーマでも動き、`theme.vars`の型の設定も要らない。CLIとESLintの自動修正もこの形を出す）。テーマを読んで有効か無効かを推測して書き分けない。以下の表は`theme.vars.palette.*`で書いている
2. 機械的に直せる分は、手で書き換える前にCLIで直す。`node "${CLAUDE_PLUGIN_ROOT}/cli/mui-migrate.mjs" convert <ファイル>`で差分を見て、依頼された範囲に収まっていれば`--write`を付けて書き込む。CLIが「残した」と出した箇所（ループの変数を参照するsxなど）だけを、下の変換表で書き換える。/mui-migrate:sx-fixのように変更した行だけを直す作業で、CLIの差分が範囲の外に及ぶときは、CLIを使わず手で書き換える
3. Story の扱いは作業の種類で変える
   - /mui-migrate:sx-migrate（集中移行）: 対象コンポーネントの Story が無ければ、**書き換える前に** 作り、現状の見た目を基準として残す
   - /mui-migrate:sx-fix や通常の作業: Story があれば書き換え後に確認する。無ければ作らず、報告で「見た目は未確認」と伝える
4. 変換の範囲は依頼された範囲に限る。/mui-migrate:sx-fix では変更した行の範囲、/mui-migrate:sx-migrate では1ファイル

## 変換表

| sx | styled |
|---|---|
| `mt: 2`、`p: 1.5` などの数値 | `marginTop: theme.spacing(2)`。2px ではない |
| `mx: 2` / `my: 2` | `marginLeft` と `marginRight` の2つに分ける（`py` / `px` も同じ） |
| `gap` / `rowGap` / `columnGap` の数値 | `theme.spacing(n)` |
| `mt: '13px'` などの文字列 | 値はそのまま。ただし theme-token-mapping の対象として報告する |
| `bgcolor` | `backgroundColor` |
| `color: 'text.secondary'` などの文字列パス | `theme.vars.palette.text.secondary`。`'divider'` は `theme.vars.palette.divider` |
| `width: 1` / `width: 0.5`（0より大きく1以下） | `'100%'` / `'50%'`。`height`・`min/maxWidth`・`min/maxHeight` も同じ |
| `width: 300`（1より大きい数値） | `300`（px） |
| `maxWidth: 'md'` | `theme.breakpoints.values.md`（px の数値） |
| `borderRadius: 2` | 数値のテーマなら`theme.shape.borderRadius * 2`、文字列のテーマなら`calc()`で2倍にする（下の注を参照）。`borderRadius: 1`は`theme.shape.borderRadius`。文字列ならそのまま |
| `border: 1`（`borderTop` なども） | `'1px solid'` |
| `boxShadow: 3` | `theme.shadows[3]` |
| `zIndex: 'modal'` | `theme.zIndex.modal` |
| `typography: 'body2'` | `...theme.typography.body2` |
| `fontWeight: 'bold'` / `'medium'` | `theme.typography.fontWeightBold` / `fontWeightMedium` |
| `displayPrint: 'none'` | `'@media print': { display: 'none' }` |
| `{ xs: 1, md: 2 }`（レスポンシブ） | 基本値 + `[theme.breakpoints.up('md')]: { ... }`。値には上の規則を適用する |
| `[1, 2]`（配列のレスポンシブ） | xs, sm, md… の順に対応させて上と同じ形にする |
| `'&:hover': { mt: 1 }` などの入れ子 | 入れ子のまま移す。中の値にも同じ規則を適用する |
| `(theme) => ({ ... })` | styled の関数の中身としてそのまま移す |
| `theme.palette.mode === 'dark' ? a : b` | 明るい側を基本値にし、`...theme.applyStyles('dark', { ... })` で上書き |

`theme.shape.borderRadius`の型は数値か文字列のどちらかなので、そのまま掛けるとTypeScriptで型の誤りになる。2倍以上は次の形で書く。

```ts
borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 2 : `calc(${theme.shape.borderRadius} * 2)`,
```

## 条件で変わる sx

`sx={[base, active && extra]}` や三項演算子は、props で分岐する styled にする。

```tsx
const Row = styled('li', {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ theme }) => ({
  paddingBlock: theme.spacing(2),
  variants: [
    {
      props: { active: true },
      style: { backgroundColor: theme.vars.palette.action.selected },
    },
  ],
}));
```

- DOM に渡らない props は `shouldForwardProp` で止める（React の警告と属性漏れを防ぐ）
- 分岐は関数内の三項演算子より `variants` を優先する（スタイルの事前計算が効く）

## 何に styled をかけるか

- `<Box sx>` は `styled(Box)` にしない。`component` の指定を見て `styled('div')` / `styled('section')` などにする。Box を残すと sx の処理が残る
- MUI コンポーネント（`ListItem` など）はそのまま `styled(ListItem)` にする
- 外から `sx` を受け取って上書きできる作りになっているコンポーネントは、その受け口を消さない

## 残してよい sx

反復描画されず、キーが数個の配置調整（`display: 'flex'`、`gap: 1` だけの Box など）は変換しない。変換しない判断をした箇所は、理由を一言添えて報告する。

## 名前と置き場所

- 名前は役割で付ける（`UserRow`、`ListHeader`）。`StyledBox` のような元の要素名だけの名前は付けない
- 置き場所は、同じリポジトリの既存の styled に合わせる（ファイル先頭か末尾か）。既存例が無ければファイル末尾

## 確認

1. 編集のたびに、変更した行に対してチェックが自動で走る（PostToolUse のフック）。差し戻されたら直す
2. `npx tsc --noEmit` を通す
3. 該当 Story でビジュアルリグレッションテストを走らせ、差分が出たら変換表と照らして原因を特定する。差分を「許容範囲」として流さない
4. 変換前後の対応（どの sx をどの styled にしたか、残した sx とその理由）を報告する。styled に慣れていない人にも分かるよう、各変換に「何を・なぜ」を1行ずつ添える

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.

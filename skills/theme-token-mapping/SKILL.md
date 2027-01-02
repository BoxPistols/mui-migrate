---
name: theme-token-mapping
description: Replace hard-coded colours, spacing and radii in sx or styled with values from the project MUI theme so they follow light and dark mode. Use when asked to remove magic numbers or support dark mode, when a hook reports hard-coded values, and after sx-to-styled. / sx や styled に直書きされた色・余白・角丸を、プロジェクトの MUI テーマの値に置き換え、light/dark で切り替わるようにする。「直書きをテーマにして」「ダークモード対応」「マジックナンバーを消して」と言われたとき、フックに直書きを差し戻されたとき、sx-to-styled の後に必ず使う。
---

# 直書きの値をテーマの値に置き換える

## 着手前に読むもの

1. テーマの定義ファイル（`src/theme/` や `theme.ts`）。`colorSchemes` の light / dark に何が定義されているかを確認する
2. `.claude/tmp/color-triage.json` があれば読む（jev-sx-triage の判定結果）。無ければ下の「用途の判定」を自分で行う

## 用途の判定

直書きの色ごとに、次の2点を決めてから置き換え先を選ぶ。jev-sx-triage と同じ基準を使う。

- 役割: background（面の塗り）/ text（文字・アイコン）/ border（線）/ status（成功・警告・エラーなどの意味を持つ色）/ decoration（それ以外）
- ダーク用の値が要るか: 明るい面の色や濃い文字色は要る。ブランドの差し色や状態色は多くの場合要らない

## 置き換え先

| 役割 | 置き換え先の例 |
|---|---|
| background | `theme.vars.palette.background.default` / `background.paper` / `action.hover` / `action.selected` |
| text | `theme.vars.palette.text.primary` / `text.secondary` / `text.disabled` |
| border | `theme.vars.palette.divider` |
| status | `theme.vars.palette.error.main` / `warning.main` / `success.main` / `info.main` |
| 余白 | 8 の倍数なら `theme.spacing(n)`。それ以外は下の「見つからないとき」へ |
| 角丸 | `theme.shape.borderRadius` の倍数 |

- 値が近いからという理由だけで選ばない。役割が合っているものを選ぶ（`#fafafa` の背景を `grey[50]` にせず `background.default` にする、など）
- `grey[500]` のような色の段階を直接参照する置き換えは、ダークモードで切り替わらないので最後の手段にする
- 色の書き方は`.claude/mui-migrate/config.json`の`useVars`に合わせる（`true`は`theme.vars.palette.*`、`false`は`theme.palette.*`、書かれていなければ`(theme.vars || theme).palette.*`）

## 決めた対応を設定に残す

ユーザーが置き換え先を承認した直書きの値は、`.claude/mui-migrate/config.json`の`tokens`に書いておくと、以後はCLIの`convert`とESLintの`--fix`が同じ置き換えを確認なしで行う。書く前に、追記してよいかをユーザーに聞く（リポジトリ全体に効く設定で、コミットが要る）。

```json
{
  "tokens": {
    "common": false,
    "colors": { "#1976d2": "primary.main", "#e0e0e0": "divider" },
    "spacingUnit": 8
  }
}
```

- `colors`: 直書きの色と、paletteのパスの対応。値が同じもの、またはチームがその色に置き換えると決めたものだけを書く
- `spacingUnit`: `theme.spacing(1)`のpx。テーマの`spacing`を読んで確かめた値を書く。書くと、余白の`'16px'`が`2`に置き換わる
- `common`: `true`にすると`#fff`と`#000`が`common.white`と`common.black`に置き換わる。テーマが`palette.common`を変えていないことを確かめてから`true`にする

## 見つからないとき

テーマに役割の合う値が無い場合は、新しい値を作らず、コードも変えずに一覧でユーザーに確認する。

- 場所、現在の値、判定した役割
- テーマに足す案（`palette` のどこに、light / dark それぞれ何を入れるか）

新しいトークンを足すかどうかはデザインシステム側の判断なので、Claude が勝手に `theme.ts` を編集しない。

## 確認

- 置き換えのたびに、変更した行のチェックがフックで走る。違反が残っていれば直す
- 置き換えた値ごとに「元の値 → テーマの値（役割）」を1行で報告する
- light と dark の両方で Story を確認する。dark で読めなくなった箇所は、役割の判定を見直す

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.

---
name: mui-reset
description: Interactive steps for an existing MUI product: survey where MUI's default look (shadows, ripple, large components, floating labels, uppercase buttons, long motion, filled app bar) remains unintentionally, propose fixes one at a time, and layer only the chosen ones onto the theme, keeping the project's own theme settings first. / すでに動いているMUIのプロダクトで、MUIの既定の見た目（影・リップル・大きい部品・浮き上がるラベル・大文字のボタン・長い動き・塗りの濃い上のバー）が意図せず残っている箇所を調べ、直す案を1つずつ提案して、選ばれたものだけをテーマに重ねる対話の手順。既存のテーマの設定を優先し、1つ入れるごとに見た目を比べて、戻せる形で進める。道具はmui-migrate modernizeの9つのレシピ。Triggers: MUIリセット, MUI Reset, MUIっぽい, MUIっぽさを消す, マテリアルデザインっぽい, Material感, 既定の見た目, リップルを止める, 影を消す, 上のバーの色, Chipの色が濃い, elevation, ボタンが大文字, 入力欄のラベルが浮く, floating label, 部品が大きい, 密度を上げる, compact, dense, modernize, テーマを今風に, MUIのテーマを整える.
---

# MUIリセット（既存のプロダクトに、提案しながら入れる）

MUIの既定の見た目（Material Design 2）のうち、プロダクトが選んだわけではないのに残っているものを見つけ、テーマの設定で直す。道具は、このプラグインに入っている`mui-migrate modernize`の9つのレシピ。

新しいプロジェクトなら9つをまとめて入れてよい。このスキルが扱うのは、すでに画面があるプロダクト。そこでは、まとめて入れると配置が崩れるので、次の決まりで進める。

## 決まり

1. 調べ終わるまで、何も書き換えない。
2. プロジェクトのテーマがすでに決めていることは、そのまま残す。レシピは、決めていない部分だけを埋める。
3. 最初に入れるのはlabel。プレースホルダーを兼ねて動くラベルを止め、一般的なフォームと同じ、枠の外の上のラベルにすることが、このリセットの前提。残りは1つずつ提案し、寸法の変わらないものから出して、行や欄の高さが変わるcompactは最後にする。
4. label以外を入れるかどうかは利用者が決める。番号つきの選択肢で聞き、選ばれなかったものは入れない。
5. 1つ入れるごとに、型・テスト・見た目を確かめ、結果を見せてから次へ進む。
6. 1つのレシピを1つのコミットにする（コミットは利用者の了承を取ってから）。戻すときは、そのコミットだけを取り消せる。
7. 画面のコード（JSXの`size`や`elevation`、`sx`）は、このスキルでは書き換えない。テーマが届かない箇所として一覧にして渡す。

## 手順

### 1. 調べる

```bash
node "${CLAUDE_PLUGIN_ROOT}/skills/mui-reset/scripts/survey.mjs" <プロジェクトのフォルダ>
```

読むだけのスクリプト。レシピごとに次を出す（`--json`で全件、`--src <dir>`で対象のフォルダ）。

| 出るもの | 使い方 |
|---|---|
| 状態（既定のまま／テーマが一部を決めている／影響する部品を使っていない） | 「使っていない」は提案しない。「一部を決めている」は、挙がった行を読み、何が決まっていて何が既定のままかを分ける |
| 影響する部品の数 | 入れたときに変わる範囲。提案の文に書く |
| 画面のコードに直接書いてあり、テーマでは変わらない箇所 | 入れても変わらない場所。入れたあと、ここだけ古い見た目で残る |
| 入れると崩れやすい書き方 | MUIのクラス名（`.MuiInputLabel-root`など）を狙った指定や、既定の高さを前提にした数値。該当のレシピの前に読む |
| 確かめる手段 | Storybook、見た目の検査、単体テスト、型。次の「確かめる準備」で使う |

文字の並びで探しているので、数は目安。提案に書く前に、挙がった行を開いて確かめる。テーマのファイルが見つからないときは、`ThemeProvider`に渡しているテーマを探す。どこにも無ければ、既定のテーマのまま使っている。

あわせて、利用者に2つだけ聞く（1回に1つ）。

- 指で操作する画面（スマホやタブレット）があるか。あるなら、compactは勧めない（部品の高さが24〜40pxになる）。
- 見た目を変えてはいけない画面や部品があるか（印刷する帳票、顧客に約束した画面など）。

### 2. 確かめる準備

1つも入れる前に、いまの見た目を撮っておく。比べる元が無いと、壊したかどうかを判断できない。

- Storybookがある: いまの状態で`build-storybook`を実行し、出力を作業用のフォルダへ写しておく。比べるときは`node "${CLAUDE_PLUGIN_ROOT}/cli/mui-migrate.mjs" compare-storybook <前のbuild> <後のbuild>`（全ストーリーの画像と計算後のスタイルを比べる）。
- Storybookが無い: 利用者に、代表の画面を3〜5つ挙げてもらい（一覧、フォーム、ダイアログを開いた状態、ダークがあればダーク）、Playwrightで同じ大きさ・DPR 1で撮る。撮るスクリプトは残しておき、レシピごとに同じものを回す。
- 撮る前に、同じ状態を2回撮って差が0になることを確かめる。差が出る要素（時刻、グラフ、動き）は消してから撮る。
- どちらも用意できない: 利用者にそう伝え、labelと、寸法の変わらないレシピ（ripple、motion、corners、color）だけを扱う。それ以外は、見た目を比べる手段ができてからにする。

型（`tsc --noEmit`）と単体テストも、入れる前に1回通して、元から落ちているものを控える。

### 3. 重ねる場所を1つ作る（最初の1つを入れるとき）

レシピの設定は、道具が1つのファイルに書き出す。選ばれたレシピが増えるたびに、同じファイルを作り直す。

```bash
node "${CLAUDE_PLUGIN_ROOT}/cli/mui-migrate.mjs" modernize --recipes label --out src/theme/mui-reset.ts
# 2つめ以降は、選ばれたものを全部並べて作り直す（labelは書かなくても入る）
node "${CLAUDE_PLUGIN_ROOT}/cli/mui-migrate.mjs" modernize --recipes label,ripple --out src/theme/mui-reset.ts --force
```

置く場所は、プロジェクトのテーマのファイルの隣。道具は、入っている`@mui/material`のバージョンを読んで、使える書き方を選ぶ（フォーカスの輪郭はv9.4以降ならテーマの`focusVisible`、それより前はCSS。動きを減らす設定はv9.1以降だけ）。

プロジェクトのテーマを作っている箇所を、次の形に直す。書き出されたファイルの`createModernTheme()`は使わない（あれはレシピのほうを優先する。既存のプロダクトでは逆にする）。

```ts
import { createTheme } from '@mui/material/styles';
import { modernThemeOptions } from './mui-reset';

type Options = NonNullable<Parameters<typeof createTheme>[0]>;

// プロジェクトが前から持っている設定。中身は変えない
const base: Options = { /* palette、typography、components、shadows、shape … */ };

// transitionsだけは1つめの引数に入れる（motionを入れたときだけ。入れていなければこの行と下の展開は要らない）
const { transitions, ...reset } = modernThemeOptions;

// プロジェクトが決めていることを、レシピより後ろに置いて優先する
// 値が無いキーは書かない（components: undefinedを渡すと、レシピのcomponentsが消える）
const projectWins: Options = {
  ...(base.components && { components: base.components }),
  // レシピと同じキーをプロジェクトが持っていれば、同じ形でここに足す: shadows、shape、typography
};

// 動きの長さと緩急は、キーごとに重ねる。プロジェクトが決めているキーはそのまま、決めていないキーだけレシピで埋める
const mergedTransitions = {
  ...transitions,
  ...base.transitions,
  duration: { ...transitions?.duration, ...base.transitions?.duration },
  easing: { ...transitions?.easing, ...base.transitions?.easing },
};

export const theme = createTheme(
  { ...base, transitions: mergedTransitions },
  reset,
  projectWins,
);
```

重なり方（MUI 7.1.1で実行して確かめた）。

- 後ろの引数が勝つ。オブジェクトはキーごとに重なる。プロジェクトが`MuiButtonBase.defaultProps.disableRipple: false`と書いていれば、それが残る。
- 配列（`shadows`）と関数（`styleOverrides`の`({ theme }) => …`）は、丸ごと置き換わる。プロジェクトが同じスロットに関数を書いていれば、プロジェクトの関数だけが残り、レシピのそのスロットの指定は効かない。効かせたいときは、プロジェクトの関数の中に手で書き足す案を出す。
- プロジェクトが書いていないキーは、レシピが埋める。たとえば、プロジェクトが`MuiCard.styleOverrides`だけを書いていれば、flatの`MuiCard.defaultProps.variant: 'outlined'`は入る。
- 3つめの引数に`components: undefined`のような値の無いキーを渡すと、開発時は`createTheme`が例外を出す（MUI 9.6.0で実行して確かめた）。値があるキーだけを書く。
- `transitions`を2つめ以降に渡すと、値は変わっても`transitions.create()`の既定の長さが変わらず、Paperの影やChipの色の変化が元の長さのまま残る。
- `ThemeOptions`の型は、プロジェクトが型を広げていると合わないことがある（`colorSchemes`が無いと言われる）。上の`Options`の書き方なら通る。

利用者が「ここはプロジェクトの設定をやめて、レシピに替える」と選んだものだけ、`projectWins`から外す（`shadows`を替える、など）。逆に「この部品だけは今のまま」と選んだものは、`projectWins`に既定の値を書き足す。

```ts
const projectWins: Options = {
  components: {
    ...base.components,
    // 表だけは行の高さを変えない（利用者の判断、2026-12-15）
    MuiTable: { defaultProps: { size: 'medium' } },
  },
};
```

書き出したファイルは手で直さない。作り直すと消える。

### 4. 1つずつ提案する

次の順に、状態が「既定のまま」か「一部を決めている」のものだけを出す。

| 順 | レシピ | 寸法 | 得るもの | 失うもの | 入れる前に見ること |
|---|---|---|---|---|---|
| 1 | label（必ず入れる） | 大きい | ラベルが動かず、いつも14pxで読める。placeholderがいつも見える。`filled`と`standard`の欄でも同じ | 入力欄1つにつき高さ25px（`filled`の`small`は17px、`standard`は9px） | 日付の入力などほかのライブラリーの欄、ラベルの無い欄との並び、高さを固定したダイアログ |
| 2 | ripple | 変わらない | 押すたびの波紋が無くなる。キーボードのフォーカスが輪郭で見える | 押した場所と、押せたことを示す動き | 独自のフォーカスの表示がすでにあるか（二重になる） |
| 3 | motion | 変わらない | 開閉の待ち時間が短くなる（Dialogが開く動きは225msから150ms） | 動きが見える時間。SnackbarとDrawerの出入りも短くなる | 動きの長さに合わせた`setTimeout`やテストの待ち時間 |
| 4 | corners | 変わらない | Chipの角がButtonや入力欄とそろう | Chipの丸い形 | Chipを形でButtonと見分けている画面 |
| 5 | color | 変わらない | 上のバーの塗りが無くなり、画面の中身と操作のボタンが先に目に入る。色の付いたChipは、淡い地と濃い文字になる | 上のバーのブランドの色。Chipの色の強さ | 上のバーの色がブランドの決まりかどうか。バーの中の白いロゴと白い文字（白い地で見えなくなる）。`.MuiAppBar-colorPrimary`を狙った指定 |
| 6 | flat | 数px | 面の境目が1pxの輪郭で見える。ダークでPaperの地が`background.paper`のままになる | 影の濃さで高さを見分けること。Cardの`raised` | プロジェクトが`shadows`を持っているか。Cardが輪郭つきになると中身の幅が2px減る |
| 7 | text | 数px | ボタンの文字が書いたとおりに出る。Tooltipが12pxになる | 大文字のボタンの見た目 | ボタンとタブの幅が変わる。幅を固定した並び |
| 8 | spacing | 数px | CardContentの下の余白がほかの辺と同じ16pxになる | Cardの高さが8px減る | 高さをそろえたCardの並び |
| 9 | compact | 大きい | 行と欄が小さくなる（Tableの行は53pxから33px、TextFieldは56pxから32px。ボタンも32pxにそろう） | 指で押しやすい大きさ。文字が1〜2px小さくなる部品がある | 指で操作する画面。高さを数値で書いた配置。表のはみ出し |

提案の1回ぶんに書くこと。

- 何が残っているか（調べた結果から、部品と数、代表の場所を1〜2つ）
- 入れると何が変わるか（上の表の得るもの・失うもの）
- このプロジェクトで変わらない箇所と、崩れそうな箇所（調べた結果の行）
- 入れる前と入れた後の画像（代表の画面を1つ。作業用の複製か別のブランチで入れて撮る。撮れないときは、撮れていないと書く）
- まだ決めていないこと（このレシピを入れると決めることになる点。例: 表の行の高さをそろえるか、`filled`の欄をどうするか）。選んだあとで「そこまで決めたつもりは無かった」とならないように、選択肢の前に並べる
- 選択肢（推奨を1番に置く）

```
[ripple] ボタンやメニューの項目を押すたびに波紋が出ています（Button 19、MenuItem 4など）。
テーマには指定が無く、MUIの既定のままです。止めると、代わりにキーボードのフォーカスに輪郭が出ます。
部品の大きさは変わりません。

1. 入れる（推奨）
2. 入れるが、一部の部品は今のままにする
3. 見送る
4. くわしく見る（変わる部品の一覧と、該当のコード）
```

- 推奨は、調べた結果で決める。寸法が変わらず、崩れやすい書き方が0件なら「入れる」。compactは、見た目を比べる手段があり、指で操作する画面が無いときだけ「入れる」を1番に置く。labelは提案ではなく最初の1つとして入れ、欄の高さで崩れた配置をどう直すかだけを聞く。それ以外は「見送る」を1番にして、理由を書く。
- colorは、プロジェクトのテーマが`palette.primary`を決めているとき、上のバーの色がブランドの決まりかを先に聞く。決まりなら、`projectWins`に`MuiAppBar: { defaultProps: { color: 'primary' } }`を書いて、Chipだけに入れる案を1番に置く。
- 値を選べるレシピは、選択肢に足す。cornersは`--radius <px>`（既定は4。`theme`なら元のテーマの値のまま）、compactは`--density enhance`（v9.6以降。公式が不安定としている）と`--touch-target`。
- MUI Xの日付の欄（`@mui/x-date-pickers` v8以降）は、対象のプロジェクトに入っていれば道具が自動で設定を足す。プロジェクトのフォルダで実行する。
- 利用者が「全部おまかせ」と言っても、compactは個別に確かめる。

### 5. 入れて、確かめて、見せる

選ばれたら、次を1つのレシピごとに行う。

1. `--recipes`に足してファイルを作り直す（初回は「重ねる場所を1つ作る」も行う）。
2. 型とテストを通す。入れる前から落ちていたもの以外が落ちたら、原因を読んで報告する。
3. 見た目を撮り直して比べる。変わった画面を、次の3つに分けて報告する。
   - 想定どおり変わった（表の「得るもの」に当たる）
   - 想定の外で変わった（配置のずれ、はみ出し、重なり）。画像を見せる
   - 変わるはずなのに変わらなかった（画面のコードに値が書いてある、プロジェクトの関数が勝った）
4. rippleを入れたら、Tabキーで操作してフォーカスの輪郭が見えることを確かめる。画像の比較では分からない。
5. 結果を見せて聞く。

```
1. このまま進める（コミットして次の提案へ）
2. 一部を今のままに戻す（どの部品かを聞く）
3. このレシピを取り消す
```

取り消すときは、`--recipes`から外して作り直す。コミット済みなら、そのコミットを`git revert`する。

### 6. 終わりに渡すもの

- 入れたレシピと見送ったレシピ、見送った理由
- `projectWins`に書いた「今のままにする」部品と理由
- テーマが届かない箇所の一覧（画面のコードの`elevation={…}`、`size="medium"`、`variant="filled"`、文字で書いた`boxShadow`など）。直すかは利用者が決める。直すなら別の作業にする
- 確かめていないこと（撮っていない画面、実機での指の操作、ほかのライブラリーの入力欄など）

## このスキルで直せないもの

- 上のバーとChip以外の色。ボタンの塗りやリンクの色は、プロジェクトのテーマのパレットが決める。
- 画面のコードに書いた値と、MUIの部品でない要素、固定の寸法。
- `sx`の書きすぎ。そちらは同じプラグインの`sx-migrate`スキルを使う。順番は、MUIリセットを先に入れてから`sx`を移す。先に`sx`を移すと、リセットで要らなくなる指定（`size="small"`の書き足しなど）まで`styled`に写すことになる。

## 確かめたこと・確かめていないこと

- 確かめた: 調べるスクリプトの検査（リポジトリの`scripts/test/survey.test.mjs`、6件）。公開されているダッシュボード（MUI 7.1.1、Next.js）の複製で、調べるスクリプトの出力、ripple・motion・flatを書き出して上の形で重ねたときの型の検査、3つめの引数でプロジェクトの設定が残ること（実行して値を読んだ）。
- 確かめていない: この手順を、実際のプロダクトで最後まで通すこと。v5・v6のMUIでの書き出し。Storybookの無いプロジェクトでの撮影の手間。

くわしい根拠（レシピごとの値と理由、部品ごとの寸法）は、本「MUI完全マニュアル」の4冊めの「MUIリセット」の章（https://github.com/BoxPistols/mui-migrate の`zenn/theme/chapters/reset-*.md`）にある。

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.

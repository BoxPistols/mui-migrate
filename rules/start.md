---
id: start
title: はじめに：mui-migrateの使い方と、sx・styled・テーマの使い分け
summary: mui-migrateが何をする道具か、どう入れてどう動かすか、出力をどう読むか、AIにどう頼むかを1つにまとめたページです。どの書き方を選ぶかの表もここにあります。
refs:
  - How to customize | https://mui.com/material-ui/customization/how-to-customize/
  - The sx prop | https://mui.com/system/getting-started/the-sx-prop/
  - styled() | https://mui.com/system/styled/
  - Themed components | https://mui.com/material-ui/customization/theme-components/
---

## mui-migrateは何をするか

MUIの部品には、見た目を書く場所が3つあります。

- `sx`：部品に直接書く見た目（`<Box sx={{ p: 2 }}>`）。1か所だけの調整に向きます
- `styled`：見た目に名前を付けた部品を作る書き方（`const TaskRow = styled(ListItem)(...)`）。同じ見た目を何度も使うときに向きます
- テーマ：アプリ全体の色・余白・部品の見た目を1か所で決める設定（`createTheme({ ... })`）。画面をまたいで同じ見た目にしたいときに向きます

mui-migrateは、`sx`で書かれた見た目のうち、場所が合っていないもの（ループの中の`sx`、直書きの色や長さなど）を見つけ、見た目を変えずに書き換えます。書き換えは、MUIが`sx`の値を解釈するのと同じ規則で行います（`p: 2`は2pxではなく16px）。

道具は4つの形で使えます。

- Claude Codeのプラグイン：AIがコードを書いた直後に、変えた行だけを検査し、直させます。「なぜ直したのか」と聞くと、このページの解説を引いて答えます
- CLI（コマンド）：`audit`で一覧を出し、`convert`で書き換えの差分を見ます。プラグインを入れていなくても使えます
- ESLintのルール：エディタとCIで検知し、`eslint --fix`で直します。AIを使っていない人のコードにも効きます
- 比較の画面：同梱の見本（`sandbox/src/components`の3つのファイル）を1か所ずつ変換し、変換前と変換後の見た目を並べて見せます。解説と速さの測定もここで読めます

## 使い分けの表

どの書き方を選ぶかは、同じ見た目が「どこで」「何回」使われるかで決めます。各解説は、この表のどれか1行を詳しく説明したものです。

| 場面 | 書き方 | 例 | 解説 |
|---|---|---|---|
| 1か所だけの調整 | `sx`のまま | 見出しの下だけ余白を広げる | [1か所だけの調整はsxのまま残す](one-off-sx.md) |
| `.map()`で件数ぶん並ぶ要素 | `styled`で名前を付けた部品 | タスク一覧の各行 | [ループの中のsxは、名前の付いたstyledの部品にする](loop-sx-to-styled.md) |
| 行のデータで見た目が変わる | 状態はpropsとvariants、連続した値はCSS変数 | 進み具合で色が変わるChip、割合で幅が変わるバー | [ループの変数で変わる見た目は、propsかCSS変数で渡す](dynamic-sx-in-loop.md) |
| 複数の画面で同じ見た目 | テーマの`styleOverrides`か`variants` | どの画面でも同じ角の丸さのChip | [何度も出てくる見た目は、テーマのvariantsにまとめる](theme-variants.md) |
| テーマや部品の指定に勝ちたい | テーマの`styleOverrides`か`variants`を直す。`!important`とクラスの重ね書きは使わない | テーマが決めたChipの角の丸みを、一部の画面で変える | [テーマを強さで打ち消さず、テーマの側を直す](theme-override.md) |
| 文字の大きさ | Typographyの`variant`属性 | 見出しの大きさ | [文字の大きさはsxで上書きせず、Typographyのvariantで指定する](typography-variant.md) |
| 色・余白の値 | テーマの値（色の名前、間隔の数） | `'#333'`ではなく`'text.primary'` | [直書きの色](raw-color-token.md)、[余白](raw-length-spacing.md) |
| ダークのときだけ変える | `theme.applyStyles('dark', ...)` | ダークで背景を暗くする | [ダークの見た目はtheme.applyStylesで書く](palette-mode-apply-styles.md) |
| アイコン | Material Iconsをパスから読み込み、無いものだけ`createSvgIcon` | 削除のボタンのアイコン、一覧に無い独自のアイコン | [アイコンはMaterial Iconsから選び、無いものだけcreateSvgIconで作る](icons.md) |

迷ったときの既定の手は次のとおりです。

- 1つのファイルの中で2回以上同じ見た目が出てきたら`styled`、2つ以上の画面で出てきたらテーマ、を目安にします
- どちらとも言えないときは`sx`のまま残します。`sx`から`styled`やテーマへは後から移せますが、早く部品にしすぎると、使われない名前が増えます

## 道具を入れる

mui-migrateはnpmのレジストリには公開していません。GitHubのリポジトリとリリースから入れます。

Claude Codeのプラグインとして入れるときは、Claude Codeの中で次の2行を実行します。

```
/plugin marketplace add BoxPistols/mui-migrate@plugin
/plugin install mui-migrate@mui-migrate
```

続けて、リポジトリの`docs/CLAUDE.md.append`の数行を、自分のプロジェクトの`CLAUDE.md`に足します。AIがスタイルを書く前に決まりを読むようになります。

CLIは入れずに試せます。自分のプロジェクトの一番上のフォルダで次を実行すると、一覧が出ます。ファイルは変わりません。

```bash
npx github:BoxPistols/mui-migrate audit src
```

続けて使うときは、リリースのファイルをプロジェクトに入れます。CLIとESLintのプラグインが一緒に入ります。

```bash
npm i -D https://github.com/BoxPistols/mui-migrate/releases/download/v0.4.2/mui-migrate-0.4.2.tgz
```

CLIは、対象のプロジェクトに入っている`typescript`（5か6）でコードを読みます。入っていないときや対応していないときは、同梱の`typescript`を使います。

自分のプロジェクトの一番上のフォルダで`init`を1回実行すると、設定のファイル（`.claude/mui-migrate/config.json`）ができ、ESLintとコミット前の検査に足す行が、そのまま貼れる形で表示されます。

```bash
npx mui-migrate init
```

表示されたとおりに`eslint.config.js`へ2行を足すと、ESLintが検知し、`eslint --fix`（エディタの保存時の修正でも同じ）が直します。直すのは、同じ見た目のまま移せるものだけです。ループの中の`sx`は`styled`の部品になり、設定の`tokens`に対応を書いた色と余白はテーマの値になります。ループの変数を参照する`sx`のように人が決める箇所は、直さずに知らせます。

## 実行する

自分のプロジェクトの一番上のフォルダ（`package.json`のある場所）で実行します。

まず一覧を出します。ファイルは変わりません。

```bash
npx mui-migrate audit src
```

一覧で`HIGH`の付いたファイルを1つ選び、書き換えの差分を見ます。これもファイルは変わりません。

```bash
npx mui-migrate convert src/components/TaskList.tsx
```

差分を読んで問題が無ければ、`--write`を付けて書き換えます。1つのファイルを書き換えたら、画面で見た目を確かめてからコミットし、次のファイルに進みます。機能の変更と同じコミットに混ぜないでください。

```bash
npx mui-migrate convert src/components/TaskList.tsx --write
```

自分の変更した行だけを検査するときは`check`を使います。問題が無ければ何も出ません。

```bash
npx mui-migrate check
```

## 出力の読み方

`audit`は、`sx`の場所を優先度の順に表にします。同梱の見本に実行すると、先頭は次のようになります。

```
sx: 22 か所（3 ファイル） HIGH 9 / MEDIUM 6 / LOW 7
直書きの色 7 / 直書きの長さ 9
```

続けて、次の表が出ます。端末には`|`で区切った文字として出ます。

| 優先度 | 場所 | 要素 | ループ | キー数 | 直書き |
|---|---|---|---|---|---|
| HIGH | sandbox/src/components/TaskList.tsx:13 | ListItem | 1 | 5 | 1 |
| MEDIUM | sandbox/src/components/StatusPanel.tsx:6 | Paper | 0 | 3 | 1 |
| LOW | sandbox/src/components/TaskList.tsx:7 | Box | 0 | 4 | 0 |

- 優先度：`HIGH`はループの中の`sx`で、`styled`にする対象です。`MEDIUM`はループの外で、直書きの値があるか、指定が5つ以上あるものです。`LOW`はそのままでよいことが多いものです
- 場所：ファイルと行の番号です
- ループ：`.map()`の何重目の中にあるかです。0はループの外です
- キー数：`sx`に書かれた指定（`p`、`color`など）の数です
- 直書き：テーマの値を使っていない色や長さの数です

`convert`は、変換前と変換後を`-`と`+`の行で並べ、最後にまとめと解説の場所を出します。

```
TaskList.tsx: styledにした2か所、sxのまま直した1か所（ドライラン。書き込むには --write）
  sxのまま8行目 <Typography>: typography: 'h6' → variant="h6"
  残した24行目 <Chip>: 変数 t を参照しています（props で受け取る形に直す必要があります）
  解説: ループの中のsxは、名前の付いたstyledの部品にする（…/rules/loop-sx-to-styled.md）  公式: https://mui.com/…
```

- 「styledにした」：ループの中の`sx`を、ファイルの末尾に作った`styled`の部品に移した数です。部品の名前（`TaskListListItem`など）は機械的に付くので、役割の名前に変えてください
- 「sxのまま直した」：`sx`は残し、値だけをテーマの書き方に直した箇所です
- 「残した」：自動では直せないので、人が決める箇所です。理由が1行で付きます。理由が「変数 … を参照しています」の箇所は、`convert`に`--props`を付けると移せるものがあります（条件で切り替わる値はpropsと`variants`に、文字列の値はCSS変数に移します）。移せる形と移せない形は、[ループの変数で変わる見た目は、propsかCSS変数で渡す](dynamic-sx-in-loop.md)にあります
- 「解説」：その直しに当たるページの場所と、根拠にしたMUI公式のページです

## 見た目が変わっていないか確かめる

自分のプロジェクトでは、書き換えたファイルを使っている画面を開き、ライトとダークの両方で、変換前と同じに見えるかを確かめます。マウスを載せたときの色（`&:hover`）も見ます。

同梱の見本で、変換の手順ごとに見た目が変わらないことを確かめた結果は、公開サイトの https://mui-migrate.netlify.app/#process で見られます。手元で撮り直すときは、リポジトリを`git clone https://github.com/BoxPistols/mui-migrate.git`で手元に置き、そのフォルダで次を実行して、http://localhost:5180/#process を開きます。

```bash
cd visual-test
npm ci
npx playwright install chromium
npm run compare
npm run dev
```

`npm run compare`は、見本を手順ごとにライト・ダーク、幅375pxと1280px、通常とマウスを載せた状態で撮り、1つ前の手順と画素単位で比べます。画面の上部の「直すつもりのない見た目の変化」が0件なら、意図しない変化はありません。直すつもりで変えた手順（ダークの色を直したときなど）は、変換前と変換後を並べて表示します。

## AIへの頼み方

プラグインを入れているときは、次のように頼めます。

- 自分の変更した行だけを直してもらう：`/mui-migrate:sx-fix`
- 既存のファイルを1つずつ移してもらう：`/mui-migrate:sx-migrate 1`（数は一度に移すファイルの数）。進み具合は`/mui-migrate:sx-migrate status`で見られます
- 直した理由を聞く：「このsxをstyledにしたのはなぜ？」「このコードの何が問題？」と聞くと、`sx-explain`のスキルが解説を読んで答えます

プラグインを入れていないときは、解説のファイルを読むよう指示してから頼みます。

```
mui-migrateのrules/start.mdの「使い分けの表」と、当たるrules/*.mdを読んでから、
src/components/TaskList.tsxのsxを直してください。
ループの中のsxはstyledに、1か所だけのsxはsxのまま残し、色と余白はテーマの値にしてください。
直した箇所ごとに、どの解説に当たるかと、MUI公式のURLを添えてください。
自動で決められない箇所（色をどのテーマの色にするかなど）は直さずに一覧にしてください。
```

AIの答えを受け取ったら、差分の行数が想定より多くないか（頼んでいない箇所まで変えていないか）と、ライトとダークで見た目が変わっていないかを確かめます。

## 言葉の意味

- 見本：mui-migrateに同梱した`sandbox/src/components`の3つのファイルです。`TaskList.tsx`はループの中の`sx`、`StatusPanel.tsx`は`palette.mode`の分岐、`SummaryCard.tsx`は`Box`に色と余白を直書きした`sx`の例です。自分のプロジェクトを触らずに試すためのものです。画面に出る文字は英語で書いています
- 画面：比較の画面（`visual-test`。公開サイトは https://mui-migrate.netlify.app/ 、手元では http://localhost:5180/ ）です。「MUIリセット」「変換の過程」「解説とQ&A」「速さの測定」のページがあります
- トークン：テーマに登録した値の名前です（`text.primary`、`divider`など）。直書きの値の代わりに使います
- variant（Typographyの属性）：文字の大きさと太さの組を選ぶ属性です（`<Typography variant="h6">`）
- variants（styledの中）：propsの値に応じて見た目を切り替える設定です（`variants: [{ props: { status: 'late' }, style: { ... } }]`）
- variants（テーマの中）：部品に名前の付いた見た目を登録する設定です（`components.MuiChip.variants`に登録し、`<Chip variant="status">`で選ぶ）

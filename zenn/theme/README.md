# テーマのキーの章

既定のテーマ（Material UI v9.6.0）のキーを、1つずつ説明する章の置き場所です。

| 場所 | 中身 |
| --- | --- |
| `keys.json` | 既定のテーマの全キー。既定値（ライトとダーク）、CSS変数の名前、そのキーを参照している部品。`node zenn/embed/scripts/theme-keys.mjs`で作り直す |
| `chapters/<章>.md` | 章の原稿。先頭に`title`を書く |
| `../embed/src/book/<章>/<名前>.tsx` | 章で見せるデモ。`zenn/embed/scripts/shoot.mjs`が描いて、画像（`zenn/reference/images/book/`）にする |

本への組み込みは`scripts/zenn-theme.mjs`が行います。

## 章の中で使える印

行の全体に、次の形で書きます。

| 印 | 出るもの |
| --- | --- |
| `{{keys palette.primary}}` | その下のキーの表（既定値のライトとダーク、CSS変数）。空白で区切って複数書ける |
| `{{colors palette.primary.main palette.primary.light}}` | 色の見本。ライトとダークの値を、それぞれの地の上に出す |
| `{{type h1 h2 h3}}` | 文字の見本（`typography`のバリアント） |
| `{{demo key-palette-primary/Usage}}` | デモを描いた見本とコード |
| `{{code reset-tutorial/theme.ts src/theme.ts}}` | `zenn/embed/src/book/`のファイルを、コードとしてそのまま出す。2つめは、コードの囲みに出すファイル名（省くとファイルの名前） |

## 章の書き方

手本は`chapters/key-palette-primary.md`です。

- 章の始めに、そのキーが何のためのものかを2〜3文で書き、`{{keys …}}`で一覧を出す
- 受け持つキーには、1つずつ見出しを立てる。見出しには、キーをコードとして書く（例: `` ## `palette.primary.main` ``）。`node scripts/zenn-theme.mjs coverage`は、この見出しを数える
- キーごとに、何を決める値か、既定値、どの部品のどこに出るか、変えると何が変わるかを書く
- 変え方は`createTheme()`のコードで示す。見た目が変わるものは、デモで見せる
- 型（TypeScriptの宣言）を章の終わりに載せる
- 部品の名前や値は、`zenn/embed/node_modules/@mui/material`（v9.6.0）のソースと`keys.json`で確かめてから書く。確かめられなかったことは書かない

## デモの書き方

- 1ファイルに1つ、既定のexportで部品を返す。propsは取らない
- 既定のexportの無い`.tsx`と`.ts`は、デモが読み込む部品として扱い、見本にしない（チュートリアルの画面とテーマ。章には`{{code …}}`で出す）
- 使えるパッケージは`zenn/embed/package.json`にあるものだけ
- 題材はタスクの一覧。画面に出る文字は英語にする
- 見本は動かない（JavaScriptが無い）ので、最初に描いた状態だけで伝わる内容にする。Dialog・Menu・Popover・Tooltipのように別の場所へ描く部品は、開いた状態でも見本に出ない
- 外の画像は読み込めない
- テーマを変えるデモは、`ThemeProvider`の中を`bgcolor: 'background.default'`と`color: 'text.primary'`を書いた箱で囲む。読んでいる画面がダークでも、箱の中はそのテーマの地の色と文字の色になる。`color`を書かないと、箱の直下の文字がページの文字色を継ぎ、ダークで読めなくなる（見本を作るときに、地の色とほとんど同じ色の文字を探して知らせる）
- Typographyの色は`color="textSecondary"`か、`styled`の中のテーマの値で書く。v9.6.0では`color="text.secondary"`のようなドットつきの値は、型は通るが色が当たらない（System propsが削除済み。`npm test`が検査する）
- 見本は幅700pxで読めるようにし、高さは500px以下に収める。比べるものは左右に並べ、いちばん外の要素に`width: '100%'`を書く
- 入力欄のラベルは、枠の中から浮き上がる形を使わない。ラベルは入力欄の外の上に置く。浮き上がるラベルを描いてよいのは、既定の見た目を説明する箇所だけ（見本の中に「既定」と分かる見出しを付ける）
  - 自分で`ThemeProvider`を持たないデモは、描く側（`zenn/embed/src/main.tsx`）が`label`のレシピを入れたテーマで描く。`<TextField label="…" />`のままでラベルが上に出る
  - 自分のテーマを入れ子にするデモには届かないので、`FormControl`・`FormLabel`・`OutlinedInput`で組むか、ラベルなしの`OutlinedInput`に`placeholder`と`aria-label`を付ける。MUIリセット全体を描く側のテーマには、`label`のレシピの設定を入れる
  - `variant="filled"`と`variant="standard"`は、variantそのものを説明する箇所のほかでは使わない
- 見本のコードは、この本が勧める書き方で書く（2026-12-10、利用者の指示）。使い分けは`rules/start.md`の「使い分けの表」のとおり
  - 見た目は、役目で名前を付けた`styled`の部品に書く（`TaskRow`、`Surface`、`Swatch`など）。定義は部品の関数の前に置く
  - `.map()`の中の要素に`sx`を書かない。行のデータで変わる見た目は、propsと`variants`か、CSS変数で渡す
  - 色・余白・角の丸さ・影はテーマの値で書く。並べ方は`Stack`や`Grid`のprops、文字の大きさはTypographyの`variant`で書く
  - `sx`は、1か所だけの指定1〜2個の調整に限る（`sx={{ mb: 2 }}`、いちばん外の`sx={{ width: '100%' }}`など）
  - `sx`のまま見せてよいのは、`sx`のキーを説明する章（`key-sx-*`）と、直す前の書き方を見せるデモだけ。直す前のデモは、見本の中の見出しかコメントでそう分かるようにし、`scripts/test/zenn.test.mjs`の`BEFORE_EXAMPLES`に足す
  - `node cli/mui-migrate.mjs audit zenn/embed/src/book`でHIGHとMEDIUMが出ないことを確かめる（`npm test`も検査する）
  - 公式ドキュメントの訳と公式のデモ（`zenn/reference/`）は原文のままにする
- 40行を超えるデモのコードは、本では折りたたんで出る（`scripts/zenn-theme.mjs`の`FOLD_LINES`）。本文で説明するコードは、章の中のコードの例として別に書く
- `cd zenn/embed && npm run typecheck`で型を確かめる

## 見本を作り直す

```bash
cd zenn/embed
npm run build                   # 公式のデモと、この本のデモをまとめてビルドする
node scripts/shoot.mjs book/    # この本のデモだけを撮り直す（引数なしで全部）
```

撮った画像は`zenn/reference/images/`に置き、撮れたデモの一覧と幅を`zenn/reference/images/index.json`に書きます。画像は幅700px・2倍の密度で撮り、章には幅を書いて元の大きさで出します。撮り直すと画像のファイルが書き換わるので、直したデモの章だけを引数で指定します。

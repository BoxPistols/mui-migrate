# テーマのキーの章

既定のテーマ（Material UI v9.6.0）のキーを、1つずつ説明する章の置き場所です。

| 場所 | 中身 |
| --- | --- |
| `keys.json` | 既定のテーマの全キー。既定値（ライトとダーク）、CSS変数の名前、そのキーを参照している部品。`node zenn/embed/scripts/theme-keys.mjs`で作り直す |
| `chapters/<章>.md` | 章の原稿。先頭に`title`を書く |
| `../embed/src/book/<章>/<名前>.tsx` | 章で見せるデモ。`zenn/embed/scripts/capture.mjs`が描いて、見本（`zenn/reference/embeds/book/`）にする |

本への組み込みは`scripts/zenn-theme.mjs`が行います。

## 章の中で使える印

行の全体に、次の形で書きます。

| 印 | 出るもの |
| --- | --- |
| `{{keys palette.primary}}` | その下のキーの表（既定値のライトとダーク、CSS変数）。空白で区切って複数書ける |
| `{{colors palette.primary.main palette.primary.light}}` | 色の見本。ライトとダークの値を、それぞれの地の上に出す |
| `{{type h1 h2 h3}}` | 文字の見本（`typography`のバリアント） |
| `{{demo key-palette-primary/Usage}}` | デモを描いた見本とコード |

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
- 使えるパッケージは`zenn/embed/package.json`にあるものだけ
- 題材はタスクの一覧。画面に出る文字は英語にする
- 見本は動かない（JavaScriptが無い）ので、最初に描いた状態だけで伝わる内容にする。Dialog・Menu・Popover・Tooltipのように別の場所へ描く部品は、開いた状態でも見本に出ない
- 外の画像は読み込めない
- テーマを変えるデモは、`ThemeProvider`の中を`bgcolor: 'background.default'`と`color: 'text.primary'`を書いた箱で囲む。読んでいる画面がダークでも、箱の中はそのテーマの地の色と文字の色になる。`color`を書かないと、箱の直下の文字がページの文字色を継ぎ、ダークで読めなくなる（見本を作るときに、地の色とほとんど同じ色の文字を探して知らせる）
- Typographyの色は`color="textSecondary"`か`sx={{ color: 'text.secondary' }}`で書く。v9.6.0では`color="text.secondary"`のようなドットつきの値は、型は通るが色が当たらない（System propsが削除済み。`npm test`が検査する）
- 見本は幅700pxで読めるようにし、高さは500px以下に収める。比べるものは左右に並べ、いちばん外の要素に`width: '100%'`を書く
- `cd zenn/embed && npm run typecheck`で型を確かめる

## 見本を作り直す

```bash
cd zenn/embed
npm run build                   # 公式のデモと、この本のデモをまとめてビルドする
node scripts/capture.mjs book/  # この本のデモだけを描き直す（引数なしで全部）
```

描いた画面は、Zennの埋め込みと同じ変換と同じ土台で描き直し、元の画面と画素ごとに比べます。合わないデモは見本にしません（`zenn/reference/embeds/index.json`に理由が残ります）。

# MUI公式ドキュメントの日本語訳

MUI公式のドキュメント（Material UI v9.6.0）の全ページを日本語に訳し、この本の注釈を足したものを置きます。原文は[mui/material-ui](https://github.com/mui/material-ui/tree/v9.6.0/docs/data/material)にあり、MITライセンスです。著作権表示と許諾文は`NOTICE.md`に置き、本にも載せます。

## フォルダ

- `upstream/pages.json`：原文の全ページの構成（見出し、デモの印、コード、リンク先、表の列）。原文の文章は入れていない。`node scripts/mui-reference.mjs snapshot`で作る
- `upstream/demos.json`：デモのコード（原文のリポジトリのファイルそのまま）。本を組み立てるときに、デモの印の位置へ入れる
- `embeds/`：デモを描いた見本（Zennの`html-embed`に入れるHTMLとCSS）と、その一覧の`index.json`。公式のデモと、この本で書いたデモ（`embeds/book/`）の両方が入る。`zenn/embed/`が作る
- `NOTICE.md`：原文の著作権表示と許諾文
- `ja/<id>.md`：訳。`<id>`は原文のファイルの場所から`.md`を除いたもの（例：`components/buttons/buttons`、`api/button`）

## 検査

```bash
node scripts/mui-reference.mjs check components/buttons/buttons   # 1ページ
node scripts/mui-reference.mjs check                              # 訳のあるページすべて
node scripts/mui-reference.mjs status                             # 区分ごとの進み具合
npx -p textlint-rule-ux-writing-dead-cliche dead-cliche check zenn/reference/ja/components/buttons/buttons.md
```

1つめは、訳が原文を省いていないかを構成で確かめます。見出しの数と順番、デモの印、コードのブロック、注意書きの種類、リンク先、インラインコードが原文と同じでなければ落ちます。最後のものは文章の検査です。

## 訳の決まり

### ファイルの形

先頭は次の4行にします。`original`は原文の最初の見出し（`#`の行）の文字をそのまま書きます。`title`は「日本語（English）」の形にし、コンポーネントやフックの名前は英語のまま先に書きます（例：`Button（ボタン）`、`useMediaQuery`）。

```
---
title: "Button（ボタン）"
original: "Button"
---
```

### 省かない

- 原文の段落、箇条書き、表、注意書きを、順番を変えずにすべて訳す。まとめたり、似た段落を1つにしたりしない
- 原文は1つの段落を数行に折り返している。訳は1段落を1行で書く
- 原文に無い説明を本文に足さない。足したいことは注釈に書く

### 変えないもの

- `{{"demo": ...}}`と`{{"component": ...}}`の行
- コードのブロック（中のコメントも訳さない）とインラインコード
- リンク先のURL（リンクの文字は訳す）
- HTMLのタグと属性（タグに挟まれた文は訳す。`<p class="description">`の中も訳す）
- 注意書きの種類（`:::info`、`:::warning`、`:::success`、`:::error`。中の文は訳す）

### 見出し

原文と同じ階層・同じ順番で、「日本語（原文の見出し）」と書きます。丸かっこは全角です。名前だけの見出し（`Props`、`useMediaQuery`など）は原文のままにします。

```
## 基本のボタン（Basic button）
```

### 文章

- です・ます調で、事実を平易に書く。原文にない比喩や決まり文句を足さない
- 太字（アスタリスク2つ）と斜体は使わない。原文の太字は、語を示すものなら「」で囲み、強調なら文で表す。絵文字は訳に入れない
- コードの外では、日本語と英数字やインラインコードの間に半角スペースを入れない（`Buttonコンポーネント`と書く）
- バージョンは「バージョン」と書く
- コンポーネントの名前（Button、TextFieldなど）は英語のまま書く

### 訳語

| 原文 | 訳 |
|---|---|
| component | コンポーネント |
| prop、props | prop、props |
| slot | スロット |
| theme、palette、breakpoint | テーマ、パレット、ブレークポイント |
| spacing、typography | スペーシング、タイポグラフィ |
| variant | バリアント（propの名前は`variant`） |
| elevation、ripple、transition | エレベーション、リップル、トランジション |
| controlled、uncontrolled | 制御された、非制御の |
| root element、wrapper | ルート要素、ラッパー |
| override、default | 上書き、既定（default valueは既定値） |
| customization、migration | カスタマイズ、移行 |
| deprecated、breaking change | 非推奨、破壊的変更 |
| hook、ref、render、callback | フック、ref、レンダー、コールバック |
| server-side rendering | サーバーサイドレンダリング |
| accessibility、screen reader、focus | アクセシビリティ、スクリーンリーダー、フォーカス |
| state | 状態（Reactのstateは`state`） |
| style、styling | スタイル、スタイルを当てる |

### 注釈

原文に無い説明は、`:::annot`から`:::`までのブロックに書きます。検査はこのブロックを除いて原文と比べ、本ではこの本の注釈として表示します。

```
:::annot
このページの要点
- Buttonには`text`・`contained`・`outlined`の3つのバリアントがあります
:::
```

- APIのページを除く各ページに、「このページの要点」を1つ置く。場所は、最初の説明の段落のあと（`{{"component": ...}}`の行があればその前）。そのページの内容から、3〜5項目で書く
- そのほかの注釈は「補足：」で始め、関係する段落の直後に置く。1ページに0〜4つ。書くのは、原文が前提にしている用語や仕組みの説明、同じことを扱うほかの公式ページへの案内、バージョンによる違いで公式のページに書かれているもの
- 公式のデモがこの本の勧める形と違うページ（Text Field・Select・Autocompleteのラベル）には、「補足：この本でのラベルの扱い」を、ページの要点の直後に置く。公式のデモは既定のテーマのまま描いていることと、この本の勧める形がどの章にあるかを書く
- 注釈に書くことは、公式のページかMUI v9.6.0の型で確かめる。確かめたページの名前を、文の最後に「（根拠：公式の〜のページ）」と書く。確かめられないことは書かない
- 注釈の中に、見出し、コードのブロック、`{{...}}`の行、注意書きを入れない

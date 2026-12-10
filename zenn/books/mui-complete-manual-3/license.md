---
title: "ライセンスと原文の出どころ"
---

## この本と原文の関係

「MUI完全日本語マニュアル」は4冊に分かれていて、この章はどの本にも同じ内容で入れています。4冊の「入門」「部品」「カスタマイズ」「ガイド」「連携」「実験的なAPI」「移行」「そのほか」の章は、MUIの公式ドキュメントを日本語に訳したものです。MUIの開発元が作成したものでも、承認したものでもありません。訳の誤りの責任は、訳者にあります。内容に食い違いがあるときは、英語の原文が正しい内容です。

## 原文の出どころ

| 項目 | 内容 |
|---|---|
| リポジトリ | [mui/material-ui](https://github.com/mui/material-ui) |
| バージョン | v9.6.0（コミット`595a6eb64f2c629d0bfaaad43aca86862e963d7c`） |
| 本文のページ | `docs/data/material`の下のMarkdown、154ページ |
| デモのコード | 同じフォルダのTypeScriptのファイル、633個 |
| APIリファレンス | 公式サイトのAPIのページ、143ページ（`https://llms.mui.com/material-ui/9.6.0/api/`から取得） |
| 取得した日 | 2026年12月10日 |

## 原文のライセンス

原文はMITライセンスで公開されています。MITライセンスは、ソフトウェアと、それに付くドキュメントのファイルを、複製、変更、公開、配布することを認めています。条件は、著作権表示と許諾の文を、複製したものに含めることです。次に、原文のリポジトリの`LICENSE`の全文を載せます。

```text
MIT License

Copyright (c) 2014 Call-Em-All

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 原文から変えたところ

- 英語を日本語に訳しました。見出しは「日本語（原文の見出し）」の形にしています
- 「【この本の注釈】」で始まる囲みを足しました。この囲みの中は原文に無い文です
- 原文の複数のページを1つの章にまとめ、部品の章の終わりにAPIリファレンスを載せました。長い章は、いくつかの章に分けています
- 公式サイトで動くデモが出る場所に、デモを描いた見本とコードを置きました。見本は、公式のコードをMaterial UI v9.6.0の既定のテーマで描き、その結果のHTMLとCSSを取り出したものです。Zennの埋め込みで表示できない要素（`button`、文字の入力欄など）は、同じ見た目の別の要素に置き換えています。JavaScriptは含まないので、見本は動きません
- デモの中の写真は、この本で用意した絵に置き換えました（写真はMITライセンスの対象と確かめられないため）
- デモのコードの長いデータの配列は先頭の3件だけにし、200行を超えるコードは載せていません
- 原文の太字と絵文字は使っていません
- 公式サイトの中のリンクは、この本の章か、公式サイトのURLに書き換えました

## MITライセンスの対象でないもの

- 「MUI」「Material UI」の名前とロゴは、MUIの開発元のものです。この本では、これらの名前を、訳した対象を示すためだけに使っています
- 画像と動画は、この本には写していません。公式サイトのURLを指しているだけです。スポンサーのロゴなど、第三者のものが含まれます
- MUI Storeで売られているテンプレートやデザインキットは、別のライセンスです。この本にそれらの中身は含まれません
- リンク先の外部のページ（Material Designの指針、W3Cの文書など）は、それぞれの権利者のものです

## 「早わかり」「テーマのキー」「見た目を書く場所」の章

この3つのまとまりと付録は、この本のために書いた文章です。部品の名前、propsの名前、既定の値は、MUIの公式ドキュメント（v9.6.0）で確かめて書いています。公式の文を引くときは、英語の原文と和訳を並べています。

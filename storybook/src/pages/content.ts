// 入口（Introduction）とAboutのページの文。日本語と英語を同じ順番で書く
import type { Locale } from "../globals";

// scripts/generate.mjsが書くsrc/generated/report.jsonのうち、ここで使うもの
export type Report = {
  muiVersion: string;
  docs: number;
  stories: number;
  demosInSource: number;
  excluded: { key: string; reason: { ja: string; en: string }; pages: string[] }[];
};

const STORYBOOK_VERSION = "11.0.3";
const ABOUT = "?path=/docs/about--docs";

export function introduction(locale: Locale, report: Report): string {
  if (locale === "en") {
    return `# MUI reference (unofficial)

This Storybook collects the official Material UI documentation (v${report.muiVersion}) so that every demo can be viewed as a working story, with the docs text in both Japanese and English. It accompanies the Japanese book "MUI完全日本語マニュアル" (MUI Complete Japanese Manual). It is not made or endorsed by the MUI team.

## Contents

- ${report.docs} docs pages, in the same order as the navigation of the official site (Getting started, Components, Component API, Customization, How-to guides, Integrations, Experimental APIs, Migration and more)
- ${report.stories} stories, one per official demo. "Show code" shows the source of the demo as published
- ${report.excluded.length} demos are not rendered. Each docs page says which and why, and the list is on the [About](${ABOUT}) page

## How to read

- Each page has "Docs" with the text and the demos in place. The demos are also listed one by one in the sidebar under the page
- Language (言語 / Language) in the toolbar switches the docs text between the Japanese translation and the original English text. The demo source code is the original in both cases
- Color scheme (配色 / Color scheme) switches the demos between light and dark, using MUI \`colorSchemes\` and CSS theme variables
- Theme (テーマ / Theme) switches between the default MUI theme and "Reset", which layers a flat and compact set of theme options on top of the default theme. Use it to compare every official demo with the reset theme
- Notes marked "Note from the Japanese edition" exist only in the Japanese text

## Versions

- Material UI ${report.muiVersion} (React 19)
- Storybook ${STORYBOOK_VERSION}

## License

The original documentation and demos are by the MUI team and contributors, under the MIT License. The copyright notice, the permission notice, and the list of changes are on the [About](${ABOUT}) page.
`;
  }
  return `# MUIリファレンス（非公式）

このStorybookは、Material UIの公式ドキュメント（v${report.muiVersion}）のデモをすべて動く形で見られるようにし、解説を日本語と英語の両方で読めるようにしたものです。本「MUI完全日本語マニュアル」に付随します。MUIの開発元が作成したものでも、承認したものでもありません。

## 収めたもの

- Docsのページ${report.docs}件。並びは公式サイトのナビと同じです（Getting started、Components、Component API、Customization、How-to guides、Integrations、Experimental APIs、Migrationなど）
- ストーリー${report.stories}件。公式のデモ1つにつき1つです。「Show code」で、公式のデモのコードをそのまま表示します
- 描いていないデモが${report.excluded.length}件あります。どのデモをなぜ外したかは、各ページのその位置と[About](${ABOUT})のページに書いてあります

## 見方

- ページごとに「Docs」があり、本文の中のデモの位置にそのデモを置いています。サイドバーには、ページの下にデモを1つずつ並べています
- ツールバーの「言語 / Language」で、本文を日本語訳と英語の原文で切り替えます。デモのコードはどちらでも原文のままです
- 「配色 / Color scheme」で、デモをライトとダークで切り替えます。MUIの\`colorSchemes\`とCSSテーマ変数を使っています
- 「テーマ / Theme」で、MUIの既定のテーマと「リセット」を切り替えます。リセットは、既定のテーマに、見た目をフラットでコンパクトにする設定を重ねたものです。公式のすべてのデモを、リセットしたテーマで見比べられます
- 「この本の注釈」の囲みは、日本語訳にだけあります

## バージョン

- Material UI ${report.muiVersion}（React 19）
- Storybook ${STORYBOOK_VERSION}

## ライセンス

原文とデモは、MUIの開発元と貢献者によるもので、MITライセンスです。著作権表示と許諾の文、原文から変えたところは[About](${ABOUT})のページにあります。
`;
}

const MIT = `\`\`\`text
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
\`\`\``;

function excludedTable(report: Report, locale: Locale): string {
  const head = locale === "en" ? "| Demo | Page | Reason |\n|---|---|---|" : "| デモ | ページ | 理由 |\n|---|---|---|";
  const rows = report.excluded.map((e) => {
    return `| \`${e.key}\` | \`${e.pages.join(", ")}\` | ${e.reason[locale]} |`;
  });
  return [head, ...rows].join("\n");
}

export function about(locale: Locale, report: Report): string {
  if (locale === "en") {
    return `# About

This Storybook is unofficial. It is not made or endorsed by the MUI team. "MUI" and "Material UI" names and logos belong to the MUI team.

## Sources

- Repository: https://github.com/mui/material-ui
- Version: v${report.muiVersion} (commit \`595a6eb64f2c629d0bfaaad43aca86862e963d7c\`)
- Docs text: Markdown files under \`docs/data/material\`
- Demos: the demo source files in the same folders (${report.demosInSource} files)
- API reference: https://llms.mui.com/material-ui/${report.muiVersion}/api/
- Japanese translation: translated for the book "MUI完全日本語マニュアル", with added notes

## Changes from the original

- The docs text is shown in a Japanese translation. Notes added by the Japanese edition are marked "Note from the Japanese edition"
- Components that exist only on the official site (\`{{"component": …}}\` markers, such as the list of related APIs) are left out
- Demos that import modules available only inside the official site are not rendered (list below)
- Links to pages in this Storybook point to the page here. Other links, images and videos point to https://mui.com
- Code shown in tabs on the official site (\`<codeblock>\`) is listed one block after another
- HTML in the text is limited to common tags (paragraph, image, details and similar). Other tags are shown as text
- API pages: the heading links and the "View:table" lines of llms.mui.com are removed
- Demos are rendered with the MUI default theme with \`colorSchemes\` and CSS theme variables. The "Reset" theme is a configuration of this repository, not part of MUI
- The demo source code is not changed

## Demos not rendered

${excludedTable(report, locale)}

## License of the original

The original documentation and demos are under the MIT License. The full text of the \`LICENSE\` file of the original repository:

${MIT}

Images, videos, the MUI Store templates and design kits are not included.
`;
  }
  return `# About

このStorybookは非公式のものです。MUIの開発元が作成したものでも、承認したものでもありません。「MUI」「Material UI」の名前とロゴは、MUIの開発元のものです。

## 出どころ

- リポジトリ: https://github.com/mui/material-ui
- バージョン: v${report.muiVersion}（コミット\`595a6eb64f2c629d0bfaaad43aca86862e963d7c\`）
- 本文: \`docs/data/material\`の下のMarkdown
- デモ: 同じフォルダのデモのファイル（${report.demosInSource}個）
- APIリファレンス: https://llms.mui.com/material-ui/${report.muiVersion}/api/
- 日本語訳: 本「MUI完全日本語マニュアル」のために訳し、注釈を足したもの

## 原文から変えたところ

- 本文を日本語に訳して表示します。この本で足した注釈は「この本の注釈」の囲みで示します
- 公式サイトの中だけにある部品（\`{{"component": …}}\`の印。関連するAPIの一覧など）は外しました
- 公式サイトの中だけにある部品を読み込むデモは描いていません（下の一覧）
- このStorybookにあるページへのリンクは、このStorybookのページに向けました。それ以外のリンク、画像、動画は https://mui.com を指します
- 公式サイトでタブで切り替えるコード（\`<codeblock>\`）は、順に並べました
- 本文の中のHTMLは、よく使うタグ（段落、画像、折りたたみなど）だけを使い、それ以外は文字として表示します
- APIのページ: llms.mui.comの見出しのリンクと「View:table」の行を外しました
- デモは、MUIの既定のテーマ（\`colorSchemes\`とCSSテーマ変数）で描きます。「リセット」のテーマはこのリポジトリの設定で、MUIのものではありません
- デモのコードは変えていません

## 描いていないデモ

${excludedTable(report, locale)}

## 原文のライセンス

原文とデモはMITライセンスです。原文のリポジトリの\`LICENSE\`の全文を次に載せます。

${MIT}

画像、動画、MUI Storeのテンプレートとデザインキットは含みません。
`;
}

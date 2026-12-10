# MUIリファレンスのStorybook（非公式）

Material UI v9.6.0の公式ドキュメントのデモを、1つずつ動く形で見られるようにしたStorybookです。各ページの解説（Docs）は、日本語訳と英語の原文をツールバーで切り替えて読めます。本「MUI完全日本語マニュアル」に付随します。MUIの開発元が作成したものでも、承認したものでもありません。

## 使い方

```bash
cd storybook
npm install --cache "$TMPDIR/npm-cache"
npm run fetch-upstream    # 英語の原文を .cache/ に取得する（初回だけ。取得済みのものは取得し直さない）
npm run generate          # 材料から src/generated/ にストーリーとDocsを作る
npm run storybook         # 開発用のサーバー（http://localhost:6006/）
npm run build-storybook   # 静的サイトを storybook-static/ に書き出す
npm run smoke             # 書き出したサイトをヘッドレスのブラウザで開き、ページごとのエラーを数える
npm run typecheck         # 手で書いたコード（.storybook と src のうち generated 以外）の型を検査する
```

`npm run generate -- --only components/buttons/buttons,api/button`のように、ページのidを指定すると、そのページだけを作ります（仕組みを試すとき）。

検査は、次のように配色や言語を変えても実行できます。結果は`.cache/smoke-*.json`に残ります。

```bash
node scripts/smoke.mjs --globals "locale:en;scheme:dark;theme:reset"
node scripts/smoke.mjs --stories    # Docsでなく、ストーリーを1つずつ開く
```

検査はPlaywrightのChromiumを使います。静的ファイルはポートを待ち受けずに`context.route`で配ります。サンドボックスの中ではChromiumの起動そのものが止められるので、サンドボックスの外で実行します。

## 見方

- サイドバーの並びは、公式サイトのナビと同じです（Getting started、Components（Inputs、Data display、Feedback、Surfaces、Navigation、Layout、Utils、Lab）、Component API、Customization、How-to guides、Integrations、Experimental APIs、Migration、Discover more、Design resources）。ナビに無いテンプレートのREADMEは、Templatesのページの後ろに置きます
- ページごとに「Docs」があり、本文の中のデモの位置にそのデモを置きます。デモにはページの下にストーリーが1つずつあり、名前はデモの名前です。「Show code」は、公式のデモのコードをそのまま表示します
- ツールバーの3つ
  - 言語 / Language: Docsの本文を日本語訳と英語の原文で切り替える
  - 配色 / Color scheme: デモとDocsをライトとダークで切り替える（MUIの`colorSchemes`とCSSテーマ変数）
  - テーマ / Theme: MUIの既定のテーマと「リセット」（`../modern/recipes.mjs`の`buildOptions()`を重ねたテーマ）を切り替える

## 仕組み

- `scripts/fetch-upstream.mjs`: 英語の原文を`.cache/upstream/<コミット>/`に置く。本文とナビ（`pages.ts`、`pagesApi.js`、`translations.json`）はmui/material-uiのv9.6.0のコミットから、APIのページは`https://llms.mui.com/material-ui/9.6.0/api/`から取得する。同じコミットの写しが手元にあれば（環境変数`MUI_LOCAL_REPO`）そこから写す
- `scripts/generate.mjs`: 次のものを`src/generated/`に作る。生成先を消してから決まった順番で書くので、何度実行しても同じ結果になる
  - `demos/`: デモのコード（`zenn/reference/upstream/demos.json`）と、デモが相対パスで読む補助のファイル（`demo-support.json`）。デモの選び方は`zenn/embed/scripts/extract.mjs`の`loadDemos()`をそのまま使う
  - `pages/NNNN-<id>.stories.tsx`: 公式のページごとのCSF。デモ1つがストーリー1つ。番号は公式のナビの順で、サイドバーはこの順に並ぶ
  - `pages/NNNN-<id>.mdx`: ページのDocs。`RefPage`を置くだけで、本文は書かない
  - `content/NNNN-<id>.json`: 本文。日本語と英語のそれぞれを、Markdownの文字列・デモ・囲みの並びにしたもの
  - `report.json`: ページ、ストーリー、外したデモの一覧
- `src/docs/RefPage.tsx`: 本文のMarkdownの文字列を、Storybookの`Markdown`ブロック（markdown-to-jsx）に渡して描き、デモの位置にそのストーリーの`Canvas`を置く。本文をMDXに直接書かないのは、MDXが`{`や`<`を式やJSXとして読み、変換を誤るのを避けるため
- `src/globals.ts`: ツールバーの値を、Docsの本文の部品からも読めるようにする（プレビューのチャンネルの`SET_GLOBALS`と`GLOBALS_UPDATED`を聞く）
- `.storybook/preview.tsx`: ツールバーの3つと、デモをMUIのテーマで包むdecorator

### 言語の切り替えの方式

ツールバーの「言語 / Language」で、同じDocsのページの本文が切り替わる方式にしました。生成のときに日本語と英語の両方の本文をJSONに入れ、`RefPage`がツールバーの値に合わせて片方を描きます。サイドバーを言語で2つの木に分ける方式に比べて、ストーリーとDocsの数が倍にならず、同じページのまま言語を見比べられるためです。サイドバーの名前は、公式サイトのナビと同じ英語のままです。ツールバーの名前と項目は「言語 / Language」のように両方の言語で書きます。

### 本文の変換

- `{{"demo": …}}`の印の位置にデモを置く。`{{"component": …}}`の印（公式サイトの中だけの部品）は外す
- `:::info`、`:::success`、`:::warning`、`:::error`、`:::annot`（この本の注釈）の囲みは、それぞれ見分けられる枠にし、先頭に種類の名前（情報、ヒント、注意、警告、この本の注釈）を出す
- リンク先: このStorybookにあるページはそのページへ、それ以外のリンクと画像は`https://mui.com`へ向ける
- 生のHTMLは決めたタグ（`p`、`img`、`details`など）だけを残し、それ以外の`<`は文字として出す（表の中の`<CircularProgress />`など）
- 表の型の列にある`'a'| 'b'`の`|`は、列の区切りと見分けられるように`\|`にする
- 見出しには公式サイトと同じidを付け、ページの中のリンク（`#classes`など）が効くようにする
- 公式サイトがiframeで見せるデモ（`"iframe": true`）は、高さを決めた枠の中に描く。Storybookのiframeの描き方（`docs.story.inline: false`）は、ツールバーの値を既定から変えるとプレビューの読み込みを繰り返したので使わない

## 描いていないデモ

`npm run generate`のログと`src/generated/report.json`に、外したデモと理由を出します。各ページのその位置と、Storybookの中の「About」のページにも出します。いまは次の15件です。

| デモ | 理由 |
|---|---|
| components/badges/BadgeAlignment | 公式サイトの中だけにある部品（@mui/internal-core-docsまたはdocs/）を読み込むため |
| components/chips/ChipsPlayground | 同上 |
| components/grid/InteractiveGrid | 同上 |
| components/grid/SpacingGrid | 同上 |
| components/material-icons/SearchIcons | 同上 |
| components/popover/AnchorPlayground | 同上 |
| components/popper/ScrollPlayground | 同上 |
| components/stack/InteractiveStack | 同上 |
| customization/color/ColorTool | 同上 |
| customization/default-theme/DefaultTheme | 同上 |
| customization/density/DensityTool | 同上 |
| getting-started/supported-components/MaterialUIComponents | 同上 |
| getting-started/versions/LatestVersions | 同上 |
| getting-started/versions/ReleasedVersions | 同上 |
| customization/typography/ResponsiveFontSizesChart | パッケージが公開していないモジュール（@mui/material/styles/cssUtils）を読み込み、ビルドで落ちるため |

ビルドや実行のときに落ちるデモを外すときは、`scripts/excluded-demos.json`に、デモのidと日本語・英語の理由を書きます。

## 材料の出どころ

| 材料 | 場所 |
|---|---|
| デモのコード | `../zenn/reference/upstream/demos.json`、`demo-support.json` |
| ページの構成とURL | `../zenn/reference/upstream/pages.json`、`urls.json` |
| 日本語訳 | `../zenn/reference/ja/<id>.md`（本文154ページ、API143ページ） |
| 英語の原文（本文、ナビ） | https://github.com/mui/material-ui のv9.6.0（コミット`595a6eb64f2c629d0bfaaad43aca86862e963d7c`）の`docs/data/material/`と`docs/translations/translations.json`。`.cache/`に取得する |
| 英語の原文（API） | https://llms.mui.com/material-ui/9.6.0/api/ 。`.cache/`に取得する |
| リセットのテーマ | `../modern/recipes.mjs`の`buildOptions()`（読み込むだけ） |
| パッケージのバージョン | `../zenn/embed/package.json`と同じ（React 19、@mui/material 9.6.0ほか）。Storybookは11.0.3 |

生成物、取得した原文、ビルドの出力、`node_modules`は`.gitignore`で外しています。

## ライセンス

原文とデモは、MUIの開発元と貢献者によるもので、MITライセンスです。原文のリポジトリの`LICENSE`の全文を次に載せます。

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

「MUI」「Material UI」の名前とロゴは、MUIの開発元のものです。画像と動画は写さず、公式サイトのURLを指しています。MUI Storeのテンプレートとデザインキットは含みません。

### 原文から変えたところ

- 本文を日本語に訳して表示します（訳は`../zenn/reference/ja/`）。この本で足した注釈は「この本の注釈」の囲みで示します
- 公式サイトの中だけにある部品（`{{"component": …}}`の印）と、それを使うデモを外しました
- リンク先、生のHTML、表の`|`、タブで切り替えるコード（`<codeblock>`）を、上の「本文の変換」のとおりに変えました
- APIのページの英語は、llms.mui.comの見出しのリンクと「View:table」の行を外しました
- デモのコードは変えていません

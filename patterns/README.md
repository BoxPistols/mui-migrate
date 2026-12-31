# patterns（業務画面の型と状態）

業務画面の「型 × 状態 × 画面幅」をまとめたStorybookです。色や文字の一覧ではなく、崩れやすい状態の決め方を扱います。見本データはすべて架空です。

![ダッシュボードに多すぎるデータを入れたとき。左から取り決め、PC、スマホ](docs/dashboard-overflow.png)

## 使い方
```bash
cd patterns
npm install
npm run storybook      # http://localhost:6007
```
各型の「状態の一覧」が、デザイナーとエンジニアが一緒に見るページです。

## ファイルの役割
| ファイル | 役割 |
|---|---|
| `src/spec.ts` | 取り決め。状態ごとに「出る条件・見せるもの・次の操作」を書く。Storybookの説明はここから作る |
| `src/Tokens.tsx` | デザイントークンの一覧。値はテーマから読む |
| `src/fixtures.tsx` | 状態ごとの見本データ（null、0件、過剰に多い、長い文字） |
| `src/patterns/` | 画面の実装 |
| `src/theme.ts` | `../sandbox/src/theme.ts` の色と文字に、MUIリセットの9つのレシピ（`../modern/recipes.mjs`）を全部重ねる。ボタンと入力欄の高さは32px、角丸は4px、入力の文字は14px（指で操作する端末は16px） |

## 検査
```bash
npm run build && npm run check   # 全状態を320・375・768・1280px × ライト/ダークで開き、はみ出し・切れ・動くラベル・大きすぎる部品（高さ36px超、角丸6px超）・12px未満の文字・エラー・アクセシビリティの違反を探す
npm test                         # 数の丸めと、確認用の配信
npm run typecheck
node ../cli/mui-migrate.mjs audit src   # ループの中のsxが0件であること
```
Chromiumが無いときは `npx playwright install chromium` を先に実行します。

部品1つずつの見本は [../storybook](../storybook) にあります。ここで扱うのは、部品を組み合わせた画面です。

`docs/`の画像は`npm run capture`で撮り直します。撮影の前に、自動で組み立て直します。

## Figmaで見る
Figmaは、このStorybookを表示するだけの場所です。原本はこのリポジトリで、直すときは必ずこちらを直します。Figmaで変えた内容は、次に実行したときに原本どおりに戻ります。

写す作業はClaudeが行います。手順は [CLAUDE.md](CLAUDE.md) にあります。ブラウザで開いたFigmaの中で [`scripts/figma-run.js`](scripts/figma-run.js) を動かすので、プラグインの読み込みや実行は要りません。

手で動かすこともできます。FigmaデスクトップアプリのPlugins > Development > Import plugin from manifest… で `figma-plugin/manifest.json` を選び、名前が「MUI Theme Catalog」で始まるファイルで実行します。

実行するたびに、ブランチ [`figma-mirror`](https://github.com/BoxPistols/mui-migrate/tree/figma-mirror) の `mirror.json` を取ってきて、「Storybook（自動生成・編集しない）」ページをまるごと描き直します。写すのは「はじめに」の2ページと4つの「状態の一覧」で、それぞれライトとダークがあります。テーマの色・余白・角丸・文字・影は、Figmaの変数とスタイルにも入れます。プラグインは色や大きさを決めません。

- 取得できないときや書体（IBM Plex Sans JP、IBM Plex Mono）が無いときは、何も変えずに止まります
- 人が足した物は消しません。写しの中に置かれていた物は「手で足した物（退避）」ページへ移します
- 文字は1行ずつの層で、位置と幅をブラウザの実測に合わせます。文字の輪郭のなめらかさは、描画エンジンが違うため完全には同じになりません

### 写しのデータ
`mirror.json` は、`main` が変わるたびにCI（`.github/workflows/figma-mirror.yml`）が作って、ブランチ `figma-mirror` に置きます。作り直しもコミットも要りません。手元で確かめるときだけ、次を実行します。
```bash
npm run mirror   # 組み立て → 写す → Storybookと画素で比べる → Figmaの模型で動かす
```

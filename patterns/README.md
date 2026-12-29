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
| `src/spec.ts` | 取り決め。状態ごとに「出る条件・見せるもの・次の操作」を書く。StorybookとFigmaの説明はここから作る |
| `src/fixtures.tsx` | 状態ごとの見本データ（null、0件、過剰に多い、長い文字） |
| `src/patterns/` | 画面の実装 |
| `src/theme.ts` | `../sandbox/src/theme.ts` に、入力欄のラベルを枠の外の上に固定する `label` のレシピ（`../modern/recipes.mjs`）を重ねる。色や文字を直すときは `../sandbox/src/theme.ts` を直す |

## 検査
```bash
npm run build && npm run check   # 全状態を320・375・768・1280px × ライト/ダークで開き、はみ出し・切れ・動くラベル・12px未満の文字・エラー・アクセシビリティの違反を探す
npm test                         # 数の丸めと、Figmaプラグインの模型での動作
npm run typecheck
node ../cli/mui-migrate.mjs audit src   # ループの中のsxが0件であること
```
Chromiumが無いときは `npx playwright install chromium` を先に実行します。

部品1つずつの見本は [../storybook](../storybook) にあります。ここで扱うのは、部品を組み合わせた画面です。

`docs/`の画像は`npm run capture`で撮り直します。撮影とFigma用の書き出しは、先に自動で組み立て直します。

## Figmaへの反映
1. `npm run build:plugin` で `figma-plugin/` を作る（同梱済み）
2. FigmaデスクトップアプリのPlugins > Development > Import plugin from manifest… で `figma-plugin/manifest.json` を選ぶ
3. 名前が「MUI Theme Catalog」で始まるファイルの、画面を取り込んだページで実行する

変数・文字・影をテーマに合わせ、取り込んだ画面を「画面の型 × 状態」ページへ並べます。並べ替えは最初の1回だけです。画面そのものの取り込みは `npm run export:figma` のHTMLをFigma MCPの `html_to_figma` に渡します。動くラベルが残っている画面があると、書き出しは止まります。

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
| `src/theme.ts` | `../sandbox/src/theme.ts` の色と文字に、MUIリセットの9つのレシピ（`../modern/recipes.mjs`）を全部重ねる。ボタンと入力欄の高さは32px、角丸は4px、入力の文字は14px（指で操作する端末は16px） |

## 検査
```bash
npm run build && npm run check   # 全状態を320・375・768・1280px × ライト/ダークで開き、はみ出し・切れ・動くラベル・大きすぎる部品（高さ36px超、角丸6px超）・12px未満の文字・エラー・アクセシビリティの違反を探す
npm test                         # 数の丸めと、Figmaプラグインの模型での動作
npm run typecheck
node ../cli/mui-migrate.mjs audit src   # ループの中のsxが0件であること
```
Chromiumが無いときは `npx playwright install chromium` を先に実行します。

部品1つずつの見本は [../storybook](../storybook) にあります。ここで扱うのは、部品を組み合わせた画面です。

`docs/`の画像は`npm run capture`で撮り直します。撮影の前に、自動で組み立て直します。

## Figmaへの反映
1. FigmaデスクトップアプリのPlugins > Development > Import plugin from manifest… で `figma-plugin/manifest.json` を選ぶ
2. 名前が「MUI Theme Catalog」で始まるファイルを開いて実行する

変数・文字・影をテーマに合わせ、45枚の画面を描いて「画面の型 × 状態」ページへ並べます。外部のサービスは使いません。実行したときに開いているページの直下に同じ名前の画面があれば、消さずに「旧い画面（消してよい）」ページへ移します。ほかのページや、枠の中に入っている画面には触りません。

画面やテーマを直したら、`npm run build:plugin` で作り直します。Figmaでは「画面の型 × 状態」ページの名前を変えるか消してから、もう一度実行します。名前を変えれば前の画面はそのページに残り、消せば前の画面も消えます。画面は文字・枠・アイコンの層で描くので、オートレイアウトは入りません。

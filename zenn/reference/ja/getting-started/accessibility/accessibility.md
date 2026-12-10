---
title: "アクセシビリティ適合性レポート（Accessibility conformance report）"
original: "Accessibility conformance report"
---

# アクセシビリティ適合性レポート（Accessibility conformance report）

<p class="description">Material UIのコンポーネントがWCAG 2.2のレベルAとAAにどの程度適合しているかを、調達やアクセシビリティの審査で使うVPATの用語で報告します。</p>

:::annot
このページの要点
- 評価済みの13のコンポーネントについて、WCAG 2.2のレベルAとAAへの適合をVPATの用語で示した自己評価です
- レベルAとAAの基準で「サポートしない」と評価されたものはありません。「部分的にサポート」は5つの課題によるものです
- キーボードのフォーカスの表示は、テーマの`focusVisible`を有効にすると改善できます
- 外部の監査と支援技術での検査はまだ行われておらず、Select・Dialogなど多くのコンポーネントは評価の対象外です
:::

:::warning
草案で、対象は一部です。このレポートが扱うのはこれまでに評価した13のコンポーネントで、ライブラリ全体ではありません。外部の監査人によるレビューは受けておらず、支援技術を使った検査もまだ行っていません。調達の判断の根拠にする前に、[範囲と制約](#scope-and-limitations)を読んでください。
:::

## このレポートについて（About this report）

これはVoluntary Product Accessibility Template（VPAT®）の形式のレポートです。[Information Technology Industry Council](https://www.itic.org/policy/accessibility/vpat)が定めた適合性の用語を使い、Material UIが[Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)のレベルAとAAをどこまで満たしているかを示します。

各コンポーネントは、それぞれのレポートの中で達成基準ごとに評価されています。レポートはソースコードの隣の`packages/mui-material/src/<Component>/accessibility.md`に置いてあります。それぞれのレポートには、達成基準ごとに、評価の理由、責任の分担、再現できる手動の検査の手順が書かれています。下の表はそれらをまとめたものです。詳しくは各コンポーネントのリンクを開いてください。

:::annot
補足：VPATは、製品がアクセシビリティの基準をどの程度満たすかを記入するための書式で、米国の情報技術産業協議会（ITI）が公開しています。WCAGはW3Cが定めるウェブコンテンツのアクセシビリティの指針で、達成基準ごとにレベルA・AA・AAAがあります（根拠：公式のAccessibility conformance reportのページ）。
:::

<!-- scorecard-about:start -->

| 項目 | 値 |
| :---------------- | :------------------------------------------------------------ |
| 製品 | Material UI（`@mui/material`） |
| 製品の種類 | Reactのコンポーネントライブラリ（ソフトウェア） |
| 評価したバージョン | `@mui/material` v9.6.0 |
| 提供者 | MUI |
| 適用した基準 | WCAG 2.2のレベルAとAA |
| レポートの種類 | 自己評価。ソースコードと一緒に管理するドキュメントとして公開 |

<!-- scorecard-about:end -->

## コンポーネントごとの適合性（Conformance by component）

各行は、そのコンポーネントに「適用される」達成基準だけを数えています。適用されない（Not Applicable）基準は除いています。レベルは[累積的](https://www.w3.org/WAI/WCAG2AA-Conformance)で、AAはAのすべてを含みます。

- Rated（評価数）：適用されるレベルAとAAの達成基準の数。
- Verified（検証済み）：検査か、記録されたレビューで確かめた達成基準。残りはソースコードから評価したもので、まだ確かめ直していません。コンポーネントのレポートでは🚩の印が付いています。この印は根拠の強さについてのもので、適合しているかどうかを示すものではありません。
- Automated（自動）：決定的な検査だけで証明できる達成基準。このため、気づかないうちに後退することがありません。

<!-- scorecard:start -->

| コンポーネント | レベルA | レベルAA | 評価数 | ✅ サポート | ⚠️ 部分的にサポート | 検証済み | 自動 |
| :------------------------------------------------------------------------------------------------------------------------------- | ------: | -------: | ----: | ----------: | --------------------: | -------: | --------: |
| [Accordion](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Accordion/accessibility.md) | 11 | 8 | 19 | 19 | 0 | 16/19 | 9 |
| [AccordionSummary](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/AccordionSummary/accessibility.md) | 13 | 11 | 24 | 23 | 1 | 21/24 | 11 |
| [Avatar](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Avatar/accessibility.md) | 5 | 6 | 11 | 9 | 2 | 6/11 | 2 |
| [Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md) | 15 | 12 | 27 | 24 | 3 | 20/27 | 11 |
| [Checkbox](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Checkbox/accessibility.md) | 14 | 11 | 25 | 24 | 1 | 22/25 | 11 |
| [CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md) | 6 | 5 | 11 | 8 | 3 | 6/11 | 1 |
| [LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md) | 6 | 5 | 11 | 8 | 3 | 6/11 | 1 |
| [Radio](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Radio/accessibility.md) | 14 | 11 | 25 | 24 | 1 | 23/25 | 11 |
| [RadioGroup](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/RadioGroup/accessibility.md) | 6 | 1 | 7 | 7 | 0 | 4/7 | 2 |
| [Switch](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Switch/accessibility.md) | 14 | 11 | 25 | 24 | 1 | 23/25 | 11 |
| [TextField](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/accessibility.md) | 14 | 14 | 28 | 25 | 3 | 24/28 | 12 |
| [ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md) | 13 | 11 | 24 | 21 | 3 | 22/24 | 11 |
| [ToggleButtonGroup](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButtonGroup/accessibility.md) | 2 | 2 | 4 | 4 | 0 | 3/4 | 1 |

<!-- scorecard:end -->

<!-- scorecard-rollup:start -->

レベルAとAAのどの達成基準についても、❌「サポートしない」と評価されたコンポーネントはありません。

ライブラリ全体にまとめると（各達成基準には、評価したコンポーネントのうち最も低い評価を当てます）、32の達成基準が対象になり、その内訳は「サポート」が27、「部分的にサポート」が5、「サポートしない」が0です。

<!-- scorecard-rollup:end -->

どの行にも現れないレベルAとAAの達成基準は、ページやアプリケーションの単位で適用されるもので、アプリケーションの側の責任です。たとえば[2.4.1（ブロックスキップ）](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks)、[3.1.1（ページの言語）](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page)、[1.2.x（時間依存メディア）](https://www.w3.org/TR/WCAG22/#time-based-media)の一連の基準がこれに当たります。

## 評価の読み方（How to read the ratings）

| 記号 | 用語 | 意味 |
| :----- | :----------------- | :---------------------------------------------- |
| ✅ | サポート（Supports） | 満たしており、既知の不具合はない。 |
| ⚠️ | 部分的にサポート（Partially Supports） | 一部の機能が達成基準を満たしていない。 |
| ❌ | サポートしない（Does Not Support） | ほとんどの機能が達成基準を満たしていない。 |
| ➖ | 該当なし（Not Applicable） | その達成基準はこのコンポーネントには適用されない。 |

コンポーネントのレポートの各達成基準には、それを満たす責任が誰にあるかも記録されています。●はコンポーネント、◐はドキュメントのとおりに使った場合に分担、○は実装と周りのコンテンツしだいで利用者の側です。この区別は、アプリケーションよりもコンポーネントライブラリにとって重要で、レポートは達成基準ごとにこれを示しています。

:::info
Material UIで作ったアプリケーションが、自動的にアクセシブルになるわけではありません。Material UIが提供するのはアクセシブルな部品です。完成した製品がWCAGを満たすようにする責任は、それを作るチームにあります。
:::

## 既知の課題（Known gaps）

⚠️の評価はすべて、次の5つの課題によるものです。そのうち2つは、いまでもテーマで直せます。

<!-- scorecard-gaps:start -->

| 課題 | 達成基準 | 影響を受けるもの | 回避策 |
| :------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------- |
| 既定では、キーボードのフォーカスの表示がリップルか背景の色合いで、コントラストは検査されていない | [1.4.11（非テキストのコントラスト）](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | [AccordionSummary](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/AccordionSummary/accessibility.md)<br />[Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md)<br />[Checkbox](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Checkbox/accessibility.md)<br />[Radio](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Radio/accessibility.md)<br />[Switch](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Switch/accessibility.md)<br />[ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md) | テーマで`focusVisible`を有効にする（下を参照） |
| 既定のパレットの一部の色が、コントラストの最低値に届かない | [1.4.3（コントラスト・最低限）](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)<br />[1.4.11（非テキストのコントラスト）](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | [Avatar](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Avatar/accessibility.md)<br />[Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md)<br />[CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md)（`enableTrackSlot`を指定した`warning`）<br />[LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md)<br />[Switch](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Switch/accessibility.md)<br />[TextField](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/accessibility.md)<br />[ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md) | 該当するパレットの値を上書きする |
| 色の付いたToggle Buttonの選択状態が、ほぼ色相だけで伝えられる | [1.4.1（色の使用）](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | [ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md)（`primary`、`error`、`info`、`success`） | 選択状態に、アイコンなど色以外の手がかりを足す |
| 動的な状態の変化が読み上げられない | [4.1.3（ステータスメッセージ）](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | [Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md)（`loading`）<br />[CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md)<br />[LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md)<br />[TextField](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/accessibility.md)（エラー） | 独自の`aria-live`の領域を並べてレンダーする |
| 終わりのないアニメーションを一時停止できない | [2.2.2（一時停止、停止、非表示）](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | [CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md)（`indeterminate`）<br />[LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md)（`indeterminate`、`query`、`buffer`） | 処理が進んでいる間だけ表示する |

<!-- scorecard-gaps:end -->

テーマの`focusVisible`の設定は、キーボードでフォーカスしたときに、リップルに頼らない輪郭線を描きます。このため、`disableRipple`を指定しても表示されたままです。設定できる値は[Focus visible](/material-ui/customization/focus-visible/)を参照してください。

```js
const theme = createTheme({ focusVisible: true });
```

## 範囲と制約（Scope and limitations）

:::warning
このレポートを引用する前に、この節を読んでください。
:::

- 対象のコンポーネントは一部です。評価したのは13のコンポーネントです。Select、Autocomplete、Dialog、Menu、Table、Tabs、Slider、Tooltip、Snackbar、Drawerなど広く使われるコンポーネントはまだ評価しておらず、このレポートはそれらについて何も述べていません。
- 支援技術での検査はしていません。スクリーンリーダーでの確認は行っていません。特定の支援技術のふるまいに左右される達成基準は、観察したふるまいではなく、公開されているアクセシビリティツリーから評価しています。
- レベルAAAは、通常のVPATと同じく範囲外です。
- コンポーネントは単体で、既定のpropsと既定のテーマでレンダーした状態で評価しています。カスタマイズ、組み合わせ、周りのページによって結果は変わりえます。
- 根拠の強さはまちまちです。上の「検証済み」の列を見てください。足りない分は、ソースコードから評価したもので、まだ確かめ直していません。
- これは自己評価で、独立した第三者の監査は受けていません。
- Section 508とEN 301 549の章はまだ含めていません。上のWCAGの結果は、それらの章が参照によって取り込む内容を提供していますが、章ごとの対応はまだ書かれていません。

## フィードバック（Feedback）

アクセシビリティの不具合はバグとして扱います。コンポーネント、達成基準、再現の手順を添えて[GitHub](https://github.com/mui/material-ui/issues/new/choose)で報告してください。

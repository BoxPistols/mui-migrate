---
title: "Figma用のMaterial UI（Material UI for Figma）"
original: "Material UI for Figma"
---

# Figma用のMaterial UI（Material UI for Figma）

<p class="description">Material UIとFigmaの間で、デザイナーと開発者の協働を進めやすくします。</p>

:::annot
このページの要点
- Material UI for Figmaは、Material UIのReactコンポーネントをFigma上に再現したデザインキットです
- 無料のコミュニティバージョンと有料のフルバージョンがあり、カスタマイズ済みのコンポーネントとFigmaの変数はフルバージョンにあります
- テーマの色・タイポグラフィ・ライトとダークの切り替えは、Figmaのローカル変数とローカルスタイルで扱います
- Syncプラグインを使うと、テーマのトークンとコンポーネントのカスタマイズをコードに書き出せます
- AnimaとQuestを使うと、FigmaのデザインからMaterial UIのコードを作れます
:::

## はじめに（Getting started）

Material UI for Figmaは、ライブラリのReactコンポーネントをFigma上で表したもので、デザイナーと開発者がより効率よく意思を伝え合い、改善を繰り返せるようにします。このデザインキットには次のものが含まれます。

- Material UIと同じデザインのコンポーネント
- Material Designが扱っていない追加のコンポーネントと機能
- props、変数、デザイントークンなどの値について、Reactのライブラリと共通の用語

### コミュニティバージョンとフルバージョン（Community vs. full version）

Material UIのデザインキットには、[コミュニティバージョン（無料）](https://www.figma.com/community/file/912837788133317724/material-ui-for-figma-and-mui-x)と[フルバージョン（有料）](https://mui.com/store/items/figma-react/)があります。

|                                   | コミュニティバージョン | フルバージョン |
| :-------------------------------- | --------: | -----------: |
| カスタマイズしていないコンポーネント |       すべて |          すべて |
| カスタマイズしたコンポーネント    |         4 |          すべて |
| Figmaの変数                   |         - |           あり |

### フルバージョンのインストール（Installing the full version）

まず、`.fig`ファイルが入った`.zip`アーカイブを展開します。そのあと、[Figmaのインポートのガイド](https://help.figma.com/hc/en-us/articles/360041003114-Import-files-to-the-file-browser)に従うか、[チームのライブラリに追加](https://help.figma.com/hc/en-us/articles/360041051154-Guide-to-libraries-in-Figma)します。

### 変更履歴（Changelog）

デザインキットの新しいバージョンは、[GitHubのReleasesタブ](https://github.com/mui/mui-design-kits/releases?q=figma&expanded=true)で確かめられます。

## テーマ（Theme）

### ローカル変数（Local variables）

デザインキットは、Figmaのローカル変数を使って、Material UIのコードのテーマの構造に対応するスタイルの集まりを作っています。使えるすべての変数を見るには、次の動画の手順に従ってください。

<iframe height="490" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/u3zR6p-OjKQ?si=DDVEsedwmJQeik3T" title="YouTube video player" allowfullscreen></iframe>

### 色のカスタマイズ（Customizing colors）

次の動画のように、変数のパネルで色をカスタマイズします。

<iframe height="490" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/YuzkWFm0-bA?si=XvgPR0vNGtiBPqKY" title="YouTube video player" allowfullscreen></iframe>

### タイポグラフィのカスタマイズ（Customizing typography）

タイポグラフィのカスタマイズには、ローカル変数ではなくローカルスタイルを使います。次の動画のように、操作は色を変えるときと似ています。

<iframe height="490" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/HepVDfrLmak?si=gklG_3ZZyxDWzlPM" title="YouTube video player" allowfullscreen></iframe>

### ライトモードとダークモードの切り替え（Switching between light and dark modes）

次の動画のように、デザインキットはFigmaのローカル変数を使い、変数のモードをライトとダークで切り替えられるようにしています。

<iframe height="490" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/ydTF1HhLnJM?si=1Fj4CFLgVavfg4Fz" title="YouTube video player" allowfullscreen></iframe>

## コンポーネント（Components）

### メインコンポーネントの編集（Editing the main components）

[Similayer](https://www.figma.com/community/plugin/735733267883397781/similayer)プラグインを使うと、共通のプロパティを持つ複数のコンポーネントを一度に選択できます。

<iframe height="490" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/eHBk0FbS0P8?si=QbOiMU2F1yvGB6s8" title="YouTube video player" allowfullscreen></iframe>

### Tableコンポーネント（Table component）

#### 新しい列の追加（Adding new columns）

次の動画は、セルを行のコンポーネントから切り離して新しい列を足す方法を示しています。切り離すと、中身を自由に動かせます。

<iframe src="https://www.loom.com/embed/6dd71cc374bc4d84af35ebb75d107d38?sid=1d3a4790-4c28-433e-94ce-97dd969601dd" title="Adding new columns by detaching cells from row components" webkitallowfullscreen mozallowfullscreen allowfullscreen style="width: 100%; height: 500px; border: 0"></iframe>

#### メインコンポーネントへの新しい列の追加（Adding new columns in the main component）

TableとData Gridのコンポーネントは、既定では列の数が限られています。次の動画は、メインコンポーネントの上でセルを直接コピーして新しい列を足す方法を示しています。

<iframe height="490" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/s_n3LHm1daI?si=_QbXvtYPkc8EBd5d" title="YouTube video player" allowfullscreen></iframe>

## コードとの同期（ベータ）（Code sync (beta)）

[FigmaのSyncプラグイン](/material-ui/design-resources/material-ui-sync/)を使うと、テーマのトークンとコンポーネントのカスタマイズをコードに書き出せます。デザインキットはReactコンポーネントにできるだけ近くなるように作られているため、コードとの統合を滑らかに行えます。

Material UIのテーマの構造については、[Theming](/material-ui/customization/theming/)と[Default theme viewer](/material-ui/customization/theming/)のページで詳しく説明しています。

:::annot
補足：原文では「Default theme viewer」のリンク先も`/material-ui/customization/theming/`になっています。既定のテーマの一覧は、公式のDefault themeのページ（`/material-ui/customization/default-theme/`）にあります（根拠：公式のDefault themeのページ）。
:::

## デザインキットの新しいバージョンを使う（Using new design kit versions）

更新では、ふつう破壊的変更を出さず、新しい内容を足すようにしています。更新された1つのコンポーネントを置き換えたいときは、次のような方法があります。

1. デザインキットの新しいバージョンをライブラリとして追加し、[Figmaのライブラリの新しい入れ替えの機能](https://www.youtube.com/watch?v=GQ2jztKpxLk)を使います。コンポーネントの名前が、両方のライブラリで同じである必要があります。
2. 新しいコンポーネントを見て、既存のプロジェクトに変更を当て直します。複数のプロジェクトを更新する必要があるときは、この方法をおすすめします。
3. 新しいコンポーネントを既存のプロジェクトにコピーして貼り付け、一時的に別の名前を付けてから、トークンを新しいコンポーネントに結び付け直します。[Select Similarプラグイン](https://www.figma.com/community/plugin/792767780551514994/select-similar)を使えば、5分もかからないはずです。そのあと、古いコンポーネントを消し、新しいコンポーネントの名前を更新します。

:::annot
補足：原文は「a couple of options」と書いていますが、挙げている方法は3つです。
:::

## フィードバックと不具合の報告（Feedback and bug reports）

ご意見があれば、ぜひ[お聞かせください](https://github.com/mui/mui-design-kits/discussions/84)。

## 連携（Integrations）

### Anima

Animaを使うと、FigmaのデザインをMaterial UIのコードに手間なく変換できます。Animaは、Figmaのデザインのコンポーネントを最も近いコードのAPIに合わせて対応させるため、作られるコードは整っていて再利用でき、本番でそのまま使えます。AnimaはFigmaとVS Codeの両方に対応しているので、合うほうの作業の流れを選べます。

- [AnimaのFigmaプラグイン](https://www.figma.com/community/plugin/857346721138427857/anima-figma-to-code-react-html-css-tailwind-mui-devmode-inspect-react-html-vue-css)を使うと、デザインをFigmaの中で直接変換できます。
- [AnimaのVS Codeの拡張機能（Frontier）](https://marketplace.visualstudio.com/items?itemName=AnimaApp.vscode-anima)を使うと、開発の環境でMaterial UIのコードを作り、編集できます。

詳しくは[Anima](https://www.animaapp.com/)を見てください。

### Quest

[Quest](https://www.quest.ai/)は、このデザインキットとの組み込みの連携を持っています。

このキットでコンポーネントをデザインすると、[Questプラグイン](https://www.figma.com/community/plugin/862039267149408972/figma-to-react-from-quest)を使ってFigmaのデザインをMaterial UIのコードに変換できます。作られるコードは整っていて、本番で使える状態のはずです。

詳しくは[Questのドキュメント](https://docs.quest.ai/quest-docs)を見てください。

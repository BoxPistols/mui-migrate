---
title: "入門：デザインの資料とFigma"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Design resources](https://mui.com/material-ui/getting-started/design-resources/)
- [Material UI for Figma](https://mui.com/material-ui/design-resources/material-ui-for-figma/)
- [Material UI Sync plugin](https://mui.com/material-ui/design-resources/material-ui-sync/)
:::

# デザインリソース（Design resources）

同じライブラリを使って、デザインと開発をもっと効率よく進めましょう。

:::message
【この本の注釈】このページの要点
- Material UIのコンポーネントのデザインは、FigmaとSketchのデザインキットとして提供されています
- FigmaのプラグインのSyncは、Figmaで行ったカスタマイズからテーマのファイルを作ります
- サードパーティのリソースとして、UXPinのMaterial UIのキットがあります
:::

## デザインキット（Design Kits）

Material UIのコンポーネントのデザインは、FigmaとSketch向けに提供されています。各コンポーネントのすべての状態、バリアント、組み合わせを、共通の用語を使って正確に表しています。

デザインキットは1,500を超える固有の要素でできています。開発の手順を速め、このライブラリを使うデザイナーと開発者のチームの間のやり取りを楽にするために作られています。

## Material UI SyncのFigmaプラグイン（Material UI Sync Figma plugin）

Syncは、Material UIを使うデザイナーと開発者の間の隔たりを埋めるためのFigmaのプラグインです。

Figmaのデザイントークンとコンポーネントのカスタマイズをすべて含んだテーマのファイルを作り、それをコードベースに加えられます。プラグインの画面に埋め込まれたStorybookのパネルで、変更をすべてすぐにプレビューできます。

Syncは現在ベータの段階で、Figma Communityで[無料で入手できます](https://www.figma.com/community/plugin/1336346114713490235/material-ui-sync)。詳しくは[Syncのドキュメントのページ](#material-ui-sync%E3%83%97%E3%83%A9%E3%82%B0%E3%82%A4%E3%83%B3%EF%BC%88material-ui-sync-plugin%EF%BC%89)も見てください。

![Syncのプラグインを動かしながら、FigmaでMaterial UIのSwitchコンポーネントをカスタマイズしている様子。](https://mui.com/static/material-ui/design-resources/sync.png)

## サードパーティのリソース（Third-party resources）

### UXPin

[Material UI for UXPin](https://www.uxpin.com/merge/mui-library)：Material UIのコンポーネントを集めた大きなUIキットです。このデザインツールは、コンポーネントをウェブのランタイムでレンダーします。本番の環境と同じReactの実装を使います。

# Figma用のMaterial UI（Material UI for Figma）

Material UIとFigmaの間で、デザイナーと開発者の協働を進めやすくします。

:::message
【この本の注釈】このページの要点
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

@[youtube](u3zR6p-OjKQ)

### 色のカスタマイズ（Customizing colors）

次の動画のように、変数のパネルで色をカスタマイズします。

@[youtube](YuzkWFm0-bA)

### タイポグラフィのカスタマイズ（Customizing typography）

タイポグラフィのカスタマイズには、ローカル変数ではなくローカルスタイルを使います。次の動画のように、操作は色を変えるときと似ています。

@[youtube](HepVDfrLmak)

### ライトモードとダークモードの切り替え（Switching between light and dark modes）

次の動画のように、デザインキットはFigmaのローカル変数を使い、変数のモードをライトとダークで切り替えられるようにしています。

@[youtube](ydTF1HhLnJM)

## コンポーネント（Components）

### メインコンポーネントの編集（Editing the main components）

[Similayer](https://www.figma.com/community/plugin/735733267883397781/similayer)プラグインを使うと、共通のプロパティを持つ複数のコンポーネントを一度に選択できます。

@[youtube](eHBk0FbS0P8)

### Tableコンポーネント（Table component）

#### 新しい列の追加（Adding new columns）

次の動画は、セルを行のコンポーネントから切り離して新しい列を足す方法を示しています。切り離すと、中身を自由に動かせます。

[Adding new columns by detaching cells from row components](https://www.loom.com/embed/6dd71cc374bc4d84af35ebb75d107d38?sid=1d3a4790-4c28-433e-94ce-97dd969601dd)

#### メインコンポーネントへの新しい列の追加（Adding new columns in the main component）

TableとData Gridのコンポーネントは、既定では列の数が限られています。次の動画は、メインコンポーネントの上でセルを直接コピーして新しい列を足す方法を示しています。

@[youtube](s_n3LHm1daI)

## コードとの同期（ベータ）（Code sync (beta)）

[FigmaのSyncプラグイン](#material-ui-sync%E3%83%97%E3%83%A9%E3%82%B0%E3%82%A4%E3%83%B3%EF%BC%88material-ui-sync-plugin%EF%BC%89)を使うと、テーマのトークンとコンポーネントのカスタマイズをコードに書き出せます。デザインキットはReactコンポーネントにできるだけ近くなるように作られているため、コードとの統合を滑らかに行えます。

Material UIのテーマの構造については、[Theming](https://mui.com/material-ui/customization/theming/)と[Default theme viewer](https://mui.com/material-ui/customization/theming/)のページで詳しく説明しています。

:::message
【この本の注釈】補足：原文では「Default theme viewer」のリンク先も`/material-ui/customization/theming/`になっています。既定のテーマの一覧は、公式のDefault themeのページ（`/material-ui/customization/default-theme/`）にあります（根拠：公式のDefault themeのページ）。
:::

## デザインキットの新しいバージョンを使う（Using new design kit versions）

更新では、ふつう破壊的変更を出さず、新しい内容を足すようにしています。更新された1つのコンポーネントを置き換えたいときは、次のような方法があります。

1. デザインキットの新しいバージョンをライブラリとして追加し、[Figmaのライブラリの新しい入れ替えの機能](https://www.youtube.com/watch?v=GQ2jztKpxLk)を使います。コンポーネントの名前が、両方のライブラリで同じである必要があります。
2. 新しいコンポーネントを見て、既存のプロジェクトに変更を当て直します。複数のプロジェクトを更新する必要があるときは、この方法をおすすめします。
3. 新しいコンポーネントを既存のプロジェクトにコピーして貼り付け、一時的に別の名前を付けてから、トークンを新しいコンポーネントに結び付け直します。[Select Similarプラグイン](https://www.figma.com/community/plugin/792767780551514994/select-similar)を使えば、5分もかからないはずです。そのあと、古いコンポーネントを消し、新しいコンポーネントの名前を更新します。

:::message
【この本の注釈】補足：原文は「a couple of options」と書いていますが、挙げている方法は3つです。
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

# Material UI Syncプラグイン（Material UI Sync plugin）

Syncは、デザインからMaterial UIのテーマを直接コードとして作るFigmaのプラグインです。

:::message alert
Material UI Syncプラグインの開発は2024年に中断されました。このプロジェクトの今後の更新は見込まないでください。
:::

:::message
【この本の注釈】このページの要点
- Material UI Syncは、Material UI for FigmaのデザインキットからMaterial UIのテーマを作るFigmaのプラグインで、開発は2024年に中断されています
- 色・ブレークポイント・形・スペーシングのトークンはローカル変数に、タイポグラフィと影のトークンはローカルスタイルにあります
- トークンを変えて「Generate theme」を押すと、変えたトークンを含むテーマが作られます
- コンポーネントのカスタマイズは実験的な機能で、Button・Switch・Typographyだけが対象です
- 作られたテーマは`createTheme`に渡し、`ThemeProvider`でアプリに当てます
:::

## はじめに（Introduction）

[Material UI Sync](https://www.figma.com/community/plugin/1336346114713490235/material-ui-sync)は、[Material UI for Figmaのデザインキット](https://www.figma.com/community/file/912837788133317724/material-ui-for-figma-and-mui-x)からテーマを作れるFigmaのプラグインです。

![Customizing the Material UI Switch component in Figma with the Sync plugin running.](https://mui.com/static/material-ui/design-resources/sync.png)

Syncは、[Material UI for Figmaのデザインキットのバージョン5.16.0](https://github.com/mui/mui-design-kits/releases)以降と組み合わせて動きます。

## プラグインを動かす（Running the plugin）

Material UI for Figmaのデザインキットの[すべてを含む最新のバージョン](https://mui.com/store/items/figma-react/)を入れていない場合は、代わりに[コミュニティバージョン](https://www.figma.com/community/file/912837788133317724/material-ui-for-figma-and-mui-x)を使ってプラグインを試せます。

Figmaでデザインキットを入れて開いたら、Communityタブの[Material UI Syncプラグインのページ](https://www.figma.com/community/plugin/1336346114713490235/material-ui-sync)に移り、「Open in…」を押して、Material UI for Figmaのデザインキットを選びます。

![Accessing Material UI Sync via the Resources menu in Figma.](https://mui.com/static/material-ui/design-resources/sync-access.png)

## デザイントークンのカスタマイズ（Customizing design tokens）

デザイントークンはデザインキットの[ローカル変数のコレクション](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections)で定義されていて、カラーパレット、ブレークポイント、形、スペーシングのトークンを含みます。タイポグラフィと影に関わるトークンは、[ローカルスタイルのコレクション](https://help.figma.com/hc/en-us/articles/360039820134-Manage-and-share-styles#:~:text=Local%20styles%20are%20styles%20that,or%20from%20the%20style%20picker.)にあります。

### 既存のトークンを変える（Altering existing tokens）

デザインキットには、[Material UIのReactライブラリの既定のテーマ](https://mui.com/material-ui/customization/default-theme/)に対応するデザイントークンが一通り入っています。

既存のトークンをカスタマイズするには、次の図のようにフィルターのアイコンを押して、[ローカル変数のモーダル](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections)を開きます。コレクションにある変数（パレット、ブレークポイント、形、スペーシングなど）を、必要に応じてどれでも調整します。

![The Local variables menu in Figma, where all design tokens are stored and new ones can be added.](https://mui.com/static/material-ui/design-resources/sync-variables.png)

次に、Material UI Syncプラグインを開き、「Generate theme」を押します。

![The Generate theme button in the Material UI Sync plugin UI.](https://mui.com/static/material-ui/design-resources/sync-generate.png)

変えたトークンを含むテーマが作られ、プラグインのThemeタブに表示されます。

![The generated theme displayed in the Material UI Sync plugin UI.](https://mui.com/static/material-ui/design-resources/sync-code-editor.png)

Storybookのプレビューのタブに移ると、作られたテーマとカスタマイズしたトークンをプレビューすることもできます。

![The generated theme previewed in Storybook in the Material UI Sync plugin UI.](https://mui.com/static/material-ui/design-resources/sync-storybook.png)

### 新しいトークンを足す（Adding new tokens）

既存のローカル変数のコレクションに新しい変数を足すか、ローカルスタイルのコレクションに新しいエレベーションとタイポグラフィのスタイルを足すと、既存のトークンの集まりを独自のトークンで広げられます。独自のトークンを足したら、「Regenerate theme」を押して、それらのトークンをテーマに含めます。

![The Regenerate button in the Connect plugin UI.](https://mui.com/static/material-ui/design-resources/sync-regenerate.png)

## コンポーネントのカスタマイズ（Customizing components）

:::message alert
この機能は実験的なもので、Button、Switch、Typographyの3つのコンポーネントに限られます。
:::

Syncプラグインは、カスタマイズしたコンポーネントのテーマのスタイルも作れます。これにより、コンポーネントの見た目と操作感を全面的に変え、独自のデザインシステムをFigmaの中から作れます。

例として、Switchコンポーネントのチェックされた状態、中サイズ、primaryの色をカスタマイズして、iOSの見た目と操作感を再現する方法を示します。

![A specific variant of the Switch component selected in the Design Kit.](https://mui.com/static/material-ui/design-resources/sync-component-variant.png)

:::message alert
Syncが独自のコンポーネントのスタイルを正しく取り出してテーマを作るには、デザインキットのコンポーネントのレイヤーの階層とレイヤーの名前を変えずに残しておく必要があります。
:::

Syncプラグインは、カスタマイズしたSwitchについて次のテーマのコードを作ります。

```js
{
  components: {
    MuiSwitch: {
      styleOverrides: {
        root: {
          '&.MuiSwitch-sizeMedium:has(.MuiSwitch-colorPrimary)': {
            '&:has(.Mui-checked):not(:has(.Mui-disabled)):not(:has(.Mui-focusVisible))':
              {
                width: '40px',
                height: '21px',
                padding: '0',
                '& .MuiSwitch-switchBase': {
                  transform: 'translateX(19px) translateY(2px)',
                  padding: '0',
                  '& .MuiSwitch-thumb': {
                    width: '17px',
                    height: '17px',
                    background: '#FAFAFA',
                  },
                  '& + .MuiSwitch-track': {
                    width: '38px',
                    height: '21px',
                    background: 'var(--mui-palette-success-light)',
                    opacity: '1',
                  },
                },
              },
          },
        },
      },
    },
  },
}
```

作られたテーマは、上で定めたSwitchの特定の構成に対応するクラスを対象にします。そのため、スタイルが当たるのは、Material UIのコンポーネントのpropsと状態が、カスタマイズしたFigmaのコンポーネントのものと一致するときだけです。

ほかの状態をカスタマイズするには、次の手順で、Figmaの各バリアントに望むデザインの変更を当てる必要があります。

1. 「基準」になるバリアントを1つカスタマイズします。たとえば、チェックされた状態・中サイズ・primaryの色のSwitchコンポーネントです。
2. このバリアントを複製し、次にカスタマイズしたいバリアントを対象にするよう名前を変えます。たとえば、`Checked=True, Size=Medium, Color=Primary, State=Enabled`を複製したものの名前を`Checked=False, Size=Medium, Color=Primary, State=Enabled`に変えます。
3. 同じバリアントの古いものを消します。
4. 新しいものを、バリアントのグリッドの正しいマスに移します。
5. バリアントの子のレイヤーに、必要なスタイルの調整をします。

カスタマイズしたい各バリアントについて、この手順を繰り返します。たとえば、次のようになります。

![A fully customized Switch component in the Material UI Design Kit.](https://mui.com/static/material-ui/design-resources/sync-switch-component-customized.png)

ここからSyncを動かすと、新しいテーマを作れます。上の例からは次のテーマが作られます。

```js
{
  components: {
    MuiSwitch: {
      styleOverrides: {
        root: {
          '&.MuiSwitch-sizeMedium:has(.MuiSwitch-colorPrimary)': {
            width: '40px',
            height: '21px',
            padding: '0',
            '& .MuiSwitch-switchBase': {
              padding: '0',
              '& .MuiSwitch-thumb': {
                width: '17px',
                height: '17px',
                background: '#FAFAFA',
              },
              '& + .MuiSwitch-track': {
                width: '38px',
                height: '21px',
                borderRadius: '100px',
                opacity: '1',
              },
            },
            '&:not(:has(.Mui-checked)):not(:has(.Mui-disabled)):not(:has(.Mui-focusVisible))': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(3px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  background: '#BDBDBD',
                },
              },
            },
            '&:not(:has(.Mui-checked)):has(.Mui-disabled):not(:has(.Mui-focusVisible))': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(3px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  background: 'rgba(229, 229, 229, 0.99)',
                },
              },
            },
            '&:not(:has(.Mui-checked)):not(:has(.Mui-disabled)):has(.Mui-focusVisible)': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(3px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  border: '1px solid #000',
                  background: '#BDBDBD',
                },
              },
            },
            '&:has(.Mui-checked):has(.Mui-disabled):not(:has(.Mui-focusVisible))': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(19px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  background: 'rgba(187, 231, 188, 0.99)',
                },
              },
            },
            '&:not(:has(.Mui-checked)):not(:has(.Mui-disabled)):not(:has(.Mui-focusVisible)):hover': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(3px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  background: '#616161',
                },
              },
            },
            '&:has(.Mui-checked):not(:has(.Mui-disabled)):not(:has(.Mui-focusVisible))': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(19px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  background: 'var(--mui-palette-success-light)',
                },
              },
            },
            '&:has(.Mui-checked):not(:has(.Mui-disabled)):not(:has(.Mui-focusVisible)):hover': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(19px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  background: 'var(--mui-palette-success-dark)',
                },
              },
            },
            '&:has(.Mui-checked):not(:has(.Mui-disabled)):has(.Mui-focusVisible)': {
              '& .MuiSwitch-switchBase': {
                transform: 'translateX(19px) translateY(2px)',
                '& + .MuiSwitch-track': {
                  border: '1px solid #000',
                  background: 'var(--mui-palette-success-light)',
                },
              },
            },
          },
        },
      },
    },
  },
}
```

:::message
作られたテーマには、特定の子のクラスを対象にするために、CSSの`has()`セレクターが含まれることがあります。このセレクターは、以前はブラウザーの対応が限られていたため、ドキュメントにあるほかのテーマの例では使っていません。今では[すべてのモダンブラウザーが対応しています](https://caniuse.com/css-has)。
:::

Storybookのプレビューで、コンポーネントのMaterial UIのものを試すこともできます。

![A fully customized Switch component in Storybook.](https://mui.com/static/material-ui/design-resources/sync-switch-component-customized-storybook.png)

## 作られたテーマを使う（Using the generated theme）

Syncが作ったテーマをコードベースに足す例を示します。

```tsx:_app.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  shape: {
    borderRadiusRound: 999,
  },
  components: {
    MuiSwitch: {
      styleOverrides: {
        root: {
          '&.MuiSwitch-sizeMedium:has(.MuiSwitch-colorPrimary)': {
            '&:has(.Mui-checked):not(:has(.Mui-disabled)):not(:has(.Mui-focusVisible))':
              {
                width: '40px',
                height: '21px',
                padding: '0',
                '& .MuiSwitch-switchBase': {
                  transform: 'translateX(19px) translateY(2px)',
                  padding: '0',
                  '& .MuiSwitch-thumb': {
                    width: '17px',
                    height: '17px',
                    background: '#FAFAFA',
                  },
                  '& + .MuiSwitch-track': {
                    width: '38px',
                    height: '21px',
                    background: 'var(--mui-palette-success-light)',
                    borderRadius: 'var(--mui-shape-borderRadiusRound)',
                    opacity: '1',
                  },
                },
              },
          },
        },
      },
    },
  },
});

export default function MyApp(props) {
  const { Component, pageProps } = props;

  return (
    <ThemeProvider theme={theme}>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
```

:::message
【この本の注釈】補足：この例の`shape.borderRadiusRound`は既定のテーマに無い独自の値です。v9.6.0の型では`Shape`に`borderRadius`しか無いため、TypeScriptでは型の宣言を広げる（module augmentation）必要があります（根拠：公式のThemingのページ「Custom variables」の節と、`@mui/system`の`createTheme/shape.d.ts`）。
:::

## フィードバックと不具合の報告（Feedback and bug reports）

ご意見があれば、ぜひ[お聞かせください](https://github.com/mui/mui-design-kits/discussions/84)。

---
title: "Material UI Syncプラグイン（Material UI Sync plugin）"
original: "Material UI Sync plugin"
---

# Material UI Syncプラグイン（Material UI Sync plugin）

<p class="description">Syncは、デザインからMaterial UIのテーマを直接コードとして作るFigmaのプラグインです。</p>

:::error
Material UI Syncプラグインの開発は2024年に中断されました。このプロジェクトの今後の更新は見込まないでください。
:::

:::annot
このページの要点
- Material UI Syncは、Material UI for FigmaのデザインキットからMaterial UIのテーマを作るFigmaのプラグインで、開発は2024年に中断されています
- 色・ブレークポイント・形・スペーシングのトークンはローカル変数に、タイポグラフィと影のトークンはローカルスタイルにあります
- トークンを変えて「Generate theme」を押すと、変えたトークンを含むテーマが作られます
- コンポーネントのカスタマイズは実験的な機能で、Button・Switch・Typographyだけが対象です
- 作られたテーマは`createTheme`に渡し、`ThemeProvider`でアプリに当てます
:::

## はじめに（Introduction）

[Material UI Sync](https://www.figma.com/community/plugin/1336346114713490235/material-ui-sync)は、[Material UI for Figmaのデザインキット](https://www.figma.com/community/file/912837788133317724/material-ui-for-figma-and-mui-x)からテーマを作れるFigmaのプラグインです。

<img src="/static/material-ui/design-resources/sync.png" style="width: 814px;" alt="Customizing the Material UI Switch component in Figma with the Sync plugin running." width="1628" height="400" />

Syncは、[Material UI for Figmaのデザインキットのバージョン5.16.0](https://github.com/mui/mui-design-kits/releases)以降と組み合わせて動きます。

## プラグインを動かす（Running the plugin）

Material UI for Figmaのデザインキットの[すべてを含む最新のバージョン](/store/items/figma-react/)を入れていない場合は、代わりに[コミュニティバージョン](https://www.figma.com/community/file/912837788133317724/material-ui-for-figma-and-mui-x)を使ってプラグインを試せます。

Figmaでデザインキットを入れて開いたら、Communityタブの[Material UI Syncプラグインのページ](https://www.figma.com/community/plugin/1336346114713490235/material-ui-sync)に移り、「Open in…」を押して、Material UI for Figmaのデザインキットを選びます。

<img src="/static/material-ui/design-resources/sync-access.png" style="width: 814px;" alt="Accessing Material UI Sync via the Resources menu in Figma." width="1628" height="400" />

## デザイントークンのカスタマイズ（Customizing design tokens）

デザイントークンはデザインキットの[ローカル変数のコレクション](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections)で定義されていて、カラーパレット、ブレークポイント、形、スペーシングのトークンを含みます。タイポグラフィと影に関わるトークンは、[ローカルスタイルのコレクション](https://help.figma.com/hc/en-us/articles/360039820134-Manage-and-share-styles#:~:text=Local%20styles%20are%20styles%20that,or%20from%20the%20style%20picker.)にあります。

### 既存のトークンを変える（Altering existing tokens）

デザインキットには、[Material UIのReactライブラリの既定のテーマ](/material-ui/customization/default-theme/)に対応するデザイントークンが一通り入っています。

既存のトークンをカスタマイズするには、次の図のようにフィルターのアイコンを押して、[ローカル変数のモーダル](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections)を開きます。コレクションにある変数（パレット、ブレークポイント、形、スペーシングなど）を、必要に応じてどれでも調整します。

<img src="/static/material-ui/design-resources/sync-variables.png" style="width: 814px; margin-bottom: 8px;" alt="The Local variables menu in Figma, where all design tokens are stored and new ones can be added." width="1628" height="400" />

次に、Material UI Syncプラグインを開き、「Generate theme」を押します。

<img src="/static/material-ui/design-resources/sync-generate.png" style="width: 814px; margin-bottom: 8px;" alt="The Generate theme button in the Material UI Sync plugin UI." width="1628" height="400" />

変えたトークンを含むテーマが作られ、プラグインのThemeタブに表示されます。

<img src="/static/material-ui/design-resources/sync-code-editor.png" style="width: 814px; margin-bottom: 8px;" alt="The generated theme displayed in the Material UI Sync plugin UI." width="1628" height="400" />

Storybookのプレビューのタブに移ると、作られたテーマとカスタマイズしたトークンをプレビューすることもできます。

<img src="/static/material-ui/design-resources/sync-storybook.png" style="width: 814px" alt="The generated theme previewed in Storybook in the Material UI Sync plugin UI." width="1628" height="400" />

### 新しいトークンを足す（Adding new tokens）

既存のローカル変数のコレクションに新しい変数を足すか、ローカルスタイルのコレクションに新しいエレベーションとタイポグラフィのスタイルを足すと、既存のトークンの集まりを独自のトークンで広げられます。独自のトークンを足したら、「Regenerate theme」を押して、それらのトークンをテーマに含めます。

<img src="/static/material-ui/design-resources/sync-regenerate.png" style="width: 814px" alt="The Regenerate button in the Connect plugin UI." width="1628" height="400" />

## コンポーネントのカスタマイズ（Customizing components）

:::warning
この機能は実験的なもので、Button、Switch、Typographyの3つのコンポーネントに限られます。
:::

Syncプラグインは、カスタマイズしたコンポーネントのテーマのスタイルも作れます。これにより、コンポーネントの見た目と操作感を全面的に変え、独自のデザインシステムをFigmaの中から作れます。

例として、Switchコンポーネントのチェックされた状態、中サイズ、primaryの色をカスタマイズして、iOSの見た目と操作感を再現する方法を示します。

<img src="/static/material-ui/design-resources/sync-component-variant.png" style="width: 814px; margin-bottom: 8px;" alt="A specific variant of the Switch component selected in the Design Kit." width="1628" height="400" />

:::warning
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

<img src="/static/material-ui/design-resources/sync-switch-component-customized.png" style="width: 814px; margin-bottom: 8px;" alt="A fully customized Switch component in the Material UI Design Kit." width="1628" height="400" />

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

:::info
作られたテーマには、特定の子のクラスを対象にするために、CSSの`has()`セレクターが含まれることがあります。このセレクターは、以前はブラウザーの対応が限られていたため、ドキュメントにあるほかのテーマの例では使っていません。今では[すべてのモダンブラウザーが対応しています](https://caniuse.com/css-has)。
:::

Storybookのプレビューで、コンポーネントのMaterial UIのものを試すこともできます。

<img src="/static/material-ui/design-resources/sync-switch-component-customized-storybook.png" style="width: 814px" alt="A fully customized Switch component in Storybook." width="1628" height="400" />

## 作られたテーマを使う（Using the generated theme）

Syncが作ったテーマをコードベースに足す例を示します。

```tsx title="_app.tsx"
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

:::annot
補足：この例の`shape.borderRadiusRound`は既定のテーマに無い独自の値です。v9.6.0の型では`Shape`に`borderRadius`しか無いため、TypeScriptでは型の宣言を広げる（module augmentation）必要があります（根拠：公式のThemingのページ「Custom variables」の節と、`@mui/system`の`createTheme/shape.d.ts`）。
:::

## フィードバックと不具合の報告（Feedback and bug reports）

ご意見があれば、ぜひ[お聞かせください](https://github.com/mui/mui-design-kits/discussions/84)。

---
title: "密度（Density）"
original: "Density"
---

# 密度（Density）

<p class="description">Material UIのコンポーネントに密度を当てる方法です。</p>

:::annot
このページの要点
- 一部のコンポーネントは、propsで密度を高くできます
- 密度は、コンポーネントによって、スペーシングを狭くするか、サイズを小さくするかで当たります
- 対応するpropsは`size: 'small'`、`margin: 'dense'`、`dense: true`、`variant: 'dense'`などです
- テーマの`defaultProps`にまとめて書くと、すべてのコンポーネントの密度を高くできますが、アプリ全体に当てることは勧められていません
:::

## 密度を当てる（Applying density）

この節では、密度を当てる方法を説明します。考えられる使いどころや、アプリケーションで密度を使うときに考えておくべきことは扱いません。これらの話題は、マテリアルデザインのガイドラインにある[詳しいガイド](https://m2.material.io/design/layout/applying-density.html)で詳しく扱われています。

## 密度を実装する（Implementing density）

一部のコンポーネントでは、propsで高い密度を当てられます。それぞれのコンポーネントのページには、高い密度を当てたそのコンポーネントの例が少なくとも1つあります。

コンポーネントによって、密度はスペーシングを狭くするか、単にサイズを小さくするかで当てられます。

次のコンポーネントには、高い密度を当てるpropsがあります。

- [Button](/material-ui/api/button/)
- [Fab](/material-ui/api/fab/)
- [FilledInput](/material-ui/api/filled-input/)
- [FormControl](/material-ui/api/form-control/)
- [FormHelperText](/material-ui/api/form-helper-text/)
- [IconButton](/material-ui/api/icon-button/)
- [InputBase](/material-ui/api/input-base/)
- [InputLabel](/material-ui/api/input-label/)
- [ListItem](/material-ui/api/list-item/)
- [OutlinedInput](/material-ui/api/outlined-input/)
- [Table](/material-ui/api/table/)
- [TextField](/material-ui/api/text-field/)
- [Toolbar](/material-ui/api/toolbar/)

:::annot
補足：バージョン9.6からは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、実験的なテーマのエンハンサー`unstable_enhanceDensity`もあります（根拠：公式のEnhance densityのページ）。
:::

## テーマの密度を試す（Explore theme density）

このツールでは、スペーシングとコンポーネントのpropsで密度を当てられます。ページを見て回り、Material UIのコンポーネント全体の印象がどう変わるかを確かめられます。

高い密度を有効にすると、ドキュメントに独自のテーマが当たります。このテーマは見せるためだけのものです。利用者の使い心地を損なうおそれがあるので、このテーマをアプリケーション全体に当てるべきではありません。[マテリアルデザインのガイドライン](https://m2.material.io/design/layout/applying-density.html)には、密度を当てるべきでない場合の例があります。

このテーマは、次のオプションで設定しています。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiFilledInput: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFormControl: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFormHelperText: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiIconButton: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiInputBase: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiInputLabel: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiListItem: {
      defaultProps: {
        dense: true,
      },
    },
    MuiOutlinedInput: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFab: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTable: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTextField: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiToolbar: {
      defaultProps: {
        variant: 'dense',
      },
    },
  },
});
```

{{"demo": "DensityTool.js", "hideToolbar": true}}

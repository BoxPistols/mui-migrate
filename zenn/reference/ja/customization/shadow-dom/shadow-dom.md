---
title: "Shadow DOM（シャドウDOM）"
original: "Shadow DOM"
---

# シャドウDOM（Shadow DOM）

<p class="description">シャドウDOMを使うと、アプリの一部をカプセル化し、通常のDOMツリーに向けたグローバルなスタイルから切り離せます。</p>

:::annot
このページの要点
- シャドウDOMの中でスタイルを効かせるには、Emotionのキャッシュの`container`にシャドウルートを渡し、`CacheProvider`で包みます
- ポータルの出力先を`shadowRootElement`にするため、テーマで`MuiPopover`・`MuiPopper`・`MuiModal`の`container`の既定値を決めます
- Dialog・Menu・Tooltipなどは内部でこの3つを使うので、`container`を個別に渡す必要はありません
- CSSのテーマ変数を使うときは、`rootSelector: ':host'`と`colorSchemeNode`を設定します
:::

## Material UIでシャドウDOMを使う方法（How to use the shadow DOM with Material UI）

### 1. スタイル（1. Styles）

シャドウDOMは、要素に隠れた別のDOMを付けるための仕組みを持つAPIです。異なるコンポーネントの構造・スタイル・振る舞いを、ページのほかのコードから切り離し、衝突を防ぎたいときに役立ちます。詳しくは、[シャドウDOMについてのMDNのドキュメント](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)を参照してください。次のコードは、シャドウDOMの中でスタイルを当てる方法を示しています。

```tsx
const container = document.querySelector('#root');
const shadowContainer = container.attachShadow({ mode: 'open' });
const shadowRootElement = document.createElement('div');
shadowContainer.appendChild(shadowRootElement);

const cache = createCache({
  key: 'css',
  prepend: true,
  container: shadowContainer,
});

ReactDOM.createRoot(shadowRootElement).render(
  <CacheProvider value={cache}>
    <App />
  </CacheProvider>,
);
```

### 2. テーマ（2. Theme）

Menu、Dialog、PopoverなどのMaterial UIのコンポーネントは、[Portal](/material-ui/react-portal/)コンポーネントを使い、いまのDOMの階層の外にあるコンテナーへ新しい「サブツリー」をレンダーします。既定では、このコンテナーは`document.body`です。しかし、スタイルはシャドウDOMの中にしか当たらないため、ポータルもシャドウDOMのコンテナーの中にレンダーする必要があります。

```tsx
const theme = createTheme({
  components: {
    MuiPopover: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
    MuiPopper: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
    MuiModal: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
  },
});

// ...

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

`container`のpropは、`Portal`を通して直接レンダーする基礎のコンポーネント（`Modal`・`Popover`・`Popper`）にだけ設定すれば足ります。より上位のコンポーネント（`Dialog`・`Menu`・`Tooltip`など）は、内部でこれらの基礎のコンポーネントをレンダーし、`container`のpropを自動で受け継ぎます。

### 3. CSSのテーマ変数（任意）（3. CSS theme variables (optional)）

:::info
TypeScriptを使っているときは、先に[テーマのインターフェースを拡張する](/material-ui/customization/css-theme-variables/usage/#typescript)必要があります。
:::

シャドウDOMの中で[CSSのテーマ変数](/material-ui/customization/css-theme-variables/overview/)を使うには、CSS変数を作るためのセレクターを設定する必要があります。

```diff
 const theme = createTheme({
+  cssVariables: {
+    rootSelector: ':host',
+    colorSchemeSelector: 'class',
+  },
   components: {
     // ...same as above steps
   }
 })
```

最後に、`colorSchemeNode`のpropに、手順1の`shadowRootElement`を値として渡します。

```diff
 <ThemeProvider
   theme={theme}
+  colorSchemeNode={shadowRootElement}
 >
```

## デモ（Demo）

次の例では、シャドウDOMの外のコンポーネントはグローバルなスタイルの影響を受け、シャドウDOMの中のコンポーネントは受けないことがわかります。

{{"demo": "ShadowDOMDemoNoSnap.js", "hideToolbar": true, "bg": true}}

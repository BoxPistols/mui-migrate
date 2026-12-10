---
title: "Transitions（トランジション）"
original: "Transitions"
---

# トランジション（Transitions）

<p class="description">トランジションは、UIの表現を豊かにし、使いやすくするのに役立ちます。</p>

Material UIは、アプリケーションに基本的な[動き](https://m2.material.io/design/motion/)を取り入れるためのトランジションを用意しています。

:::annot
このページの要点
- トランジションのコンポーネントは`Collapse`・`Fade`・`Grow`・`Slide`・`Zoom`の5つで、`in`で表示と非表示を切り替えます
- 子は1つの要素にし、`style`とrefを中のDOM要素に渡す必要があります
- テーマの`motion.reducedMotion`を`'system'`にすると、動きを減らす設定に対応します
- 既定では`in={false}`でも内容はマウントされたままです。外したいときは`unmountOnExit`を使います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## Collapse

子の要素の始まりの端から広がります。横方向に折りたたみたいときは、`orientation` propを使います。`collapsedSize` propで、広がっていないときの最小の幅や高さを決められます。

{{"demo": "SimpleCollapse.js", "bg": true}}

## Fade

透明から不透明へ、ゆっくり現れます。

{{"demo": "SimpleFade.js", "bg": true}}

## Grow

子の要素の中心から外へ広がりながら、透明から不透明へ現れます。

2つめの例では、`transform-origin`を変える方法を示し、`timeout` propを条件に応じて当てて、現れる速さを変えています。

{{"demo": "SimpleGrow.js", "bg": true}}

## Slide

画面の端から滑り込みます。`direction` propで、トランジションが画面のどの端から始まるかを決めます。

`mountOnEnter` propを付けると、`in`が`true`になるまで子のコンポーネントはマウントされません。これにより、相対位置で置かれたコンポーネントが、画面の外の位置からスクロールして見えてしまうことを防げます。同じように、`unmountOnExit` propを付けると、コンポーネントが画面の外へトランジションしたあとに、DOMから取り除かれます。

{{"demo": "SimpleSlide.js", "bg": true}}

### コンテナを基準にしたSlide（Slide relative to a container）

Slideコンポーネントは`container` propも受け取ります。これはDOMのノードへの参照です。このpropを設定すると、Slideコンポーネントはそのノードの端から滑り込みます。

{{"demo": "SlideFromContainer.js", "bg": true}}

## Zoom

子の要素の中心から外へ広がります。

この例では、現れるトランジションを遅らせる方法も示しています。

{{"demo": "SimpleZoom.js", "bg": true}}

## 動きを減らす（Reduced motion）

トランジションは、テーマを通して、動きを減らす設定への対応を選んで有効にできます。

```tsx
const theme = createTheme({
  motion: {
    reducedMotion: 'system',
  },
});
```

有効にしても、Material UIのトランジションのコンポーネントは、ライフサイクルのコールバックと、マウントとアンマウントの動きを保ちます。動きを減らす設定が働いているときは、現れる内容は最後の状態で表示され、消える内容は通常のアニメーションなしで消えます。コンポーネントは同じコールバックを呼ぶので、`onEntered`や`onExited`を待つコードはそのまま動きます。

特定のトランジションで、意図して通常の動きを残したいときだけ、`disablePrefersReducedMotion`を使います。

```tsx
<Fade in disablePrefersReducedMotion>
  <div />
</Fade>
```

## 子の要素の条件（Child requirement）

- styleを渡す：サーバーでのレンダーにより良く対応するため、Material UIは、いくつかのトランジションのコンポーネント（Fade、Grow、Zoom、Slide）の子に`style` propを渡します。アニメーションが期待どおりに動くには、`style` propをDOMに当てる必要があります。
- refを渡す：トランジションのコンポーネントは、最初の子の要素がrefをDOMのノードに転送することを求めます。refについて詳しくは、[refの注意点](/material-ui/guides/composition/#caveat-with-refs)を見てください。
- 要素は1つ：トランジションのコンポーネントの子の要素は1つだけにします（`React.Fragment`は使えません）。

```jsx
// The `props` object contains a `style` prop.
// You need to provide it to the `div` element as shown here.
const MyComponent = React.forwardRef(function (props, ref) {
  return (
    <div ref={ref} {...props}>
      Fade
    </div>
  );
});

export default function Main() {
  return (
    <Fade>
      {/* MyComponent must be the only child */}
      <MyComponent />
    </Fade>
  );
}
```

## TransitionGroup

コンポーネントがマウントやアンマウントされるときにアニメーションさせるには、react-transition-groupの[`TransitionGroup`](https://reactcommunity.org/react-transition-group/transition-group/)コンポーネントを使えます。コンポーネントが足されたり取り除かれたりすると、`TransitionGroup`が`in` propを自動で切り替えます。

{{"demo": "TransitionGroupExample.js"}}

## トランジションのスロット（Transition slots）

Material UIの多くのコンポーネントは、内部でこれらのトランジションを使っています。既定のトランジションをカスタマイズするには、`slots.transition`と`slotProps.transition`を使います。上のどのコンポーネントでも、独自に実装したトランジションでも使えます。トランジションは次の条件を満たす必要があります。

- `in` propを受け取ること。これは開いているか閉じているかの状態に対応します。
- 現れるトランジションが始まるときに、コールバックの`onEnter` propを呼ぶこと。
- 消えるトランジションが終わったときに、コールバックの`onExited` propを呼ぶこと。この2つのコールバックにより、閉じた状態でトランジションが終わったときに、子をアンマウントできます。

独自のトランジションの作り方について詳しくは、react-transition-groupの[`Transition`のドキュメント](https://reactcommunity.org/react-transition-group/transition/)を見てください。いくつかのコンポーネントのページにある、トランジションの節も見てください。

- [Modal](/material-ui/react-modal/#transitions)
- [Dialog](/material-ui/react-dialog/#transitions)
- [Popper](/material-ui/react-popper/#transitions)
- [Snackbar](/material-ui/react-snackbar/#transitions)
- [Tooltip](/material-ui/react-tooltip/#transitions)

## 性能とSEO（Performance & SEO）

トランジションのコンポーネントの内容は、既定では`in={false}`でもマウントされます。この既定の動きは、サーバーサイドレンダリングとSEOを考えたものです。トランジションの中で重いコンポーネントのツリーをレンダーする場合は、`unmountOnExit` propを有効にして、この既定の動きを変えるとよいかもしれません。

```jsx
<Fade in={false} unmountOnExit />
```

性能の最適化はどれもそうですが、これで何でも解決するわけではありません。まずボトルネックを特定し、それからこれらの最適化の方法を試してください。

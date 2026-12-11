---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（2/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Transitions](https://mui.com/material-ui/transitions/)
- [ClickAwayListener API](https://mui.com/material-ui/api/click-away-listener/)
- [Collapse API](https://mui.com/material-ui/api/collapse/)
- [Fade API](https://mui.com/material-ui/api/fade/)
- [Grow API](https://mui.com/material-ui/api/grow/)
- [NoSsr API](https://mui.com/material-ui/api/no-ssr/)
- [Popover API](https://mui.com/material-ui/api/popover/)
- [Popper API](https://mui.com/material-ui/api/popper/)
- [Portal API](https://mui.com/material-ui/api/portal/)
- [Slide API](https://mui.com/material-ui/api/slide/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# トランジション（Transitions）

トランジションは、UIの表現を豊かにし、使いやすくするのに役立ちます。

Material UIは、アプリケーションに基本的な[動き](https://m2.material.io/design/motion/)を取り入れるためのトランジションを用意しています。

:::message
【この本の注釈】このページの要点
- トランジションのコンポーネントは`Collapse`・`Fade`・`Grow`・`Slide`・`Zoom`の5つで、`in`で表示と非表示を切り替えます
- 子は1つの要素にし、`style`とrefを中のDOM要素に渡す必要があります
- テーマの`motion.reducedMotion`を`'system'`にすると、動きを減らす設定に対応します
- 既定では`in={false}`でも内容はマウントされたままです。外したいときは`unmountOnExit`を使います
:::

## Collapse

子の要素の始まりの端から広がります。横方向に折りたたみたいときは、`orientation` propを使います。`collapsedSize` propで、広がっていないときの最小の幅や高さを決められます。

デモ「SimpleCollapse」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#collapse)）

![デモ「SimpleCollapse」の画面](/images/mui-complete-manual/components/transitions/SimpleCollapse.png =700x)

:::details SimpleCollapse.tsx（コード、68行）
```tsx:SimpleCollapse.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Collapse from '@mui/material/Collapse';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleCollapse() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 300 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box
        sx={{
          '& > :not(style)': {
            display: 'flex',
            justifyContent: 'space-around',
            height: 120,
            width: 250,
          },
        }}
      >
        <div>
          <Collapse in={checked}>{icon}</Collapse>
          <Collapse in={checked} collapsedSize={40}>
            {icon}
          </Collapse>
        </div>
        <div>
          <Box sx={{ width: '50%' }}>
            <Collapse orientation="horizontal" in={checked}>
              {icon}
            </Collapse>
          </Box>
          <Box sx={{ width: '50%' }}>
            <Collapse orientation="horizontal" in={checked} collapsedSize={40}>
              {icon}
            </Collapse>
          </Box>
        </div>
      </Box>
    </Box>
  );
}
```
:::

## Fade

透明から不透明へ、ゆっくり現れます。

デモ「SimpleFade」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#fade)）

![デモ「SimpleFade」の画面](/images/mui-complete-manual/components/transitions/SimpleFade.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Box sx={{ display: 'flex' }}>
  <Fade in={checked}>{icon}</Fade>
</Box>
```

:::details SimpleFade.tsx（コードの全体、42行）
```tsx:SimpleFade.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Fade from '@mui/material/Fade';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleFade() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box sx={{ display: 'flex' }}>
        <Fade in={checked}>{icon}</Fade>
      </Box>
    </Box>
  );
}
```
:::

## Grow

子の要素の中心から外へ広がりながら、透明から不透明へ現れます。

2つめの例では、`transform-origin`を変える方法を示し、`timeout` propを条件に応じて当てて、現れる速さを変えています。

デモ「SimpleGrow」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#grow)）

![デモ「SimpleGrow」の画面](/images/mui-complete-manual/components/transitions/SimpleGrow.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Box sx={{ display: 'flex' }}>
  <Grow in={checked}>{icon}</Grow>
  {/* Conditionally applies the timeout prop to change the entry speed. */}
  <Grow
    in={checked}
    style={{ transformOrigin: '0 0 0' }}
    {...(checked ? { timeout: 1000 } : {})}
  >
    {icon}
  </Grow>
</Box>
```

:::details SimpleGrow.tsx（コードの全体、50行）
```tsx:SimpleGrow.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Grow from '@mui/material/Grow';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleGrow() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box sx={{ display: 'flex' }}>
        <Grow in={checked}>{icon}</Grow>
        {/* Conditionally applies the timeout prop to change the entry speed. */}
        <Grow
          in={checked}
          style={{ transformOrigin: '0 0 0' }}
          {...(checked ? { timeout: 1000 } : {})}
        >
          {icon}
        </Grow>
      </Box>
    </Box>
  );
}
```
:::

## Slide

画面の端から滑り込みます。`direction` propで、トランジションが画面のどの端から始まるかを決めます。

`mountOnEnter` propを付けると、`in`が`true`になるまで子のコンポーネントはマウントされません。これにより、相対位置で置かれたコンポーネントが、画面の外の位置からスクロールして見えてしまうことを防げます。同じように、`unmountOnExit` propを付けると、コンポーネントが画面の外へトランジションしたあとに、DOMから取り除かれます。

デモ「SimpleSlide」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#slide)）

![デモ「SimpleSlide」の画面](/images/mui-complete-manual/components/transitions/SimpleSlide.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Slide direction="up" in={checked} mountOnEnter unmountOnExit>
  {icon}
</Slide>
```

:::details SimpleSlide.tsx（コードの全体、42行）
```tsx:SimpleSlide.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Slide from '@mui/material/Slide';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleSlide() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180, width: 130, position: 'relative', zIndex: 1 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Slide direction="up" in={checked} mountOnEnter unmountOnExit>
        {icon}
      </Slide>
    </Box>
  );
}
```
:::

### コンテナを基準にしたSlide（Slide relative to a container）

Slideコンポーネントは`container` propも受け取ります。これはDOMのノードへの参照です。このpropを設定すると、Slideコンポーネントはそのノードの端から滑り込みます。

デモ「SlideFromContainer」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#slide-relative-to-a-container)）

![デモ「SlideFromContainer」の画面](/images/mui-complete-manual/components/transitions/SlideFromContainer.png =700x)

```tsx
<Box sx={{ p: 2, height: 200, overflow: 'hidden' }} ref={containerRef}>
  <FormControlLabel
    control={<Switch checked={checked} onChange={handleChange} />}
    label="Show from target"
  />
  <Slide in={checked} container={containerRef.current}>
    {icon}
  </Slide>
</Box>
```

:::details SlideFromContainer.tsx（コードの全体、53行）
```tsx:SlideFromContainer.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Slide from '@mui/material/Slide';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SlideFromContainer() {
  const [checked, setChecked] = React.useState(false);
  const containerRef = React.useRef<HTMLElement>(null);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box
      sx={{
        width: 240,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.default',
      }}
    >
      <Box sx={{ p: 2, height: 200, overflow: 'hidden' }} ref={containerRef}>
        <FormControlLabel
          control={<Switch checked={checked} onChange={handleChange} />}
          label="Show from target"
        />
        <Slide in={checked} container={containerRef.current}>
          {icon}
        </Slide>
      </Box>
    </Box>
  );
}
```
:::

## Zoom

子の要素の中心から外へ広がります。

この例では、現れるトランジションを遅らせる方法も示しています。

デモ「SimpleZoom」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#zoom)）

![デモ「SimpleZoom」の画面](/images/mui-complete-manual/components/transitions/SimpleZoom.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Box sx={{ display: 'flex' }}>
  <Zoom in={checked}>{icon}</Zoom>
  <Zoom in={checked} style={{ transitionDelay: checked ? '500ms' : '0ms' }}>
    {icon}
  </Zoom>
</Box>
```

:::details SimpleZoom.tsx（コードの全体、45行）
```tsx:SimpleZoom.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Zoom from '@mui/material/Zoom';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleZoom() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box sx={{ display: 'flex' }}>
        <Zoom in={checked}>{icon}</Zoom>
        <Zoom in={checked} style={{ transitionDelay: checked ? '500ms' : '0ms' }}>
          {icon}
        </Zoom>
      </Box>
    </Box>
  );
}
```
:::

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
- refを渡す：トランジションのコンポーネントは、最初の子の要素がrefをDOMのノードに転送することを求めます。refについて詳しくは、[refの注意点](https://mui.com/material-ui/guides/composition/#caveat-with-refs)を見てください。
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

デモ「TransitionGroupExample」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#transitiongroup)）

![デモ「TransitionGroupExample」の画面](/images/mui-complete-manual/components/transitions/TransitionGroupExample.png =700x)

```tsx
{addFruitButton}
<List sx={{ mt: 1 }}>
  <TransitionGroup>
    {fruitsInBasket.map((item) => (
      <Collapse key={item}>{renderItem({ item, handleRemoveFruit })}</Collapse>
    ))}
  </TransitionGroup>
</List>
```

:::details TransitionGroupExample.tsx（コードの全体、79行）
```tsx:TransitionGroupExample.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import DeleteIcon from '@mui/icons-material/Delete';
import { TransitionGroup } from 'react-transition-group';

const FRUITS = [
  '🍏 Apple',
  '🍌 Banana',
  '🍍 Pineapple',
  '🥥 Coconut',
  '🍉 Watermelon',
];

interface RenderItemOptions {
  item: string;
  handleRemoveFruit: (item: string) => void;
}

function renderItem({ item, handleRemoveFruit }: RenderItemOptions) {
  return (
    <ListItem
      secondaryAction={
        <IconButton
          edge="end"
          aria-label="delete"
          title="Delete"
          onClick={() => handleRemoveFruit(item)}
        >
          <DeleteIcon />
        </IconButton>
      }
    >
      <ListItemText primary={item} />
    </ListItem>
  );
}

export default function TransitionGroupExample() {
  const [fruitsInBasket, setFruitsInBasket] = React.useState(FRUITS.slice(0, 3));

  const handleAddFruit = () => {
    const nextHiddenItem = FRUITS.find((i) => !fruitsInBasket.includes(i));
    if (nextHiddenItem) {
      setFruitsInBasket((prev) => [nextHiddenItem, ...prev]);
    }
  };

  const handleRemoveFruit = (item: string) => {
    setFruitsInBasket((prev) => [...prev.filter((i) => i !== item)]);
  };

  const addFruitButton = (
    <Button
      variant="contained"
      disabled={fruitsInBasket.length >= FRUITS.length}
      onClick={handleAddFruit}
    >
      Add fruit to basket
    </Button>
  );

  return (
    <div>
      {addFruitButton}
      <List sx={{ mt: 1 }}>
        <TransitionGroup>
          {fruitsInBasket.map((item) => (
            <Collapse key={item}>{renderItem({ item, handleRemoveFruit })}</Collapse>
          ))}
        </TransitionGroup>
      </List>
    </div>
  );
}
```
:::

## トランジションのスロット（Transition slots）

Material UIの多くのコンポーネントは、内部でこれらのトランジションを使っています。既定のトランジションをカスタマイズするには、`slots.transition`と`slotProps.transition`を使います。上のどのコンポーネントでも、独自に実装したトランジションでも使えます。トランジションは次の条件を満たす必要があります。

- `in` propを受け取ること。これは開いているか閉じているかの状態に対応します。
- 現れるトランジションが始まるときに、コールバックの`onEnter` propを呼ぶこと。
- 消えるトランジションが終わったときに、コールバックの`onExited` propを呼ぶこと。この2つのコールバックにより、閉じた状態でトランジションが終わったときに、子をアンマウントできます。

独自のトランジションの作り方について詳しくは、react-transition-groupの[`Transition`のドキュメント](https://reactcommunity.org/react-transition-group/transition/)を見てください。いくつかのコンポーネントのページにある、トランジションの節も見てください。

- [Modal](https://mui.com/material-ui/react-modal/#transitions)
- [Dialog](https://mui.com/material-ui/react-dialog/#transitions)
- [Popper](https://mui.com/material-ui/react-popper/#transitions)
- [Snackbar](https://mui.com/material-ui/react-snackbar/#transitions)
- [Tooltip](https://mui.com/material-ui/react-tooltip/#transitions)

## 性能とSEO（Performance & SEO）

トランジションのコンポーネントの内容は、既定では`in={false}`でもマウントされます。この既定の動きは、サーバーサイドレンダリングとSEOを考えたものです。トランジションの中で重いコンポーネントのツリーをレンダーする場合は、`unmountOnExit` propを有効にして、この既定の動きを変えるとよいかもしれません。

```jsx
<Fade in={false} unmountOnExit />
```

性能の最適化はどれもそうですが、これで何でも解決するわけではありません。まずボトルネックを特定し、それからこれらの最適化の方法を試してください。

# APIリファレンス

## ClickAwayListener API

ReactのClickAwayListenerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Click-Away Listener](https://mui.com/material-ui/react-click-away-listener/)
- [Menu](https://mui.com/material-ui/react-menu/)

### インポート（Import）
```jsx
import ClickAwayListener from '@mui/material/ClickAwayListener';
// or
import { ClickAwayListener } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

ドキュメントのどこかで、その要素の外側で起きたクリックのイベントを待ち受けます。たとえば、ページのほかの場所がクリックされたらメニューを隠したいときに使います。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 包まれる要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| onClickAway\* | func | \- | 「要素の外側のクリック」のイベントを検出したときに呼ばれるコールバックです。 |
| disableReactTree | bool | false | trueの場合、Reactのツリーを無視して、DOMのツリーだけを見ます。このpropは、ポータルで描画された要素の扱いを変えます。 |
| mouseEvent | 'onClick'\| 'onMouseDown'\| 'onMouseUp'\| 'onPointerDown'\| 'onPointerUp'\| false | 'onClick' | 待ち受けるマウスのイベントです。falseを渡すと待ち受けを無効にできます。 |
| touchEvent | 'onTouchEnd'\| 'onTouchStart'\| false | 'onTouchEnd' | 待ち受けるタッチのイベントです。falseを渡すと待ち受けを無効にできます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ClickAwayListener/ClickAwayListener.tsx)を見ることを検討してください。

## Collapse API

ReactのCollapseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)
- [Lists](https://mui.com/material-ui/react-list/)
- [Transitions](#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)

### インポート（Import）
```jsx
import Collapse from '@mui/material/Collapse';
// or
import { Collapse } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Collapseトランジションは、[縦のステッパー](https://mui.com/material-ui/react-stepper/#vertical-stepper)のStepContentコンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| children | node | \- | 折りたたむ内容のノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| collapsedSize | number\| string | '0px' | 折りたたんだときのコンテナーの幅（横の場合）または高さ（縦の場合）です。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| orientation | 'horizontal'\| 'vertical' | 'vertical' | トランジションの向きです。 |
| slotProps | { root?: func\| object, wrapper?: func\| object, wrapperInner?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { root?: elementType, wrapper?: elementType, wrapperInner?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| timeout | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | duration.standard | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。'auto'にすると、高さからトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Collapseでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCollapse`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCollapse-root | 'div' | ルートをレンダーするコンポーネントです。 |
| wrapper | .MuiCollapse-wrapper | 'div' | ラッパーを描画するコンポーネントです。 |
| wrapperInner | .MuiCollapse-wrapperInner | 'div' | 内側のラッパーを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCollapse-entered | entered | トランジションが入り終わったときに、ルート要素に適用されるスタイルです。 |
| .MuiCollapse-hidden | hidden | トランジションが出終わり、かつcollapsedSize \= 0pxのときに、ルート要素に適用されるスタイルです。 |
| .MuiCollapse-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Collapse/Collapse.js)を見ることを検討してください。

## Fade API

ReactのFadeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Transitions](#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)

### インポート（Import）
```jsx
import Fade from '@mui/material/Fade';
// or
import { Fade } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Fadeトランジションは、[Modal](https://mui.com/material-ui/react-modal/)コンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Fadeでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fade/Fade.js)を見ることを検討してください。

## Grow API

ReactのGrowコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Popover](https://mui.com/material-ui/react-popover/)
- [Transitions](#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)

### インポート（Import）
```jsx
import Grow from '@mui/material/Grow';
// or
import { Grow } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Growトランジションは、[Tooltip](https://mui.com/material-ui/react-tooltip/)と[Popover](https://mui.com/material-ui/react-popover/)のコンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。'auto'にすると、高さからトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Growでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Grow/Grow.js)を見ることを検討してください。

## NoSsr API

ReactのNoSsrコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [No SSR](https://mui.com/material-ui/react-no-ssr/)

### インポート（Import）
```jsx
import NoSsr from '@mui/material/NoSsr';
// or
import { NoSsr } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

NoSsrは、コンポーネントを意図してサーバーサイドレンダリング（SSR）の対象から外します。

このコンポーネントは、いろいろな場面で役に立ちます。

- SSRに対応していない壊れた依存関係を回避する手段として。
- 画面の最初に見える部分（above the fold）だけをレンダーして、クライアントでの最初の描画までの時間（time-to-first paint）を短くする。
- サーバーでのレンダーの時間を減らす。
- サーバーの負荷が高すぎるときに、サービスの機能を落として運用する（service degradation）。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ノードを囲むことができます。 |
| defer | bool | false | trueの場合、コンポーネントはサーバーサイドレンダリングを防ぐだけでなく、子要素のレンダーを別の画面のフレームまで遅らせます。 |
| fallback | node | null | 表示する代わりの内容です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NoSsr/NoSsr.tsx)を見ることを検討してください。

## Popover API

ReactのPopoverコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)

### インポート（Import）
```jsx
import Popover from '@mui/material/Popover';
// or
import { Popover } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Modal](https://mui.com/material-ui/api/modal/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| action | ref | \- | 命令的な操作のためのrefです。今はupdatePosition()の操作にだけ対応しています。 |
| anchorEl | HTML element\| func | \- | HTML要素、[PopoverVirtualElement](https://mui.com/material-ui/react-popover/#virtual-element)、またはそのどちらかを返す関数です。ポップオーバーの位置を決めるのに使います。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right'\| number, vertical: 'bottom'\| 'center'\| 'top'\| number } | { vertical: 'top', horizontal: 'left', } | アンカー上の、ポップオーバーのanchorElが付く点です。anchorReferenceが'anchorPosition'のときは使われません。選べる値: vertical: \[top, center, bottom\]; horizontal: \[left, center, right\]。 |
| anchorPosition | { left: number, top: number } | \- | ポップオーバーの位置を設定するのに使える位置です。座標はアプリケーションのクライアント領域を基準にします。 |
| anchorReference | 'anchorEl'\| 'anchorPosition'\| 'none' | 'anchorEl' | ポップオーバーの位置を決めるときに、どのアンカーのpropを参照するかを決めます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#popover-api)を参照してください。 |
| container | HTML element\| func | \- | HTML要素、コンポーネントのインスタンス、またはそのどちらかを返す関数です。containerはModalコンポーネントに渡されます。既定ではanchorElの最上位のdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyになります。 |
| disableAutoFocus | bool | false | trueの場合、モーダルは開いたときに自動で自身にフォーカスを移さず、閉じたときに最後にフォーカスされていた要素へフォーカスを戻しません。disableAutoFocus propを持つモーダルの子とも正しく動きます。スクリーンリーダーなどの支援技術にとってモーダルが使いにくくなるため、通常はtrueにするべきではありません。 |
| disableScrollLock | bool | false | スクロールのロックの動作を無効にします。 |
| elevation | integer | 8 | ポップオーバーのエレベーションです。 |
| marginThreshold | number | 16 | ポップオーバーがウィンドウの端にどこまで近づいて表示されてよいかを指定します。nullの場合、ポップオーバーの位置はウィンドウで制限されません。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を変えることもできます。 |
| slotProps | { backdrop?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transformOrigin | { horizontal: 'center'\| 'left'\| 'right'\| number, vertical: 'bottom'\| 'center'\| 'top'\| number } | { vertical: 'top', horizontal: 'left', } | ポップオーバー上の、アンカーの基準点に付く点です。選べる値: vertical: \[top, center, bottom, x(px)\]; horizontal: \[left, center, right, x(px)\]。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | 'auto'にすると、高さに応じてトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Popoverでも[Modal](https://mui.com/material-ui/api/modal/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiPopover-root | Modal | rootスロットに使うコンポーネントです。 |
| paper | .MuiPopover-paper | Paper | paperスロットに使うコンポーネントです。 |
| transition |  | Grow | transitionスロットに使うコンポーネントです。 |
| backdrop |  | Backdrop | backdropスロットに使うコンポーネントです。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popover/Popover.js)を見ることを検討してください。

## Popper API

ReactのPopperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popper](https://mui.com/material-ui/react-popper/)

### インポート（Import）
```jsx
import Popper from '@mui/material/Popper';
// or
import { Popper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| anchorEl | HTML element\| object\| func | \- | HTML要素、[virtualElement](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)、またはそのどちらかを返す関数です。ポッパーの位置を決めるのに使います。戻り値はPopperのインスタンスの参照オブジェクトとして渡されます。 |
| children | node\| func | \- | Popperのレンダー関数、またはノードです。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。このpropは、SEOが求められる場面や、Popperの応答性を最大にしたいときに役立ちます。 |
| modifiers | Array<{ data?: object, effect?: func, enabled?: bool, fn?: func, name?: any, options?: object, phase?: 'afterMain'\| 'afterRead'\| 'afterWrite'\| 'beforeMain'\| 'beforeRead'\| 'beforeWrite'\| 'main'\| 'read'\| 'write', requires?: Array<string>, requiresIfExists?: Array<string> }> | \- | Popper.jsは「プラグインに似た」構成になっていて、機能のほとんどは完全に閉じた「modifier」になっています。modifierは、Popper.jsがポッパーの位置を計算するたびに呼ばれる関数です。そのため、処理が詰まらないよう、modifierはとても速く動く必要があります。modifierの作り方は、[modifierのドキュメントを読んでください](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/modifiers/index.md)。 |
| placement | 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top' | 'bottom' | Popperの配置です。 |
| popperOptions | { modifiers?: array, onFirstUpdate?: func, placement?: 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top', strategy?: 'absolute'\| 'fixed' } | {} | [Popper.js](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/constructors.md#options)のインスタンスに渡すオプションです。 |
| popperRef | ref | \- | 使われているpopperのインスタンスを指すrefです。 |
| slotProps | { root?: func\| object } | {} | Popperの中の各スロットに使うpropsです。 |
| slots | { root?: elementType } | {} | Popperの中の各スロットに使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transition | bool | false | react-transition-groupのTransitionコンポーネントへの対応を助けます。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiPopper-root | root | ルート要素に適用されるクラス名です。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popper/Popper.tsx)を見ることを検討してください。

## Portal API

ReactのPortalコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Portal](https://mui.com/material-ui/react-portal/)

### インポート（Import）
```jsx
import Portal from '@mui/material/Portal';
// or
import { Portal } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

ポータルを使うと、親のコンポーネントのDOMの階層の外にあるDOMのノードに、正式な方法で子要素をレンダーできます。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンテナーの中に描画するchildrenです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Portal/Portal.tsx)を見ることを検討してください。

## Slide API

ReactのSlideコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Transitions](#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)

### インポート（Import）
```jsx
import Slide from '@mui/material/Slide';
// or
import { Slide } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Slideトランジションは、[Drawer](https://mui.com/material-ui/react-drawer/)コンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| container | HTML element\| func | \- | HTML要素、またはそれを返す関数です。Slideがどこから移動してくるかの基準となるコンテナを決めるのに使います。 |
| direction | 'down'\| 'left'\| 'right'\| 'up' | 'down' | 子ノードが入ってくる方向です。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | { enter: theme.transitions.easing.easeOut, exit: theme.transitions.easing.sharp, } | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Slideでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slide/Slide.js)を見ることを検討してください。
